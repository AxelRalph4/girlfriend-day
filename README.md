# Pour toi ❤️ — Girlfriend Day

Un site romantique interactif, en HTML/CSS/JS pur (aucun backend, aucune installation), qui raconte votre histoire depuis le **10 septembre 2023**.

Ouvre simplement `index.html` dans un navigateur pour voir le résultat — ou publie-le gratuitement avec GitHub Pages (voir plus bas).

---

## 📁 Structure du projet

```
girlfriend-day/
│── index.html      → structure du site (toutes les sections)
│── style.css        → tout le design (couleurs, animations, responsive)
│── script.js         → toute la logique (souvenirs, compteur, jeux, effets)
│── README.md
│
└── assets/
    ├── photos/       → photo-01.jpg à photo-29.jpg
    ├── videos/        → video-01.mp4 à video-20.mp4
    │      └── posters/  → miniatures générées pour chaque vidéo
    └── music/
           music-principale.mp3
```

> 💡 Les fichiers originaux (noms iPhone, UUID…) ont été renommés en `photo-XX.jpg` / `video-XX.mp4` pour que tout reste simple à gérer et compatible avec tous les hébergeurs (certains noms d'origine contenaient des caractères spéciaux qui posent problème sur le web).

---

## ⚙️ Personnaliser le site

Tout se configure **en haut du fichier `script.js`**, dans la section `CONFIG` et le tableau `memories`.

### 1. Changer la date du 10 septembre 2023

```js
const CONFIG = {
  startDate: new Date(2023, 8, 10, 0, 0, 0), // année, mois-1, jour
  ...
};
```
⚠️ Le mois commence à `0` (janvier = 0, donc septembre = `8`).

### 2. Ajouter ou supprimer une photo / vidéo

Le site génère automatiquement le tableau `memories` à partir de `photoCount` (29) et `videoCount` (20). Pour ajouter un souvenir :

1. Dépose ton fichier dans `assets/photos/` (ex: `photo-30.jpg`) ou `assets/videos/` (ex: `video-21.mp4`).
2. Augmente le compteur correspondant dans `script.js` :
   ```js
   const photoCount = 30; // au lieu de 29
   ```
3. Pour une nouvelle vidéo, génère sa miniature (voir plus bas) et nomme-la `video-21.jpg` dans `assets/videos/posters/`.

Tu peux aussi construire le tableau `memories` **entièrement à la main** si tu préfères un contrôle total — le format attendu est :

```javascript
const memories = [
  {
    type: "image",
    src: "assets/photos/photo1.jpg",
    date: "10 septembre 2023",
    text: "Le premier jour de notre histoire."
  },
  {
    type: "video",
    src: "assets/videos/video1.mp4",
    poster: "assets/videos/posters/video1.jpg",
    date: "",
    text: "Un souvenir qui bouge.",
    mood: "tendre" // "drole" | "tendre" | "souvenir"
  }
];
```

### 3. Générer une miniature pour une vidéo

Si tu as `ffmpeg` installé sur ton ordinateur :

```bash
ffmpeg -ss 00:00:01 -i assets/videos/video-21.mp4 -frames:v 1 -vf "scale=480:-2" assets/videos/posters/video-21.jpg
```

Sinon, une simple capture d'écran de la vidéo (redimensionnée à ~480px de large) fonctionne aussi très bien.

### 4. Modifier les textes

- **Légendes des photos/vidéos** : tableau `memoryTexts` (photos) et `videoMoods` (vidéos) dans `script.js`.
- **Lettre d'amour** : tableau `letterParagraphs` dans `script.js` — un paragraphe par ligne.
- **"Ce que j'aime chez toi"** : tableau `likes`.
- **"100 raisons"** : tableau `reasonsSeed` (répété automatiquement jusqu'à 100 — ajoute autant de raisons uniques que tu veux, jusqu'à 100).
- **Prénom affiché en première section** : cherche `NTEUGHA` dans `index.html` (section `#hero`) et remplace-le.
- **Signature** : `CONFIG.authorName` dans `script.js`, et les occurrences `— Axel ❤️` dans `index.html`.

### 5. Changer les couleurs

Tout le système de couleurs est centralisé en haut de `style.css` :

```css
:root {
  --black-deep: #07050c;
  --violet: #3d1a63;
  --pink: #f5b8d6;
  --gold: #d9b26a;
  --white: #f8f5fb;
  ...
}
```
Change ces valeurs hexadécimales : tout le site (glow, dégradés, boutons…) suit automatiquement.

### 6. Changer la musique

Remplace `assets/music/music-principale.mp3` par ta propre musique **en gardant exactement ce nom de fichier**, ou renomme ton fichier et mets à jour le chemin dans `index.html` :

```html
<source src="assets/music/music-principale.mp3" type="audio/mpeg">
```

Pour une "musique finale" différente pendant le final cinématique, ajoute un second fichier (ex: `assets/music/music-finale.mp3`) et charge-le manuellement dans `script.js` au moment voulu (fonction `initFinale`).

---

## 📱 Responsive & performance

- Le site est pensé **mobile-first** : teste-le d'abord sur ton téléphone.
- **Lazy loading** : les photos utilisent `loading="lazy"`, les vidéos ne se chargent **jamais** avant qu'on clique dessus (seules de petites miniatures sont chargées au scroll).
- `prefers-reduced-motion` est respecté : si la personne a activé "réduire les animations" sur son appareil, les effets sont automatiquement allégés.
- Le projet contient beaucoup de médias (~115 Mo au total). C'est volontairement lourd (40+ souvenirs), mais rien ne se charge tant que ce n'est pas visible à l'écran.

💡 Recommandation : si le site te semble lent une fois en ligne, compresse tes vidéos (ex. avec [HandBrake](https://handbrake.fr/), gratuit) à ~720p avant de les déposer dans `assets/videos/`.

---

## 🚀 Publier gratuitement avec GitHub Pages

1. Crée un compte sur [github.com](https://github.com) si tu n'en as pas.
2. Crée un nouveau **repository** (public), par exemple `girlfriend-day`.
3. Dépose-y tout le contenu de ce dossier (`index.html`, `style.css`, `script.js`, `README.md`, `assets/`) — soit en glissant-déposant les fichiers depuis l'interface GitHub, soit avec Git :
   ```bash
   git init
   git add .
   git commit -m "Premier envoi ❤️"
   git branch -M main
   git remote add origin https://github.com/TON-NOM/girlfriend-day.git
   git push -u origin main
   ```
4. Dans le repository, va dans **Settings → Pages**.
5. Sous "Build and deployment", choisis **Deploy from a branch**, branche `main`, dossier `/ (root)`.
6. Attends 1 à 2 minutes : ton site sera accessible à une adresse du type :
   `https://TON-NOM.github.io/girlfriend-day/`

C'est tout — aucun serveur, aucune base de données, 100% gratuit.

---

## 🧩 Ce que contient le site

- Intro cinématique (ciel étoilé progressif, texte à la machine à écrire, transition en cœurs)
- Section d'ouverture avec le prénom, une citation et une photo
- Chapitre 1 : le 10 septembre 2023, avec une animation de calendrier
- Compteur en temps réel depuis cette date (années → secondes)
- Chapitre 2 : cartes-souvenirs qui apparaissent progressivement au scroll
- Galerie immersive façon polaroids avec vue plein écran
- Section vidéos avec miniatures et lecteur dédié
- Mode "Film de nos souvenirs" (diaporama cinéma avec légendes)
- Chapitre 3 : cartes retournables ("ce que j'aime chez toi")
- Lettre d'amour animée (enveloppe → ouverture → texte manuscrit)
- Section "100 raisons" avec compteur de découvertes
- Mini-jeu "Vas-tu me quitter un jour ?" (le bouton "Oui" fuit au clic/survol)
- Easter eggs : étoiles cachées cliquables, message si inactivité, double-clic = pluie de cœurs, code secret clavier `LOVE`
- Fausses popups humoristiques
- Final cinématique : les étoiles forment un cœur, galaxie de souvenirs, message final par paliers, dernier cadeau (notification façon message téléphone)
- Lecteur audio discret (lecture uniquement après interaction, comme l'exigent les navigateurs)

---

Fait avec ❤️ pour raconter une histoire, pas seulement montrer des photos.
