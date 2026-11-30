"""Commentaire : posé sur le canevas, sans prise ni effet sur le calcul."""

from __future__ import annotations

from .base import NODES, NodeDef

NODES["comment"] = NodeDef("comment", "note", "Commentaire", "Note libre, sans effet sur le calcul.")
