"""Constantes de HANode."""

DOMAIN = "hanode"
VERSION = "0.5.0"

PANEL_URL = "hanode"
STATIC_URL = "/hanode_static"

STORAGE_VERSION = 1
FLOWS_KEY = f"{DOMAIN}.flows"
SHARED_KEY = "hanode.settings"
# Réglages communs en mémoire, lus à chaque évaluation.
SHARED_DATA = "hanode_shared"
STATE_KEY = f"{DOMAIN}.state"

DEFAULT_INTERVAL = 10.0
SAVE_INTERVAL_MINUTES = 5
