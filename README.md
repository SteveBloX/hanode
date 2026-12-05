# HANode

Créez des entités et des automatisations Home Assistant avec un **éditeur visuel à nœuds** : comme les entités « template » des assistants (helpers), mais sans écrire de template.

![Éditeur HANode](docs/editeur.jpg)

## Fonctionnalités

- **Un graphe par entité** : chaque entité créée a son propre canevas.
- **Des automatisations** : un second onglet, avec des déclencheurs, des conditions et des actions dans le même éditeur, un journal des exécutions et un bouton de test.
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
| Temps et signal | **Intégrale**, **dérivée**, fenêtre glissante, lissage, dernière variation, **cumul des hausses**, compteur, durée d'activité, retards, hystérésis, mémoire, échantillonnage |
| Horaires et tarifs | Plage horaire (jours de la semaine, passage de minuit), **Tempo EDF** (couleur, heures creuses, prix en cours, prix HC et HP du jour) |
| Notes | Commentaire libre, redimensionnable, sans effet sur le calcul |
| Logique | Comparaisons, entre deux bornes, ET, OU, OU exclusif, NON, si/alors/sinon, correspondance, valeur de secours |
| Texte | Conversions, composition de texte, transformations, recherche, expression Jinja |
| Déclencheurs et actions | Allumage, extinction, appui, choix d'une valeur → appel d'action, condition, attente |
| Déclencheurs d'automatisation | Changement d'état, seuil franchi, heure précise, condition vraie |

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

### Automatisations

Le second onglet de la barre latérale. Une automatisation est un graphe comme une entité, mais sans nœud « Sortie » : elle réagit à un déclencheur, puis suit les liens d'action (« Condition », « Attendre », « Appeler une action »). Les conditions se calculent avec tous les nœuds habituels (entités, comparaisons, ET/OU, plage horaire, Tempo…).

| Déclencheur | Se déclenche quand |
| --- | --- |
| Changement d'état | l'état (ou un attribut) d'une entité change, éventuellement « depuis » ou « vers » une valeur, et dure N secondes |
| Seuil franchi | une valeur passe au-dessus ou en dessous d'un seuil (une fois par franchissement), et dure N secondes |
| À une heure | il est l'heure dite, secondes comprises, les jours choisis |
| Condition vraie | le signal branché passe de faux à vrai, et dure N secondes : à vous de le calculer comme vous voulez |

Plusieurs déclencheurs peuvent mener à la même suite d'actions, et chaque déclencheur peut avoir la sienne : c'est ce qui remplace les conditions sur l'identifiant du déclencheur de Home Assistant. Les valeurs sont recalculées au moment de chaque action, pas au moment du déclenchement.

**Exemple (chauffe-eau au soleil).** Trois déclencheurs « Seuil franchi » / « À une heure » (surplus, batterie haute, 12 h 00 min 30 s) mènent à une « Condition » alimentée par un « ET » (Tempo blanc ou bleu, bilan sous −1600 W, batterie au-dessus de 79 %, plage horaire 12 h-17 h, cumulus éteint) puis à « Appeler une action » `switch.turn_on`. Trois autres déclencheurs (nuage, batterie basse, gros appareil) passent par un « ET » (cumulus allumé, plage horaire 12 h 31-18 h) vers `switch.turn_off`, et un dernier, « À une heure » 18 h, mène à une condition « cumulus allumé » vers le même `switch.turn_off`.

- **Tester** : le bouton ▶ d'un déclencheur lance ses actions tout de suite (automatisation enregistrée, sans modification en cours). Le **Journal** montre les 20 dernières exécutions, étape par étape, avec les erreurs.
- **Activer / désactiver** : l'interrupteur de l'en-tête agit immédiatement, sans « Enregistrer ». Une automatisation n'est pas une entité : elle n'apparaît pas dans les automatisations natives de Home Assistant et s'active depuis HANode.
- **Mode** (Réglages) : « une seule exécution à la fois » (un déclenchement pendant une exécution est ignoré), « relancer » ou « en parallèle ».
- **Un signal déjà vrai ne déclenche pas** : il faut un franchissement, comme dans Home Assistant. Après un redémarrage, les déclencheurs repartent de l'état présent, une fois Home Assistant démarré. Pour vérifier à heure fixe, ajoutez un déclencheur « À une heure ».
- Deux changements d'état très rapprochés restent distincts pour « Changement d'état » (off puis on dans le même instant). Les autres déclencheurs lisent l'état courant.
- Les automatisations sont stockées dans `.storage/hanode.automations`. Le journal n'est pas conservé au redémarrage.
- « Historique » fonctionne aussi : il rejoue les calculs (conditions, signaux) sur le passé, pour comprendre pourquoi un déclencheur est parti ou non. Aucune action n'est exécutée.

### Sous-blocs

Pour un schéma complexe, rangez une partie du graphe dans un **sous-bloc** nommé (par exemple « Batterie > 80 % »). Sélectionnez des nœuds puis cliquez sur **Regrouper** : les liens qui entrent ou sortent deviennent les entrées et les sorties du sous-bloc. « Dégrouper » (avec le sous-bloc sélectionné) sort ses nœuds et rebranche les liens. Double-clic (ou « Ouvrir ») pour entrer dedans, « Retour » ou le fil d'Ariane pour remonter. Les valeurs en direct restent visibles à l'intérieur.

Le bouton en forme de flèche dans l'en-tête d'un nœud **replie ses réglages** (utile pour Tempo une fois les prix saisis) : seules les entrées et les sorties restent affichées.

Un sous-bloc porte n'importe quel type de valeur. Il se renomme, peut en contenir d'autres, et se copie d'une entité à l'autre avec `Ctrl+C` / `Ctrl+V`. Il ne contient que des valeurs : pas de déclencheurs ni d'actions.

### Sous-entités

Le nœud **Sortie d'entité secondaire** (catégorie « Sous-blocs », utilisable dans un sous-bloc ou à la racine) publie sa valeur comme une entité rattachée à l'entité parente : capteur ou capteur binaire, avec une unité. Elle apparaît dans la liste sous son entité, avec sa valeur, et se glisse dans un autre graphe comme n'importe quelle entité.

Case **Visible dans Home Assistant** : décochée, l'entité est *masquée* dans Home Assistant (tableaux de bord, sélecteurs) mais existe toujours : elle garde son historique et reste utilisable dans HANode. Cochée, elle est visible. Une sous-entité disparaît avec son nœud ou son entité parente.

### Ignorer les petites valeurs

**Seuil de bruit** garde la valeur telle quelle quand elle dépasse le seuil, sinon la remplace par une valeur fixe (0 par défaut). Une puissance à 100 W qui tombe parfois à 0,1 ou 0,7 reste à 0 avec un seuil de 5. Ce n'est pas un filtre au sens du signal : pour lisser un bruit continu, utilisez « Lissage ».

### Total qui survit aux remises à zéro

Un capteur « économisé aujourd'hui » repart de zéro chaque nuit. L'Intégrale ne convient pas (elle multiplie par le temps). Branchez-le à **Cumul des hausses** : le nœud additionne chaque hausse ; quand la valeur retombe près de zéro (sous 10 % de sa valeur précédente, réglable), il compte ce qu'elle vaut depuis le retour à zéro. Une baisse partielle (deux compteurs additionnés qui ne repartent pas à zéro au même instant, une descente lissée) n'ajoute rien. Le total continue donc de grimper d'un jour à l'autre. À la création du nœud, il rejoue l'historique enregistré du capteur (31 jours au maximum, et pas plus que ce que conserve Home Assistant : 10 jours par défaut) pour ne pas repartir de zéro. Décochez « Reprendre l'historique » pour commencer à 0. Une baisse isolée du capteur (valeur à 0 puis retour) serait comptée deux fois, comme pour un compteur `total_increasing` de Home Assistant.

### Ranger la liste

Dans les réglages d'une entité ou d'une automatisation, **Catégorie** la range dans une section de la liste (tapez un nom pour en créer une). Un clic sur le titre d'une section la replie. Sans catégorie, la liste reste groupée par type.

### Rattacher une entité à un appareil

Dans les réglages d'une entité, **Appareil** rattache l'entité (et ses sous-entités) à un appareil existant de Home Assistant, par exemple votre onduleur : elle apparaît sur la page de cet appareil. Choisir « Aucun » la détache. Un identifiant d'entité déjà créé ne change pas ; une entité créée directement rattachée prend le nom de l'appareil en préfixe.

### Simuler une automatisation

Dans une automatisation, **Historique** rejoue la période choisie et liste les déclenchements qui auraient eu lieu, avec les actions qu'ils auraient lancées (repères orange sur la courbe ; un clic sur un déclenchement s'y place). Rien n'est exécuté. Les attentes ne font pas avancer le temps du rejeu.

### Durée minimale, valeur à une heure

- **Durée minimale** suit une condition mais garde chaque état un temps minimum (par ex. 5 min allumé, 5 min éteint) : utile pour protéger un relais des allumages à répétition.
- **Valeur à une heure** mémorise la valeur à une heure précise chaque jour ; à 00:00, c'est la valeur de la veille en fin de journée (gain d'hier…). À la création, elle la retrouve dans l'historique.
- **Tempo EDF** accepte aussi la couleur de demain (entrée « Couleur demain ») et indique « Demain rouge / blanc / bleu ».

### Ménager la carte SD

Une entité n'écrit son état que si ce qui s'affiche change : avec « Décimales affichées » à 1, une puissance qui passe de 1200,31 à 1200,34 W n'est pas réécrite (pas de nouvelle ligne dans l'historique de Home Assistant). Le réglage **Écrire l'état au plus toutes les (s)** espace en plus les écritures : seule la dernière valeur de l'intervalle est écrite. Les sous-entités suivent les mêmes règles (leurs propres décimales, l'intervalle de l'entité parente). Le calcul, lui, reste précis.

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
- **Boucles** : un graphe ne peut pas se reboucler sur lui-même ; passez par « Valeur actuelle ». Les boucles entre entités sont automatiquement ralenties, et une automatisation qui se relance en boucle est limitée (20 déclenchements en 10 s).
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
