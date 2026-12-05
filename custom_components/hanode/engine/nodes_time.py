"""Nœuds à mémoire : intégrale, dérivée, moyennes glissantes, temporisations…

Convention : les clés d'état commençant par « _ » sont volatiles et ne survivent
pas à un redémarrage (on n'accumule rien sur une période non observée).
"""

from __future__ import annotations

from datetime import timedelta

from .base import node, param, port
from .values import tidy, to_bool, to_number

NUM = "number"
BOOL = "bool"

TIME_UNITS = {"s": 1.0, "min": 60.0, "h": 3600.0, "d": 86400.0}
UNIT_OPTIONS = [("s", "par seconde"), ("min", "par minute"), ("h", "par heure"), ("d", "par jour")]

RESETS = [
    ("never", "Jamais"),
    ("hourly", "Chaque heure"),
    ("daily", "Chaque jour"),
    ("weekly", "Chaque semaine"),
    ("monthly", "Chaque mois"),
    ("yearly", "Chaque année"),
]

MAX_SAMPLES = 5000
# Profondeur maximale de l'historique rejoué (alignée sur MAX_HISTORY_SPAN).
HISTORY_DAYS = 31


def _period_key(reset: str, now) -> str:
    if reset == "hourly":
        return now.strftime("%Y-%m-%d-%H")
    if reset == "daily":
        return now.strftime("%Y-%m-%d")
    if reset == "weekly":
        year, week, _ = now.isocalendar()
        return f"{year}-W{week}"
    if reset == "monthly":
        return now.strftime("%Y-%m")
    if reset == "yearly":
        return now.strftime("%Y")
    return ""


def period_start(reset: str, now):
    """Début de la période en cours ; la journée quand il n'y a pas de remise à zéro."""
    if reset == "hourly":
        return now.replace(minute=0, second=0, microsecond=0)
    day = now.replace(hour=0, minute=0, second=0, microsecond=0)
    if reset == "weekly":
        return day - timedelta(days=day.weekday())
    if reset == "monthly":
        return day.replace(day=1)
    if reset == "yearly":
        return day.replace(month=1, day=1)
    return day


def _should_reset(ctx, run) -> bool:
    """Remise à zéro périodique ou sur front montant de l'entrée « reset »."""
    key = _period_key(run.config["reset"], ctx.local_now)
    periodic = "period" in run.state and run.state["period"] != key
    run.state["period"] = key
    signal = to_bool(run.inputs.get("reset"))
    rising = signal is True and run.state.get("_reset") is False
    if signal is not None:
        run.state["_reset"] = signal
    return periodic or rising


RESET_INPUT = port("reset", "Remise à zéro", BOOL, optional=True)
RESET_PARAM = param("reset", "Remise à zéro automatique", "select", "never", options=RESETS)


@node("integral", "time", "Intégrale", "Cumule la valeur dans le temps (ex. W → Wh).",
      inputs=[port("x", "Valeur", NUM), RESET_INPUT],
      outputs=[port("result", "Cumul", NUM)],
      params=[
          param("unit", "Base de temps", "select", "h", options=UNIT_OPTIONS),
          param("method", "Méthode", "select", "left", options=[
              ("left", "Rectangles à gauche (recommandé)"),
              ("trapezoidal", "Trapèzes"),
              ("right", "Rectangles à droite"),
          ]),
          RESET_PARAM,
          param("history", "Reprendre l'historique à la création", "boolean", True,
                help="Cumule depuis le début de la période (la journée si « Jamais »)"),
      ])
def _integral(ctx, run):
    state = run.state
    x = to_number(run.inputs.get("x"))
    total = state.get("total", 0.0)
    previous, last_time = state.get("_value"), state.get("_time")
    if previous is not None and last_time is not None and x is not None and ctx.now > last_time:
        method = run.config["method"]
        height = {"left": previous, "right": x, "trapezoidal": (previous + x) / 2}[method]
        total += height * (ctx.now - last_time) / TIME_UNITS[run.config["unit"]]
    if _should_reset(ctx, run):
        total = 0.0
    state["total"] = total
    state["_value"] = x
    state["_time"] = ctx.now
    ctx.tick()
    return {"result": tidy(total)}


def _samples(ctx, run, value: float | None, window: float) -> list:
    """Historique en escalier [(instant, valeur)] couvrant la fenêtre."""
    samples = run.state.setdefault("_samples", [])
    if not samples or samples[-1][1] != value:
        samples.append((ctx.now, value))
    start = ctx.now - window
    # On garde le dernier échantillon antérieur à la fenêtre : il y est encore valable.
    while len(samples) > 1 and samples[1][0] <= start:
        samples.pop(0)
    del samples[:-MAX_SAMPLES]
    return samples


WINDOW = port("window", "Fenêtre (s)", NUM, default=300)

WINDOW_OPERATIONS = [
    ("mean", "Moyenne (pondérée par le temps)"),
    ("min", "Minimum"),
    ("max", "Maximum"),
    ("spread", "Étendue (max − min)"),
    ("change", "Variation sur la fenêtre"),
]


@node("window", "time", "Fenêtre glissante", "Moyenne, min, max ou variation sur les dernières secondes.",
      inputs=[port("x", "Valeur", NUM), WINDOW],
      outputs=[port("result", "Résultat", NUM)],
      params=[param("operation", "Calcul", "select", "mean", options=WINDOW_OPERATIONS)])
def _window(ctx, run):
    x = to_number(run.inputs.get("x"))
    window = max(1.0, to_number(run.inputs.get("window")) or 300.0)
    samples = _samples(ctx, run, x, window)
    ctx.tick()
    start = ctx.now - window
    values = [v for _, v in samples if v is not None]
    if not values:
        return {"result": None}
    operation = run.config["operation"]
    if operation == "min":
        return {"result": tidy(min(values))}
    if operation == "max":
        return {"result": tidy(max(values))}
    if operation == "spread":
        return {"result": tidy(max(values) - min(values))}
    if operation == "change":
        return {"result": None if x is None else tidy(x - values[0])}
    area = duration = 0.0
    for index, (since, value) in enumerate(samples):
        until = samples[index + 1][0] if index + 1 < len(samples) else ctx.now
        span = until - max(since, start)
        if value is not None and span > 0:
            area += value * span
            duration += span
    return {"result": tidy(area / duration) if duration > 0 else tidy(values[-1])}


@node("derivative", "time", "Dérivée", "Vitesse de variation sur une fenêtre (ex. °C par heure).",
      inputs=[port("x", "Valeur", NUM), port("window", "Fenêtre (s)", NUM, default=300)],
      outputs=[port("result", "Variation", NUM)],
      params=[param("unit", "Base de temps", "select", "h", options=UNIT_OPTIONS)])
def _derivative(ctx, run):
    x = to_number(run.inputs.get("x"))
    window = max(1.0, to_number(run.inputs.get("window")) or 300.0)
    samples = _samples(ctx, run, x, window)
    ctx.tick()
    if x is None:
        return {"result": None}
    since, reference = next(((t, v) for t, v in samples if v is not None), (ctx.now, x))
    elapsed = ctx.now - max(since, ctx.now - window)
    if reference == x or elapsed <= 0:
        return {"result": 0}
    # Une marche très récente donnerait une pente absurde : on borne la durée.
    elapsed = max(elapsed, min(window, 60.0))
    return {"result": tidy((x - reference) / elapsed * TIME_UNITS[run.config["unit"]])}


@node("low_pass", "time", "Lissage", "Filtre passe-bas exponentiel contre le bruit.",
      inputs=[port("x", "Valeur", NUM), port("tau", "Constante (s)", NUM, default=60)],
      outputs=[port("result", "Valeur lissée", NUM)])
def _low_pass(ctx, run):
    state = run.state
    x = to_number(run.inputs.get("x"))
    tau = max(0.001, to_number(run.inputs.get("tau")) or 60.0)
    value, target, last = state.get("value"), state.get("_target"), state.get("_time")
    if value is not None and target is not None and last is not None:
        alpha = 1 - 2.718281828459045 ** (-(ctx.now - last) / tau)
        value += alpha * (target - value)
    elif value is None:
        value = x
    state.update(value=value, _target=x, _time=ctx.now)
    if x is not None and value is not None and abs(x - value) > 1e-6:
        ctx.tick()
    return {"result": None if x is None else tidy(round(value, 4))}


@node("delta", "time", "Dernière variation", "Différence avec la valeur précédente.",
      inputs=[port("x", "Valeur", NUM)],
      outputs=[port("delta", "Variation", NUM), port("previous", "Précédente", NUM)])
def _delta(ctx, run):
    state = run.state
    x = to_number(run.inputs.get("x"))
    if x is not None and x != state.get("current"):
        state["previous"] = state.get("current")
        state["current"] = x
    previous, current = state.get("previous"), state.get("current")
    if previous is None or x is None:
        return {"delta": None, "previous": tidy(previous)}
    return {"delta": tidy(current - previous), "previous": tidy(previous)}


def _reset_ratio(config: dict) -> float:
    """Fraction de la valeur précédente sous laquelle une baisse est un retour à zéro."""
    percent = to_number(config.get("reset_percent"))
    return 0.1 if percent is None else min(max(percent, 0.0), 100.0) / 100


@node("running_total", "time", "Cumul des hausses",
      "Additionne les hausses d'une valeur qui repart de zéro (ex. économie du jour → économie totale).",
      inputs=[port("x", "Valeur", NUM), RESET_INPUT],
      outputs=[port("total", "Cumul", NUM)],
      params=[
          param("reset_percent", "Remise à zéro sous (% de la valeur précédente)", "number", 10,
                help="Une baisse jusque sous ce seuil est un retour à zéro (la nouvelle valeur "
                     "compte) ; une baisse moindre n'ajoute rien. 100 : toute baisse est un retour à zéro."),
          param("history", "Reprendre l'historique à la création", "boolean", True,
                help=f"Rejoue les valeurs déjà enregistrées (jusqu'à {HISTORY_DAYS} jours, "
                     "selon la durée de conservation de Home Assistant)"),
      ])
def _running_total(ctx, run):
    state = run.state
    x = to_number(run.inputs.get("x"))
    total = state.get("total", 0.0)
    previous = state.get("value")
    # Une valeur indisponible est ignorée : on ne perd ni le cumul ni le point de repère.
    if x is not None:
        if previous is not None:
            if x >= previous:
                total += x - previous
            elif x <= previous * _reset_ratio(run.config):
                # Retour (quasi) à zéro : ce que vaut déjà x a été gagné depuis.
                total += x
            # Une baisse partielle (deux compteurs qui ne repartent pas à zéro en
            # même temps, une descente lissée…) ne compte rien : on suit la nouvelle valeur.
        state["value"] = x
    if run.inputs.get("reset") is not None and to_bool(run.inputs.get("reset")) is True:
        if state.get("_reset") is not True:
            total = 0.0
        state["_reset"] = True
    else:
        state["_reset"] = False
    state["total"] = total
    return {"total": tidy(round(total, 6))}


@node("counter", "time", "Compteur", "Compte les passages de faux à vrai.",
      inputs=[port("signal", "Signal", BOOL), RESET_INPUT],
      outputs=[port("count", "Compte", NUM)],
      params=[RESET_PARAM])
def _counter(ctx, run):
    state = run.state
    signal = to_bool(run.inputs.get("signal"))
    count = 0 if _should_reset(ctx, run) else state.get("count", 0)
    if signal is True and state.get("_signal") is False:
        count += 1
    if signal is not None:
        state["_signal"] = signal
    state["count"] = count
    if run.config["reset"] != "never":
        ctx.wake_at(ctx.now + 30)
    return {"count": count}


@node("on_time", "time", "Durée d'activité", "Temps cumulé pendant lequel le signal est vrai.",
      inputs=[port("signal", "Signal", BOOL), RESET_INPUT],
      outputs=[port("total", "Durée", NUM)],
      params=[
          param("unit", "Unité", "select", "h", options=[
              ("s", "secondes"), ("min", "minutes"), ("h", "heures"), ("d", "jours")]),
          RESET_PARAM,
      ])
def _on_time(ctx, run):
    state = run.state
    signal = to_bool(run.inputs.get("signal"))
    total = state.get("total", 0.0)
    if state.get("_signal") is True and state.get("_time") is not None:
        total += max(0.0, ctx.now - state["_time"])
    if _should_reset(ctx, run):
        total = 0.0
    state.update(total=total, _signal=signal, _time=ctx.now)
    if signal or run.config["reset"] != "never":
        ctx.tick()
    return {"total": tidy(round(total / TIME_UNITS[run.config["unit"]], 4))}


DELAY = port("delay", "Délai (s)", NUM, default=60)


def _delay(ctx, run, target: bool):
    """La sortie ne prend la valeur `target` qu'après qu'elle a tenu `delay` secondes."""
    signal = to_bool(run.inputs.get("signal"))
    delay = max(0.0, to_number(run.inputs.get("delay")) or 0.0)
    if signal is None:
        run.state.pop("_since", None)
        return {"result": None}
    if signal is not target:
        run.state.pop("_since", None)
        run.state["_seen"] = True
        return {"result": signal}
    # Une sortie qui n'a jamais été active n'a rien à prolonger.
    if target is False and not run.state.get("_seen"):
        return {"result": False}
    since = run.state.setdefault("_since", ctx.now)
    if ctx.now - since >= delay:
        return {"result": target}
    ctx.wake_at(since + delay)
    return {"result": not target}


@node("on_delay", "time", "Retard à l'activation", "Vrai seulement si le signal reste vrai assez longtemps.",
      inputs=[port("signal", "Signal", BOOL), DELAY], outputs=[port("result", "Sortie", BOOL)])
def _on_delay(ctx, run):
    return _delay(ctx, run, True)


@node("off_delay", "time", "Retard à la coupure", "Reste vrai un moment après la disparition du signal.",
      inputs=[port("signal", "Signal", BOOL), DELAY], outputs=[port("result", "Sortie", BOOL)])
def _off_delay(ctx, run):
    return _delay(ctx, run, False)


@node("hysteresis", "time", "Hystérésis", "Seuil haut et bas pour éviter les oscillations.",
      inputs=[port("x", "Valeur", NUM), port("low", "Seuil bas", NUM, default=19),
              port("high", "Seuil haut", NUM, default=21)],
      outputs=[port("result", "Sortie", BOOL)])
def _hysteresis(ctx, run):
    x, low, high = (to_number(run.inputs.get(k)) for k in ("x", "low", "high"))
    if None in (x, low, high):
        return {"result": None}
    on = run.state.get("on", False)
    if x >= high:
        on = True
    elif x <= low:
        on = False
    run.state["on"] = on
    return {"result": on}


@node("latch", "time", "Mémoire", "Bascule : « activer » mémorise vrai, « désactiver » remet à faux.",
      inputs=[port("set", "Activer", BOOL), port("clear", "Désactiver", BOOL)],
      outputs=[port("result", "Sortie", BOOL)])
def _latch(ctx, run):
    on = run.state.get("on", False)
    if to_bool(run.inputs.get("clear")):
        on = False
    elif to_bool(run.inputs.get("set")):
        on = True
    run.state["on"] = on
    return {"result": on}


@node("sample_hold", "time", "Échantillonner", "Copie la valeur quand le signal passe à vrai, puis la conserve.",
      inputs=[port("x", "Valeur"), port("signal", "Signal", BOOL)],
      outputs=[port("result", "Mémorisée")])
def _sample_hold(ctx, run):
    signal = to_bool(run.inputs.get("signal"))
    if signal is True and run.state.get("_signal") is not True:
        run.state["held"] = run.inputs.get("x")
    if signal is not None:
        run.state["_signal"] = signal
    return {"result": run.state.get("held")}
