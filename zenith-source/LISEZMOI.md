# Zénith : QCM et Carnet dans une seule application

L’application finie est `zenith.html` : un seul fichier, à ouvrir d’un double-clic, sans Internet.
Ce dossier contient son code complet, utile seulement si tu veux la modifier.

## Reconstruire l’application

Il faut Node.js (version 20 ou plus récente). Dans ce dossier :

```
npm install
npm run build
```

Le résultat est `dist/index.html`. Pour travailler avec rechargement automatique : `npm run dev`.

## Où se trouve quoi

| Dossier ou fichier | Contenu |
|---|---|
| `src/App.jsx` | coque Zénith : en-tête, barre du bas, fenêtres, bascule entre les deux modules |
| `src/tabs.jsx`, `src/pilotage.jsx`, `src/data.js` | module Carnet, identique à ton code d’origine |
| `src/dock.jsx`, `src/ui.jsx`, `src/brand.jsx`, `src/styles.css` | composants, intro et style de Zénith |
| `src/qcm/cours/` | les 907 questions, synthèses et formules (m : micro, x : maths, s : statistique, d : droit) |
| `src/qcm/ecrans/` | écrans du QCM, un fichier par rôle |
| `src/qcm/css/` | habillage du QCM avec les couleurs de Zénith |
| `src/qcm/hote.js` | bloc isolé (Shadow DOM) dans lequel vit le QCM |
| `src/pont.js` | passerelle QCM vers Carnet |
| `outils/qcm-plugin.js` | assemble les fichiers du QCM pendant la construction |

## Où sont les données

Chaque module garde la clé qu’il avait déjà : ce que tu as enregistré reste lisible.

| Clé du navigateur | Module |
|---|---|
| `umons-revision-q1` | QCM : réponses, Cahier Rouge, notes, calendrier, réglages |
| `aura_bento_os_v1` | Carnet : tout Zénith |
| `aura_bento_media` (IndexedDB) | Carnet : image ou vidéo de fond |
| `app_zenith_shell` | coque : dernier module ouvert, thème automatique |

## Conflits évités

- **Styles** : `.btn`, `.chip`, `.row`, `.pop` et les animations `pop` existaient des deux côtés. Le QCM vit dans un Shadow DOM : aucun style ni identifiant ne traverse, sauf les variables de couleur et les polices de Zénith.
- **Variables et fonctions** : le QCM entier est enfermé dans une seule fonction, `mountQcm({ host, shell })`.
- **Touches** : Ctrl+K, Échap et les touches de réponse ne concernent que le module affiché.
- **Thème, titre de l’onglet, adresse, défilement** : la coque les pilote, chaque module retrouve sa place.
- **Sauvegardes** : deux formats différents, chacun reconnu à l’import même si tu te trompes de module.

## À ne pas publier

Les questions viennent de tes syllabus et de tes annales. Les notes de droit interdisent leur reproduction publique : garde ce dossier et l’application pour toi.
