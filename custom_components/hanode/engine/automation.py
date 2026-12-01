"""Surveillance des déclencheurs d'une automatisation (aucune dépendance Home Assistant).

Le suivi est piloté de l'extérieur : à chaque changement d'état ou réveil on
appelle `update`, qui rend les déclencheurs à lancer et l'instant du prochain
réveil utile (fin d'une durée, heure précise).
"""

from __future__ import annotations

from datetime import datetime, time as clock, timedelta

from .base import EvalContext, NodeError, StateInfo
from .graph import _config, referenced_entities
from .nodes_trigger import TRIGGER_TYPES, parse
from .values import is_missing, to_number, to_text

# Un réveil peut arriver quelques millisecondes avant l'heure demandée.
TOLERANCE = 0.05


def trigger_nodes(graph: dict) -> list[dict]:
    return [n for n in graph.get("nodes") or [] if n["type"] in TRIGGER_TYPES]


def watched_entities(graph: dict) -> set[str]:
    """Entités dont le changement peut déclencher quelque chose ou changer un calcul."""
    found = referenced_entities(graph)
    for node in trigger_nodes(graph):
        entity_id = (node.get("config") or {}).get("entity_id")
        if entity_id:
            found.add(entity_id)
    return found


def _same(expected: str | None, actual: str | None) -> bool:
    """Texte attendu vide = n'importe quelle valeur ; sinon égalité sans casse."""
    if expected is None:
        return True
    return actual is not None and actual.strip().lower() == expected.lower()


def _raw(info: StateInfo | None, attribute: str | None) -> str | None:
    """État (ou attribut) lu tel quel ; None si l'entité n'existe pas."""
    if info is None:
        return None
    if attribute:
        return to_text(info.attributes.get(attribute)) or ""
    return info.state


def _level(memory: dict, active: bool, now: float, hold: float) -> tuple[bool, float | None]:
    """Front montant : vrai si `active` dure `hold` secondes sans interruption.

    La première observation sert de point de départ : un signal déjà vrai ne
    déclenche pas. Retourne (déclenché, instant du prochain réveil).
    """
    if "active" not in memory:
        memory.update(active=active, since=now, fired=active)
        return False, None
    if not active:
        memory.update(active=False, fired=False)
        return False, None
    if not memory["active"]:
        memory.update(active=True, since=now, fired=False)
    if memory["fired"]:
        return False, None
    due = memory["since"] + hold
    if now >= due - TOLERANCE:
        memory["fired"] = True
        return True, None
    return False, due


def _changed(memory: dict, current: str | None, spec: dict, now: float) -> tuple[bool, float | None]:
    """Changement de valeur entre « depuis » et « vers », éventuellement maintenu."""
    if "value" not in memory:
        memory["value"] = current
        return False, None
    previous = memory["value"]
    if current != previous:
        memory["value"] = current
        memory.pop("due", None)
        # Une entité qui apparaît ou disparaît n'est pas un changement d'état.
        if (
            previous is not None
            and current is not None
            and _same(spec["from"], previous)
            and _same(spec["to"], current)
        ):
            if spec["hold"] <= 0:
                return True, None
            memory["due"] = now + spec["hold"]
        return False, memory.get("due")
    due = memory.get("due")
    if due is None:
        return False, None
    if now >= due - TOLERANCE:
        del memory["due"]
        return True, None
    return False, due


def _day_at(day, seconds: int, tz) -> datetime:
    return datetime.combine(day, clock(), tzinfo=tz) + timedelta(seconds=seconds)


def _at_time(memory: dict, spec: dict, ctx: EvalContext) -> tuple[bool, float | None]:
    """Heure franchie depuis la dernière observation, un des jours choisis."""
    now = ctx.local_now
    last, memory["last"] = memory.get("last"), ctx.now
    fired = False
    if last is not None:
        since = datetime.fromtimestamp(last, now.tzinfo)
        # Une longue interruption (veille, changement d'heure) ne rejoue pas les jours manqués.
        day = max(since.date(), now.date() - timedelta(days=1))
        while day <= now.date():
            when = _day_at(day, spec["at"], now.tzinfo)
            if since < when <= now and when.isoweekday() in spec["days"]:
                fired = True
            day += timedelta(days=1)
    for offset in range(8):
        when = _day_at(now.date() + timedelta(days=offset), spec["at"], now.tzinfo)
        if when > now and when.isoweekday() in spec["days"]:
            return fired, when.timestamp()
    return fired, None


class TriggerTracker:
    """Mémoire des déclencheurs d'un graphe. À recréer quand le graphe change."""

    def __init__(self, graph: dict) -> None:
        self.memory: dict[str, dict] = {}
        self.wake: float | None = None
        # Déclencheurs mal réglés : ignorés ici, signalés sur le nœud par son évaluation.
        self.ignored: dict[str, str] = {}
        self._triggers: list[tuple[str, str, dict]] = []
        for node in trigger_nodes(graph):
            try:
                self._triggers.append((node["id"], node["type"], parse(node["type"], _config(node))))
            except NodeError as err:
                self.ignored[node["id"]] = str(err)

    def update(
        self,
        ctx: EvalContext,
        outputs: dict[str, dict],
        events: list[tuple[str, StateInfo | None]] = (),
    ) -> list[str]:
        """Identifiants des déclencheurs à lancer maintenant ; `wake` = prochain réveil.

        `events` : les nouveaux états reçus depuis le dernier appel, dans l'ordre. Deux
        changements très rapprochés (off puis on) restent ainsi distincts, alors que
        la lecture de l'état courant n'en verrait qu'un.
        """
        fired: list[str] = []
        wakes: list[float] = []
        for node_id, type_, spec in self._triggers:
            memory = self.memory.setdefault(node_id, {})
            if type_ == "when_state":
                seen = [_raw(info, spec["attribute"]) for who, info in events if who == spec["entity_id"]]
                values = seen or [_raw(ctx.get_state(spec["entity_id"]), spec["attribute"])]
                hit, wake = 0, None
                for value in values:
                    more, wake = _changed(memory, value, spec, ctx.now)
                    hit += more
            elif type_ == "when_number":
                hit, wake = _level(memory, _in_range(ctx, spec), ctx.now, spec["hold"])
            elif type_ == "when_time":
                hit, wake = _at_time(memory, spec, ctx)
            else:
                active = outputs.get(node_id, {}).get("_active") is True
                hit, wake = _level(memory, active, ctx.now, spec["hold"])
            fired.extend([node_id] * int(hit))
            if wake is not None:
                wakes.append(wake)
        self.wake = min(wakes) if wakes else None
        return fired


def _in_range(ctx: EvalContext, spec: dict) -> bool:
    raw = _raw(ctx.get_state(spec["entity_id"]), spec["attribute"])
    value = None if raw is None or is_missing(raw) else to_number(raw)
    if value is None:
        return False
    if spec["above"] is not None and not value > spec["above"]:
        return False
    return spec["below"] is None or value < spec["below"]


__all__ = ["TriggerTracker", "trigger_nodes", "watched_entities"]
