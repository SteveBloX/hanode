"""Tests du moteur, sans Home Assistant."""

import asyncio
from datetime import datetime, timedelta, timezone
import importlib.util
from pathlib import Path
import sys

import pytest

# Chargé à part : importer le paquet de l'intégration exigerait Home Assistant.
ENGINE = Path(__file__).parents[1] / "custom_components" / "hanode" / "engine"
spec = importlib.util.spec_from_file_location(
    "hanode_engine", ENGINE / "__init__.py", submodule_search_locations=[str(ENGINE)]
)
engine = importlib.util.module_from_spec(spec)
sys.modules["hanode_engine"] = engine
spec.loader.exec_module(engine)

START = datetime(2026, 3, 14, 12, 0, tzinfo=timezone.utc)


def n(node_id, type_, **config):
    return {"id": node_id, "type": type_, "position": {"x": 0, "y": 0}, "config": config}


def e(source, target, handle, source_handle="result"):
    return {
        "id": f"{source}-{target}-{handle}",
        "source": source,
        "sourceHandle": source_handle,
        "target": target,
        "targetHandle": handle,
    }


def run(graph, states=None, state=None, seconds=0, current=None):
    when = START + timedelta(seconds=seconds)
    states = states or {}
    ctx = engine.EvalContext(
        now=when.timestamp(),
        local_now=when,
        get_state=lambda i: engine.StateInfo(str(states[i]), {}, 0) if i in states else None,
        state={} if state is None else state,
        current_value=current,
    )
    outputs, errors = engine.evaluate(graph, ctx)
    return outputs, errors, ctx


def single(type_, inputs=None, config=None, **kwargs):
    graph = {"nodes": [n("x", type_, **(inputs or {}), **(config or {}))], "edges": []}
    outputs, errors, _ = run(graph, **kwargs)
    return outputs["x"], errors


def variadic(type_, values, **config):
    nodes = [n(f"c{i}", "number_constant", value=v) for i, v in enumerate(values)]
    edges = [e(f"c{i}", "x", f"in{i}", "value") for i in range(len(values))]
    outputs, errors, _ = run({"nodes": [*nodes, n("x", type_, **config)], "edges": edges})
    assert not errors
    return outputs["x"]


def test_math():
    assert variadic("add", [0.1, 0.2])["result"] == 0.3
    assert variadic("multiply", [2, 3, 4])["result"] == 24
    assert variadic("agg_mean", [1, 2, 6])["result"] == 3
    assert variadic("agg_median", [5, 1, 3])["result"] == 3
    assert single("subtract", {"a": 10, "b": 4})[0]["result"] == 6
    assert single("round", {"x": 2.345, "digits": 1})[0]["result"] == 2.3
    assert single("map_range", {"x": 50})[0]["result"] == 0.5


def test_division_by_zero_is_reported():
    output, errors = single("divide", {"a": 1, "b": 0})
    assert output == {} and "zéro" in errors["x"]


def test_unavailable_entities():
    graph = {
        "nodes": [n("s", "entities", entity_ids=["a.a", "a.b"]), n("add", "add"), n("sum", "agg_sum")],
        "edges": [e("s", "add", "in0", "values"), e("s", "sum", "in0", "values")],
    }
    outputs, _, _ = run(graph, {"a.a": 5, "a.b": "unavailable"})
    assert outputs["add"]["result"] is None
    assert outputs["sum"]["result"] == 5


def integral_graph(**config):
    return {
        "nodes": [n("s", "entity", entity_id="sensor.p"), n("i", "integral", **config)],
        "edges": [e("s", "i", "x", "value")],
    }


def test_integral_left_and_restart():
    graph, state = integral_graph(), {}
    run(graph, {"sensor.p": 1000}, state, 0)
    outputs, _, ctx = run(graph, {"sensor.p": 500}, state, 1800)
    assert outputs["i"]["result"] == 500
    assert ctx.wake is not None
    outputs, _, _ = run(graph, {"sensor.p": 500}, state, 3600)
    assert outputs["i"]["result"] == 750
    # Après redémarrage, la coupure n'est pas intégrée.
    restored = engine.persistent_state(state)
    outputs, _, _ = run(graph, {"sensor.p": 500}, restored, 999999)
    assert outputs["i"]["result"] == 750


def test_integral_periodic_reset():
    graph, state = integral_graph(reset="daily", unit="s"), {}
    run(graph, {"sensor.p": 1}, state, 0)
    assert run(graph, {"sensor.p": 1}, state, 10)[0]["i"]["result"] == 10
    assert run(graph, {"sensor.p": 1}, state, 86400)[0]["i"]["result"] == 0


def test_window_mean_is_time_weighted():
    graph = {
        "nodes": [n("s", "entity", entity_id="sensor.p"), n("w", "window", window=100)],
        "edges": [e("s", "w", "x", "value")],
    }
    state = {}
    run(graph, {"sensor.p": 0}, state, 0)
    run(graph, {"sensor.p": 10}, state, 75)
    assert run(graph, {"sensor.p": 10}, state, 100)[0]["w"]["result"] == 2.5
    assert run(graph, {"sensor.p": 10}, state, 300)[0]["w"]["result"] == 10


def delay_graph(type_):
    return {
        "nodes": [n("s", "entity", entity_id="binary_sensor.m"), n("d", type_, delay=30)],
        "edges": [e("s", "d", "signal", "value")],
    }


def test_delays():
    graph, state = delay_graph("on_delay"), {}
    outputs, _, ctx = run(graph, {"binary_sensor.m": "on"}, state, 0)
    assert outputs["d"]["result"] is False and ctx.wake == START.timestamp() + 30
    assert run(graph, {"binary_sensor.m": "on"}, state, 30)[0]["d"]["result"] is True

    graph, state = delay_graph("off_delay"), {}
    assert run(graph, {"binary_sensor.m": "off"}, state, 0)[0]["d"]["result"] is False
    assert run(graph, {"binary_sensor.m": "on"}, state, 1)[0]["d"]["result"] is True
    assert run(graph, {"binary_sensor.m": "off"}, state, 2)[0]["d"]["result"] is True
    assert run(graph, {"binary_sensor.m": "off"}, state, 40)[0]["d"]["result"] is False


def test_counter_and_hysteresis():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("c", "counter"), n("h", "hysteresis")],
        "edges": [e("s", "c", "signal", "value"), e("s", "h", "x", "value")],
    }
    state = {}
    for value in ("off", "on", "on", "off", "on"):
        outputs, _, _ = run(graph, {"a.a": value}, state)
    assert outputs["c"]["count"] == 2
    seen = [run(graph, {"a.a": v}, state)[0]["h"]["result"] for v in (22, 20, 18, 20)]
    assert seen == [True, True, False, False]


def test_logic_and_text():
    graph = {
        "nodes": [
            n("t", "entity", entity_id="sensor.t"),
            n("c", "compare", b=20),
            n("i", "if", then="chaud", **{"else": "froid"}),
            n("f", "format", template="{a:.1} °C : {b}"),
            n("o", "output", attributes=["texte"]),
        ],
        "edges": [
            e("t", "c", "a", "value"),
            e("c", "i", "condition"),
            e("t", "f", "in0", "value"),
            e("i", "f", "in1"),
            e("i", "o", "value"),
            e("f", "o", "attr:texte"),
        ],
    }
    engine.validate(graph, "sensor")
    outputs, errors, _ = run(graph, {"sensor.t": 21.26})
    assert not errors
    result = engine.result_of(graph, outputs)
    assert result["value"] == "chaud"
    assert result["attributes"] == {"texte": "21.3 °C : chaud"}


def test_validation():
    with pytest.raises(engine.GraphError, match="Reliez"):
        engine.validate({"nodes": [n("o", "output")], "edges": []}, "sensor")
    loop = {
        "nodes": [n("a", "add"), n("b", "add")],
        "edges": [e("a", "b", "in0"), e("b", "a", "in0")],
    }
    with pytest.raises(engine.GraphError, match="boucle"):
        engine.validate(loop, "sensor", strict=False)
    with pytest.raises(engine.GraphError, match="disponible"):
        engine.validate({"nodes": [n("p", "trigger_press")], "edges": []}, "sensor", strict=False)
    double = {
        "nodes": [n("c", "number_constant"), n("a", "function")],
        "edges": [e("c", "a", "x", "value"), {**e("c", "a", "x", "value"), "id": "2"}],
    }
    with pytest.raises(engine.GraphError, match="un seul lien"):
        engine.validate(double, "sensor", strict=False)


def test_actions():
    graph = {
        "nodes": [
            n("t", "trigger_set"),
            n("c", "compare", b=10),
            n("b", "branch"),
            n("w", "wait", seconds=5),
            n("s", "call_service", service="light.turn_on", target=["light.a"],
              data=[{"key": "brightness", "value": ""}, {"key": "transition", "value": "2"}]),
        ],
        "edges": [
            e("t", "b", "exec", "exec"),
            e("t", "c", "a", "value"),
            e("c", "b", "condition"),
            e("b", "w", "exec", "true"),
            e("w", "s", "exec", "then"),
            e("t", "s", "data:brightness", "value"),
        ],
    }
    engine.validate(graph, "number")
    calls, waits = [], []

    async def call(*args):
        calls.append(args)

    async def sleep(seconds):
        waits.append(seconds)

    def trigger(value):
        def snapshot():
            ctx = engine.EvalContext(0, START, lambda i: None, command_value=value)
            return engine.evaluate(graph, ctx)[0]

        asyncio.run(engine.run_event(graph, "trigger_set", snapshot, call, sleep))

    trigger(5)
    assert calls == []
    trigger(80)
    assert waits == [5]
    assert calls == [("light", "turn_on", {"brightness": 80, "transition": 2}, ["light.a"])]


def test_every_node_evaluates_with_defaults():
    for type_, definition in engine.NODES.items():
        outputs, errors, _ = run({"nodes": [n("x", type_)], "edges": []})
        assert "x" not in errors or type_ in ("jinja", "divide", "map_range"), (type_, errors)

def test_variadic_constants():
    graph = {
        "nodes": [
            n("s", "entity", entity_id="a.a"),
            n("add", "add", in0=99, in1=5, in3="2,5"),
            n("f", "format", in0="chaud", template="{a}"),
        ],
        "edges": [e("s", "add", "in0", "value")],
    }
    outputs, errors, _ = run(graph, {"a.a": 10})
    assert not errors
    # La valeur saisie est ignorée quand l'entrée est branchée.
    assert outputs["add"]["result"] == 17.5
    assert outputs["f"]["result"] == "chaud"


def test_simulate_replays_history():
    graph = {
        "nodes": [n("s", "entity", entity_id="sensor.p"), n("i", "integral"), n("o", "output")],
        "edges": [e("s", "i", "x", "value"), e("i", "o", "value")],
    }
    t0 = START.timestamp()
    history = {
        "sensor.p": [
            (t0, engine.StateInfo("1000", {}, t0)),
            (t0 + 1800, engine.StateInfo("0", {}, t0 + 1800)),
        ]
    }

    def make_context(now, get_state, state, current):
        when = datetime.fromtimestamp(now, timezone.utc)
        return engine.EvalContext(
            now=now, local_now=when, get_state=get_state, state=state, current_value=current
        )

    times = [t0, t0 + 900, t0 + 1800, t0 + 3600]
    frames = asyncio.run(engine.simulate(graph, history, t0, t0 + 3600, times, make_context))
    assert [f["t"] for f in frames] == times
    assert [f["result"]["value"] for f in frames] == [0, 250, 500, 500]
    assert frames[1]["states"]["sensor.p"]["state"] == "1000"
    assert frames[2]["states"]["sensor.p"]["state"] == "0"

def test_simulate_keeps_peaks_between_frames():
    graph = {"nodes": [n("s", "entity", entity_id="sensor.p"), n("o", "output")],
             "edges": [e("s", "o", "value", "value")]}
    history = {"sensor.p": [(t, engine.StateInfo(v, {}, t))
                            for t, v in ((0, "0"), (10, "800"), (20, "0"))]}

    def make_context(now, get_state, state, current):
        return engine.EvalContext(now=now, local_now=START, get_state=get_state, state=state)

    frames = asyncio.run(engine.simulate(graph, history, 0, 100, [0, 100], make_context))
    # L'impulsion est invisible aux deux images, mais pas dans le résumé.
    assert [f["result"]["value"] for f in frames] == [0, 0]
    assert frames[1]["ranges"]["result"] == [80, 0, 800]
    assert frames[1]["ranges"]["s.value"] == [80, 0, 800]

def test_subgraph_keeps_only_dependencies():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("add", "add"), n("o", "output"),
                  n("alone", "number_constant"), n("cur", "current_value"), n("r", "round")],
        "edges": [e("s", "add", "in0", "value"), e("add", "o", "value"), e("cur", "r", "x", "value")],
    }
    ids = lambda wanted: {node["id"] for node in engine.subgraph(graph, wanted)["nodes"]}
    assert ids({"alone"}) == {"alone"}
    assert ids({"add"}) == {"add", "s"}
    # « Valeur actuelle » dépend de la sortie, donc de tout ce qui la calcule.
    assert ids({"r"}) == {"r", "cur", "o", "add", "s"}

def test_time_range_across_midnight():
    graph = {"nodes": [n("r", "time_range", days=[6])], "edges": []}

    def at(hours):
        # START est un samedi à 12 h.
        outputs, errors, _ = run(graph, seconds=hours * 3600)
        assert not errors
        return outputs["r"]["active"], outputs["r"]["remaining"]

    assert at(0) == (False, 0)
    assert at(10) == (True, 480)
    # Dimanche à 5 h : la plage a commencé samedi.
    assert at(17) == (True, 60)
    assert at(18) == (False, 0)
    assert at(34) == (False, 0)


def test_tempo():
    prices = {f"{c}_{p}": i for i, (c, p) in enumerate(
        ((c, p) for c in ("blue", "white", "red") for p in ("hc", "hp")), start=1)}

    def tempo(color, seconds=0):
        graph = {"nodes": [n("c", "text_constant", value=color), n("t", "tempo", **prices)],
                 "edges": [e("c", "t", "color", "value")]}
        outputs, errors, _ = run(graph, seconds=seconds)
        assert not errors
        return outputs["t"]

    midday = tempo("Rouge 🔴")
    assert (midday["price"], midday["period"], midday["is_red"]) == (6, "HP Rouge", True)
    assert (midday["price_hc"], midday["price_hp"]) == (5, 6)
    assert tempo("blue", 11 * 3600)["price"] == 1
    # Le code du compteur impose la période, quelle que soit l'heure.
    assert tempo("HCJW")["period"] == "HC Blanc"
    assert tempo("HP BLEU", 11 * 3600)["price"] == 2
    unknown = tempo("inconnu")
    assert unknown["price"] is None and unknown["color"] is None and unknown["is_red"] is None


def test_shared_settings():
    def evaluate(graph, shared):
        ctx = engine.EvalContext(now=START.timestamp(), local_now=START, get_state=lambda _: None, shared=shared)
        return engine.evaluate(graph, ctx)

    graph = {"nodes": [n("c", "text_constant", value="Bleu"), n("t", "tempo", blue_hc=1, blue_hp=2)],
             "edges": [e("c", "t", "color", "value")]}
    assert engine.shared_from_flows([{"graph": graph}])["tempo"] == {"blue_hc": 1, "blue_hp": 2}
    # Les réglages communs priment ; le reste vient de la carte.
    outputs = evaluate(graph, {"tempo": {"blue_hp": 7}})[0]["t"]
    assert (outputs["price_hc"], outputs["price_hp"]) == (1, 7)
    with pytest.raises(engine.GraphError):
        engine.check_shared("tempo", {"inconnu": 1})
    with pytest.raises(engine.GraphError):
        engine.check_shared("tempo", {"blue_hc": "cher"})


def test_comment():
    graph = {"nodes": [n("c", "number_constant", value=2), n("m", "comment", text="note")], "edges": []}
    engine.validate(graph, "sensor", strict=False)
    outputs, errors, _ = run(graph)
    assert not errors and "m" not in outputs


def test_seed_integral():
    graph = {"nodes": [n("c", "number_constant", value=100), n("i", "integral", reset="daily")],
             "edges": [e("c", "i", "x", "value")]}
    start = engine.unseeded(graph, {}, START)["i"]
    assert (start.hour, start.day) == (0, START.day)
    assert engine.unseeded(graph, {"i": {"total": 1}}, START) == {}

    def make_context(now, get_state, state, current):
        return engine.EvalContext(now=now, local_now=datetime.fromtimestamp(now, timezone.utc),
                                  get_state=get_state, state=state)

    memory = {}
    end = start.timestamp() + 7200
    asyncio.run(engine.simulate(graph, {}, start.timestamp(), end, [end], make_context, memory))
    assert memory["i"]["total"] == pytest.approx(200)
