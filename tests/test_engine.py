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


def test_running_total_sums_daily_resets():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("t", "running_total")],
        "edges": [e("s", "t", "x", "value")],
    }
    state = {}

    def total(value, seconds):
        states = {} if value is None else {"a.a": value}
        return run(graph, states, state, seconds)[0]["t"]["total"]

    # Jour 1 : 0 → 3, indisponible ignoré, 3 → 5.
    assert [total(v, i) for i, v in enumerate((0, 3, None, 5))] == [0, 3, 3, 5]
    # Minuit : la valeur repart de zéro, puis monte à 2 : le cumul continue.
    assert total(0, 10) == 5
    assert total(2, 11) == 7
    # Redémarrage : les clés volatiles sont perdues, le cumul et le repère restent.
    state = engine.persistent_state({"t": state})["t"]
    assert total(2.5, 20) == 7.5


def test_running_total_ignores_partial_drops():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("t", "running_total")],
        "edges": [e("s", "t", "x", "value")],
    }
    state = {}

    def total(value, seconds):
        return run(graph, {"a.a": value}, state, seconds)[0]["t"]["total"]

    assert total(0, 0) == 0 and total(1.2, 1) == 1.2
    # Somme de deux compteurs qui repartent à zéro l'un après l'autre : rien n'est ajouté.
    assert total(0.6, 2) == 1.2
    assert total(0, 3) == 1.2
    # Montée à 1,5 (comptée), puis descente lissée vers zéro : rien de plus.
    for i, v in enumerate((1.5, 0.9, 0.5, 0.25, 0.1, 0.02, 0)):
        total(v, 10 + i)
    assert total(0, 20) == pytest.approx(2.7)
    # Retour à zéro manqué (redémarrage) : la nouvelle valeur, faible, compte.
    assert total(3, 30) == pytest.approx(5.7)
    assert total(0.2, 31) == pytest.approx(5.9)


def test_running_total_replays_history():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("t", "running_total")],
        "edges": [e("s", "t", "x", "value")],
    }
    now = START
    found = engine.unseeded(graph, {}, now)
    assert found == {"t": now - timedelta(days=31)}
    assert engine.unseeded(graph, {"t": {"total": 1}}, now) == {}
    off = {"nodes": [n("t", "running_total", history=False)], "edges": []}
    assert engine.unseeded(off, {}, now) == {}

    # Trois jours enregistrés : 0→4, 0→3, 0→5 (retours à zéro la nuit).
    day = 86400
    t0 = (now - timedelta(days=3)).timestamp()
    rows = [(t0 + i * day + h * 3600, v) for i, vals in enumerate(((0, 2, 4), (0, 1, 3), (0, 5, 5)))
            for h, v in zip((0, 6, 12), vals)]
    history = {"a.a": [(t, engine.StateInfo(str(v), {}, t)) for t, v in rows]}

    def make_context(when, get_state, state, current):
        local = datetime.fromtimestamp(when, timezone.utc)
        return engine.EvalContext(now=when, local_now=local, get_state=get_state, state=state, current_value=current)

    memory = {}
    asyncio.run(engine.simulate(graph, history, t0 - 1, now.timestamp(), [now.timestamp()], make_context, memory))
    assert memory["t"]["total"] == 12


def test_noise_gate():
    def gate(x, **config):
        return single("noise_gate", {"x": x, "threshold": 5}, config)[0]["result"]

    assert gate(100) == 100
    assert gate(0.7) == 0 and gate(5) == 0 and gate(5.1) == 5.1
    assert gate(-3) == 0 and gate(-80) == -80
    assert gate(-80, absolute=False) == 0
    assert gate(0.1, below=1) == 1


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
        # Un déclencheur sans entité choisie est signalé sur son nœud.
        assert "x" not in errors or type_ in ("jinja", "divide", "map_range", "when_state", "when_number"), (type_, errors)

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


# --- Automatisations ---------------------------------------------------------


class Watcher:
    """Rejoue un graphe d'automatisation comme le fait le runtime : états, réveils, actions."""

    def __init__(self, graph, states, start=0):
        engine.validate(graph, "automation")
        self.graph = graph
        self.states = {key: str(value) for key, value in states.items()}
        self.tracker = engine.TriggerTracker(graph)
        self.memory = {}
        self.calls = []
        self.trace = []
        self.fired = []
        self.now = START.timestamp() + start
        self.look(self.now)

    def look(self, when):
        ctx = engine.EvalContext(
            now=when,
            local_now=datetime.fromtimestamp(when, timezone.utc),
            get_state=lambda i: engine.StateInfo(self.states[i], {}, 0) if i in self.states else None,
            state=self.memory,
        )
        outputs, _ = engine.evaluate(self.graph, ctx)
        for node_id in self.tracker.update(ctx, outputs):
            self.fired.append(node_id)
            self.run(node_id, ctx)

    def run(self, node_id, ctx):
        async def call(domain, service, data, targets):
            self.calls.append(f"{domain}.{service}:{','.join(targets)}")
            if domain == "switch":
                for target in targets:
                    self.states[target] = "on" if service == "turn_on" else "off"

        async def sleep(seconds):
            pass

        asyncio.run(
            engine.run_from(
                self.graph, [node_id], lambda: engine.evaluate(self.graph, ctx)[0], call, sleep, self.trace.append
            )
        )

    def at(self, seconds, **changes):
        """Avance à `seconds` après le départ : réveils intermédiaires puis nouveaux états."""
        target = START.timestamp() + seconds
        while self.tracker.wake is not None and self.now < self.tracker.wake <= target:
            self.now = self.tracker.wake
            self.look(self.now)
        self.states.update({key: str(value) for key, value in changes.items()})
        self.now = target
        self.look(target)
        return self


def automation(*nodes, edges=()):
    return {"nodes": list(nodes), "edges": list(edges)}


def test_trigger_state_change_with_duration():
    graph = automation(
        n("t", "when_state", entity_id="binary_sensor.door", from_state="off", to_state="on", duration=30),
        n("s", "call_service", service="light.turn_on", target=["light.hall"]),
        edges=[e("t", "s", "exec", "exec")],
    )
    watch = Watcher(graph, {"binary_sensor.door": "off"})
    watch.at(10, **{"binary_sensor.door": "on"})
    assert watch.fired == []
    # Referme avant la fin : rien.
    watch.at(20, **{"binary_sensor.door": "off"}).at(100)
    assert watch.fired == []
    watch.at(110, **{"binary_sensor.door": "on"}).at(140)
    assert watch.fired == ["t"]
    assert watch.calls == ["light.turn_on:light.hall"]
    # Un changement qui n'est pas « off → on » ne déclenche pas.
    watch.at(200, **{"binary_sensor.door": "unavailable"}).at(300)
    assert watch.fired == ["t"]


def test_trigger_state_ignores_appearing_entities():
    graph = automation(n("t", "when_state", entity_id="sensor.x"), n("s", "call_service", service="a.b"),
                       edges=[e("t", "s", "exec", "exec")])
    watch = Watcher(graph, {})
    watch.at(10, **{"sensor.x": "1"})
    assert watch.fired == []
    watch.at(20, **{"sensor.x": "2"})
    assert watch.fired == ["t"]


def test_trigger_number_crosses_threshold():
    graph = automation(n("t", "when_number", entity_id="sensor.p", below=-1600, duration=300))
    watch = Watcher(graph, {"sensor.p": 0})
    watch.at(10, **{"sensor.p": -2000})
    assert watch.tracker.wake == START.timestamp() + 310
    watch.at(100, **{"sensor.p": -100})
    watch.at(200, **{"sensor.p": -2000}).at(400)
    assert watch.fired == []
    watch.at(600)
    assert watch.fired == ["t"]
    # Une seule fois par franchissement.
    watch.at(900)
    assert watch.fired == ["t"]
    watch.at(1000, **{"sensor.p": 0}).at(1100, **{"sensor.p": -3000}).at(1500)
    assert watch.fired == ["t", "t"]


def test_trigger_number_already_true_does_not_fire():
    watch = Watcher(automation(n("t", "when_number", entity_id="sensor.p", above=10)), {"sensor.p": 50})
    watch.at(60)
    assert watch.fired == []
    watch.at(70, **{"sensor.p": "unavailable"}).at(80, **{"sensor.p": 50})
    assert watch.fired == ["t"]


def test_trigger_time_with_days():
    # Le 14 mars 2026 est un samedi.
    graph = automation(n("t", "when_time", time="12:00:30", days=[6]))
    watch = Watcher(graph, {})
    assert watch.tracker.wake == START.timestamp() + 30
    watch.at(29)
    assert watch.fired == []
    watch.at(31)
    assert watch.fired == ["t"]
    # Pas de second déclenchement le jour même, ni le dimanche (jour non choisi).
    watch.at(3600).at(86400 + 40)
    assert watch.fired == ["t"]
    # Le samedi suivant.
    watch.at(7 * 86400 + 40)
    assert watch.fired == ["t", "t"]


def test_trigger_when_true():
    graph = automation(
        n("c", "compare", operator="gt", b=100),
        n("t", "when_true", duration=20),
        n("s", "call_service", service="a.b"),
        edges=[e("c", "t", "condition"), e("t", "s", "exec", "exec")],
    )
    graph["nodes"].append(n("v", "entity", entity_id="sensor.v"))
    graph["edges"].append(e("v", "c", "a", "value"))
    watch = Watcher(graph, {"sensor.v": 5})
    watch.at(10, **{"sensor.v": 500}).at(25)
    assert watch.fired == []
    watch.at(40)
    assert watch.fired == ["t"]
    assert watch.calls == ["a.b:"]


def test_trigger_validation():
    with pytest.raises(engine.GraphError, match="déclencheur"):
        engine.validate({"nodes": [n("s", "call_service")], "edges": []}, "automation")
    # Les déclencheurs d'automatisation n'existent pas pour les entités.
    with pytest.raises(engine.GraphError, match="disponible"):
        engine.validate({"nodes": [n("t", "when_time")], "edges": []}, "sensor", strict=False)
    outputs, errors, _ = run({"nodes": [n("t", "when_state")], "edges": []})
    assert "entité" in errors["t"]
    outputs, errors, _ = run({"nodes": [n("t", "when_number", entity_id="a.b")], "edges": []})
    assert "Renseignez" in errors["t"]
    outputs, errors, _ = run({"nodes": [n("t", "when_time", time="25:00")], "edges": []})
    assert "invalide" in errors["t"]
    # Mal réglé : ignoré par le suivi, sans casser les autres.
    tracker = engine.TriggerTracker(automation(n("t", "when_number", entity_id="a.b"), n("u", "when_time")))
    assert list(tracker.ignored) == ["t"]


def test_automation_journal_trace():
    graph = automation(
        n("t", "when_time", time="12:00:10"),
        n("b", "branch"),
        n("c", "bool_constant", value=True),
        n("w", "wait", seconds=5),
        n("s", "call_service", service="switch.turn_on", target=["switch.a", "switch.b"]),
        edges=[
            e("t", "b", "exec", "exec"),
            e("c", "b", "condition", "value"),
            e("b", "w", "exec", "true"),
            e("w", "s", "exec", "then"),
        ],
    )
    watch = Watcher(graph, {}).at(20)
    assert watch.trace == ["Condition : vrai", "Attente de 5 s", "Appel de switch.turn_on sur switch.a, switch.b"]


def test_cumulus_automation():
    """L'automatisation « Optimisation surplus solaire » : sept déclencheurs, deux conditions."""
    def entity(node_id, entity_id):
        return n(node_id, "entity", entity_id=entity_id)

    bilan, soc, conso = "sensor.bilan", "sensor.soc", "sensor.conso"
    tempo, plein, cumulus = "sensor.tempo", "input_boolean.plein", "switch.cumulus"
    graph = automation(
        # Déclencheurs d'allumage.
        n("surplus", "when_number", entity_id=bilan, below=-1600, duration=300),
        n("batterie", "when_number", entity_id=soc, above=79, duration=120),
        n("verif", "when_time", time="12:00:30"),
        # Déclencheurs de coupure.
        n("nuage", "when_number", entity_id=bilan, above=800, duration=300),
        n("batterie_basse", "when_number", entity_id=soc, below=60, duration=120),
        n("gros", "when_number", entity_id=conso, above=3500, duration=120),
        n("fin", "when_time", time="18:00:00"),
        # Conditions d'allumage.
        entity("e_tempo", tempo), n("blanc", "compare", operator="eq", b="Blanc"),
        n("bleu", "compare", operator="eq", b="Bleu"), n("couleur", "or"),
        entity("e_bilan", bilan), n("sous", "compare", operator="lt", b=-1600),
        entity("e_soc", soc), n("haute", "compare", operator="gt", b=79),
        entity("e_plein", plein), n("vide", "compare", operator="eq", b="off"),
        n("midi", "time_range", start="12:00", end="17:00"),
        entity("e_cumulus", cumulus), n("eteint", "compare", operator="eq", b="off"),
        n("allumer", "and"), n("si_allumer", "branch"),
        # Conditions de coupure.
        n("allume", "compare", operator="eq", b="on"),
        n("apres_midi", "time_range", start="12:31", end="18:00"),
        n("couper", "and"), n("si_couper", "branch"), n("si_allume", "branch"),
        n("on", "call_service", service="switch.turn_on", target=[cumulus]),
        n("off", "call_service", service="switch.turn_off", target=[cumulus]),
        edges=[
            e("e_tempo", "blanc", "a", "value"), e("e_tempo", "bleu", "a", "value"),
            e("blanc", "couleur", "in0"), e("bleu", "couleur", "in1"),
            e("e_bilan", "sous", "a", "value"), e("e_soc", "haute", "a", "value"),
            e("e_plein", "vide", "a", "value"), e("e_cumulus", "eteint", "a", "value"),
            e("couleur", "allumer", "in0"), e("sous", "allumer", "in1"), e("haute", "allumer", "in2"),
            e("vide", "allumer", "in3"), e("midi", "allumer", "in4", "active"),
            e("eteint", "allumer", "in5"), e("allumer", "si_allumer", "condition"),
            e("e_cumulus", "allume", "a", "value"),
            e("allume", "couper", "in0"), e("apres_midi", "couper", "in1", "active"),
            e("couper", "si_couper", "condition"), e("allume", "si_allume", "condition"),
            *[e(t, "si_allumer", "exec", "exec") for t in ("surplus", "batterie", "verif")],
            *[e(t, "si_couper", "exec", "exec") for t in ("nuage", "batterie_basse", "gros")],
            e("fin", "si_allume", "exec", "exec"),
            e("si_allumer", "on", "exec", "true"),
            e("si_couper", "off", "exec", "true"), e("si_allume", "off", "exec", "true"),
        ],
    )
    watch = Watcher(
        graph, {bilan: 0, soc: 85, conso: 500, tempo: "Bleu", plein: "off", cumulus: "off"}
    )
    # Surplus à 12:00:10 : à 12:00:30 la vérification horaire allume le cumulus.
    watch.at(10, **{bilan: -2000}).at(40)
    assert watch.fired == ["verif"]
    assert watch.calls == ["switch.turn_on:switch.cumulus"]
    # Cinq minutes plus tard le déclencheur « surplus » passe, mais le cumulus est déjà allumé.
    watch.at(400)
    assert "surplus" in watch.fired and len(watch.calls) == 1
    # Nuage à 12:08 : trop tôt pour couper (avant 12:31).
    watch.at(480, **{bilan: 1000}).at(900)
    assert "nuage" in watch.fired and len(watch.calls) == 1
    # Nouveau nuage après 12:31 : coupure.
    watch.at(1800, **{bilan: 0}).at(1900, **{bilan: 1000}).at(2300)
    assert watch.calls[-1] == "switch.turn_off:switch.cumulus"
    assert watch.states[cumulus] == "off"
    # Tempo rouge : pas de rallumage.
    watch.at(3000, **{tempo: "Rouge", bilan: -2500}).at(3500)
    assert watch.calls[-1] == "switch.turn_off:switch.cumulus" and len(watch.calls) == 2
    # Fin de journée à 18:00 : rien à couper si éteint…
    watch.at(6 * 3600 + 10)
    assert watch.fired[-1] == "fin" and len(watch.calls) == 2
    # … et coupure si le cumulus a été rallumé à la main entre-temps.
    watch.at(7 * 3600, **{cumulus: "on"}).at(24 * 3600 + 6 * 3600 + 10)
    assert watch.fired.count("fin") == 2
    assert watch.calls[-1] == "switch.turn_off:switch.cumulus" and len(watch.calls) == 3


def test_trigger_state_keeps_fast_changes_apart():
    """Deux changements reçus ensemble (off puis on) : seul le dernier état est lisible, pas les deux."""
    graph = automation(n("t", "when_state", entity_id="a.b", from_state="off", to_state="on"))
    tracker = engine.TriggerTracker(graph)

    def look(now, state, events=()):
        ctx = engine.EvalContext(
            now=now, local_now=START, get_state=lambda i: engine.StateInfo(state, {}, 0)
        )
        return tracker.update(ctx, {}, [(i, engine.StateInfo(s, {}, 0)) for i, s in events])

    assert look(0, "on") == []
    assert look(1, "on", [("a.b", "off"), ("a.b", "on")]) == ["t"]
    # Sans les événements, on ne peut que constater l'état courant : rien n'a changé.
    assert look(2, "on") == []
    # Deux aller-retours complets dans le même instant : deux déclenchements.
    events = [("a.b", "off"), ("a.b", "on"), ("a.b", "off"), ("a.b", "on")]
    assert look(3, "on", events) == ["t", "t"]
    # Un événement d'une autre entité n'y change rien.
    assert look(4, "on", [("c.d", "off")]) == []


def test_simulate_accepts_automation_graphs():
    """L'historique rejoue les calculs d'une automatisation : on voit pourquoi une condition était vraie."""
    graph = automation(
        n("s", "entity", entity_id="sensor.p"),
        n("c", "compare", operator="lt", b=-1600),
        n("t", "when_true", duration=60),
        n("a", "call_service", service="switch.turn_on", target=["switch.x"]),
        edges=[e("s", "c", "a", "value"), e("c", "t", "condition"), e("t", "a", "exec", "exec")],
    )
    engine.validate(graph, "automation", strict=False)
    t0 = START.timestamp()
    history = {"sensor.p": [(t0, engine.StateInfo("0", {}, t0)), (t0 + 600, engine.StateInfo("-2000", {}, t0 + 600))]}

    def make_context(now, get_state, state, current):
        return engine.EvalContext(
            now=now, local_now=datetime.fromtimestamp(now, timezone.utc), get_state=get_state, state=state
        )

    times = [t0, t0 + 300, t0 + 900]
    frames = asyncio.run(engine.simulate(graph, history, t0, t0 + 900, times, make_context))
    assert [f["outputs"]["c"]["result"] for f in frames] == [False, False, True]
    assert [f["outputs"]["t"]["_active"] for f in frames] == [False, False, True]
    assert all(f["result"] is None for f in frames)


def sub(sub_id, name, inner_nodes, inner_edges):
    node = n(sub_id, "subflow", name=name, graph={"nodes": inner_nodes, "edges": inner_edges})
    return node


def test_subflow():
    # « Batterie > 80 % » : une entrée, une comparaison, une sortie.
    inner = [n("in", "sub_input", name="Niveau"), n("cmp", "compare", b=80, operator="gt"), n("out", "sub_output", name="Vrai ?")]
    inner_edges = [e("in", "cmp", "a", "value"), e("cmp", "out", "value", "result")]
    block = sub("s", "Batterie > 80 %", inner, inner_edges)
    graph = {"nodes": [n("c", "number_constant", value=90), block],
             "edges": [e("c", "s", "in", "value")]}
    engine.validate(graph, "sensor", strict=False)
    outputs, errors, _ = run(graph)
    assert not errors
    assert outputs["s"]["out"] is True and outputs["s/cmp"]["result"] is True
    graph["nodes"][0]["config"]["value"] = 50
    assert run(graph)[0]["s"]["out"] is False
    assert engine.referenced_entities({"nodes": [sub("s", "x", [n("e", "entity", entity_id="sensor.a")], [])], "edges": []}) == {"sensor.a"}

    # Imbriqué, et un sous-bloc relié en aval.
    outer = sub("t", "Enveloppe", [n("c2", "number_constant", value=90), block, n("o", "sub_output", name="Résultat")],
                [e("c2", "s", "in", "value"), e("s", "o", "value", "out")])
    nested = {"nodes": [outer, n("f", "not")], "edges": [e("t", "f", "a", "o")]}
    engine.validate(nested, "sensor", strict=False)
    result = run(nested)[0]
    assert result["f"]["result"] is False and result["t"]["o"] is True

    # Prises inconnues, boucles et contenu interdit sont refusés.
    for bad in (
        {"nodes": [block], "edges": [e("s", "s", "in", "inconnue")]},
        {"nodes": [n("i", "sub_input", name="x")], "edges": []},
        {"nodes": [sub("s", "x", [n("o", "output")], [])], "edges": []},
    ):
        with pytest.raises(engine.GraphError):
            engine.validate(bad, "sensor", strict=False)


def test_sub_entities():
    inner = [n("in", "sub_input", name="x"), n("se", "sub_entity", name="Batterie > 80 %", kind="binary_sensor", expose=True),
             n("out", "sub_output", name="y")]
    inner_edges = [e("in", "se", "value", "value"), e("se", "out", "value", "value")]
    block = sub("s", "Bloc", inner, inner_edges)
    graph = {"nodes": [n("c", "number_constant", value=5), block, n("t", "sub_entity", unit="W")],
             "edges": [e("c", "s", "in", "value"), e("c", "t", "value", "value")]}
    engine.validate(graph, "sensor", strict=False)
    found = engine.sub_entities(graph)
    assert [x["precision"] for x in found] == [None, None]
    graph["nodes"][2]["config"]["precision"] = 2.4
    assert engine.sub_entities(graph)[1]["precision"] == 2
    graph["nodes"][2]["config"].pop("precision")
    assert [(x["key"], x["name"], x["kind"], x["unit"], x["expose"]) for x in found] == [
        ("s/se", "Batterie > 80 %", "binary_sensor", None, True), ("t", "Sous-entité", "sensor", "W", False)]
    outputs, errors, _ = run(graph)
    assert not errors and outputs["s/se"]["value"] == 5 and outputs["s"]["out"] == 5
    with pytest.raises(engine.GraphError):
        engine.validate(graph, engine.AUTOMATION, strict=False)


def test_sub_entity_identity_follows_the_node():
    loose = {"nodes": [n("a", "sub_entity", uid="u1"), n("b", "sub_entity", uid="u1")], "edges": []}
    assert [x["key"] for x in engine.sub_entities(loose)] == ["u1", "u1~b"]
    moved = {"nodes": [sub("s", "x", [n("a", "sub_entity", uid="u1")], [])], "edges": []}
    assert [(x["key"], x["node"]) for x in engine.sub_entities(moved)] == [("u1", "s/a")]
    assert [x["key"] for x in engine.sub_entities({"nodes": [n("a", "sub_entity")], "edges": []})] == ["a"]


def test_running_total_reset_threshold_is_adjustable():
    def totals(percent, values):
        graph = {"nodes": [n("s", "entity", entity_id="a.a"), n("t", "running_total", reset_percent=percent)],
                 "edges": [e("s", "t", "x", "value")]}
        state = {}
        return [run(graph, {"a.a": v}, state, i)[0]["t"]["total"] for i, v in enumerate(values)]

    # 1,2 → 0,6 : au seuil de 10 %, rien ; à 100 %, la baisse est une remise à zéro.
    # La première valeur sert de repère : on part de 0.
    assert totals(10, (0, 1.2, 0.6))[-1] == 1.2
    assert totals(100, (0, 1.2, 0.6))[-1] == pytest.approx(1.8)
    assert totals(60, (0, 1.2, 0.6))[-1] == pytest.approx(1.8)


def test_min_duration_blocks_fast_switching():
    graph = {"nodes": [n("s", "entity", entity_id="a.a"), n("m", "min_duration", min_on=300, min_off=60)],
             "edges": [e("s", "m", "signal", "value")]}
    state = {}

    def out(value, seconds):
        return run(graph, {"a.a": value}, state, seconds)[0]["m"]

    assert out("off", 0)["result"] is False
    assert out("on", 10)["result"] is True          # rien n'était verrouillé
    assert out("off", 100) == {"result": True, "remaining": 210}  # 300 s minimum à vrai
    assert out("off", 310)["result"] is False
    assert out("on", 330)["result"] is False        # 60 s minimum à faux
    assert out("on", 371)["result"] is True


def test_value_at_keeps_the_value_at_a_given_time():
    graph = {"nodes": [n("s", "entity", entity_id="a.a"), n("v", "value_at", time="00:00")],
             "edges": [e("s", "v", "x", "value")]}
    state = {}
    # START est le 14/03 à 12:00 UTC : minuit est 12 h plus tard.
    assert run(graph, {"a.a": 1.2}, state, 0)[0]["v"]["value"] is None
    run(graph, {"a.a": 1.5}, state, 11 * 3600)
    after = run(graph, {"a.a": 0}, state, 12 * 3600 + 5)[0]["v"]
    assert after["value"] == 1.5 and after["age"] == 0.0


def test_tempo_tomorrow():
    graph = {"nodes": [n("c", "text_constant", value="Bleu"), n("d", "text_constant", value="Rouge"), n("t", "tempo")],
             "edges": [e("c", "t", "color", "value"), e("d", "t", "tomorrow", "value")]}
    out = run(graph)[0]["t"]
    assert (out["tomorrow_color"], out["tomorrow_red"], out["tomorrow_blue"]) == ("Rouge", True, False)


def test_simulation_lists_what_triggers_would_do():
    graph = {
        "nodes": [n("s", "entity", entity_id="a.a"), n("cmp", "compare", operator="gt", b=10),
                  n("w", "when_true", duration=60),
                  n("act", "call_service", service="switch.turn_on", target=["switch.x"])],
        "edges": [e("s", "cmp", "a", "value"), e("cmp", "w", "condition"), e("w", "act", "exec", "exec")],
    }
    start = START.timestamp()
    history = {"a.a": [(start, engine.StateInfo("5", {}, start)), (start + 100, engine.StateInfo("20", {}, start + 100))]}

    def make_context(now, get_state, state, current):
        return engine.EvalContext(now=now, local_now=datetime.fromtimestamp(now, timezone.utc),
                                  get_state=get_state, state=state, current_value=current)

    fired = []
    asyncio.run(engine.simulate(graph, history, start, start + 600, [start + 600], make_context, fired=fired))
    assert len(fired) == 1 and fired[0]["t"] == pytest.approx(start + 160, abs=1)
    assert fired[0]["actions"][0]["service"] == "switch.turn_on"
