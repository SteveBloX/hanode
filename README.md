# HANode

Créez des entités Home Assistant avec un **éditeur visuel à nœuds** : comme les entités « template » des assistants (helpers), mais sans écrire de template.

![Éditeur HANode](docs/editeur.jpg)

## Fonctionnalités

- **Un graphe par entité** : chaque entité créée a son propre canevas.
- **7 types d'entités** : capteur, capteur binaire, nombre, interrupteur, bouton, liste déroulante, texte.
- **Autocomplétion** des entités, attributs et actions (services).
- **Aperçu en direct** : la valeur de chaque nœud s'affiche pendant l'édition.
- **Retour dans le temps** : une barre en bas rejoue le graphe sur 1 h à 7 jours (historique du recorder) et montre les valeurs de chaque nœud à l'instant choisi.
- **Valeurs directes** : tapez une constante dans une entrée libre, sans créer de nœud « Nombre ».
- **Interface** dans le style shadcn/ui, thème clair/sombre suivant Home Assistant, utilisable sur mobile.
- **Rangement automatique** des nœuds (bouton « Ranger », annulable).
- Annuler/rétablir, copier/coller entre entités, duplication, import/export JSON.

### Nœuds disponibles

| Catégorie | Nœuds |
| --- | --- |
| Entrées | Entité, plusieurs entités, infos d'entité, constantes, date et heure, valeur actuelle |
| Maths | Addition, soustraction, multiplication, division, modulo, puissance, pourcentage, fonctions (abs, racine, log, trigonométrie…), arrondi, bornes, changement d'échelle |
| Agrégation | Somme, moyenne, médiane, minimum, maximum, étendue, écart type, comptages |
| Temps et signal | **Intégrale**, **dérivée**, fenêtre glissante, lissage, dernière variation, compteur, durée d'activité, retards, hystérésis, mémoire, échantillonnage |
| Horaires et tarifs | Plage horaire (jours de la semaine, passage de minuit), **Tempo EDF** (couleur, heures creuses, prix en cours, prix HC et HP du jour) |
| Notes | Commentaire libre, redimensionnable, sans effet sur le calcul |
| Logique | Comparaisons, entre deux bornes, ET, OU, OU exclusif, NON, si/alors/sinon, correspondance, valeur de secours |
| Texte | Conversions, composition de texte, transformations, recherche, expression Jinja |
| Déclencheurs et actions | Allumage, extinction, appui, choix d'une valeur → appel d'action, condition, attente |

## Installation avec HACS

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=SteveBloX&repository=hanode&category=integration)

1. HACS → menu ⋮ → **Dépôts personnalisés**.
2. Ajoutez `https://github.com/SteveBloX/hanode`, catégorie **Intégration**.
3. Téléchargez **HANode**, puis redémarrez Home Assistant.
4. **Paramètres → Appareils et services → Ajouter une intégration → HANode**.
5. Ouvrez **HANode** dans la barre latérale (réservée aux administrateurs).

Version minimale : Home Assistant 2025.1.

## Utilisation

1. **+ Entité** : donnez un nom et choisissez un type.
2. Ajoutez des nœuds depuis la palette (clic ou glisser-déposer), avec la touche `Tab`, ou en lâchant un lien dans le vide.
3. Reliez-les, puis **Créer**. L'entité apparaît immédiatement dans Home Assistant.

Pour retirer un fil : survolez-le (ou touchez-le) puis cliquez la croix, ou tirez son extrémité et lâchez-la dans le vide.

L'unité réglée sur l'entité s'affiche avec le résultat ; les durées sont décomposées (3725 s → « 1 h 02 min 05 s »).

| Raccourci | Action |
| --- | --- |
| `Ctrl+S` | Enregistrer |
| `Ctrl+Z` / `Ctrl+Y` | Annuler / rétablir |
| `Ctrl+C` / `Ctrl+V` / `Ctrl+D` | Copier / coller / dupliquer des nœuds |
| `Suppr` | Supprimer la sélection |
| `Tab` | Chercher un nœud |

### Intégrale et historique

À la création d'une intégrale, le cumul est reconstitué depuis le début de la période en cours (la journée si la remise à zéro est « Jamais ») à partir de l'historique de Home Assistant. L'option « Reprendre l'historique à la création » permet de partir de zéro.

### Tempo EDF

Branchez sur « Couleur actuelle » l'entité de votre intégration ou de votre compteur qui donne la couleur **en cours** (celle qui change à 6 h) : « Bleu », « Blanc », « Rouge » ou un code Linky (`HPJB`, `HCJR`…). Saisissez les six prix de votre contrat : les prix et les heures creuses sont communs à toutes les cartes Tempo, de toutes les entités, et enregistrés dès la saisie (sans « Enregistrer »). Les sorties « Prix HC du jour » et « Prix HP du jour » donnent les deux tarifs de la couleur en cours.

Coût du jour : `puissance (W) × prix ÷ 1000`, puis « Intégrale » en base « par heure », remise à zéro chaque jour.

### Bon à savoir

- **Sortie de l'entité** : l'entrée « État » est la valeur publiée ; vous pouvez ajouter des attributs.
- **Entités commandables** : si « État » n'est pas relié, l'entité retient ce qu'on lui demande. S'il est relié, elle suit le calcul.
- **Historique** : les nœuds à mémoire (intégrale, compteurs…) repartent de zéro au début de la période affichée. Aucune action n'est exécutée. Les templates qui appellent `states()` lisent les valeurs actuelles.
- **Valeurs indisponibles** : elles se propagent (une addition avec une entrée absente est « inconnue »). Utilisez « Valeur de secours » ou « Ignorer les indisponibles ».
- **Intégrale et compteurs** survivent aux redémarrages ; la période d'arrêt n'est pas intégrée. La mémoire est sauvegardée toutes les 5 minutes et à l'arrêt.
- **Boucles** : un graphe ne peut pas se reboucler sur lui-même ; passez par « Valeur actuelle ». Les boucles entre entités sont automatiquement ralenties.
- Les graphes sont stockés dans `.storage/hanode.flows` (inclus dans les sauvegardes Home Assistant) et conservés si vous retirez l'intégration.

## Développement

```powershell
# Tests du moteur (Python seul)
python -m pytest -q tests

# Interface
cd frontend
npm ci
npm run build
```

Le fichier construit `custom_components/hanode/frontend/hanode-panel.js` est versionné : HACS l'installe tel quel.

Un nouveau nœud se déclare uniquement en Python (`custom_components/hanode/engine/`) : l'éditeur lit le catalogue et l'affiche automatiquement.

## Licence

MIT
