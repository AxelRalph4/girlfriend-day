/* ================================================================
   POUR TOI ❤️ — script principal
   -----------------------------------------------------------------
   Sommaire :
   1. Configuration (date de début, textes) — À PERSONNALISER ICI
   2. Données des souvenirs (tableau `memories`) — À PERSONNALISER ICI
   3. Utilitaires
   4. Curseur personnalisé
   5. Étoiles / coeurs ambiants (canvas)
   6. Lecteur audio
   7. Intro cinématique
   8. Compteur temps réel
   9. Cartes souvenirs progressives (Chapitre 2)
   10. Galerie immersive + lightbox
   11. Section vidéos + lecteur modal
   12. Film de nos souvenirs (mode cinéma)
   13. Cartes retournables (Chapitre 3 + 100 raisons)
   14. Lettre d'amour
   15. Mini-jeu "Vas-tu me quitter un jour ?"
   16. Easter eggs
   17. Section humour
   18. Final cinématique + cadeau
   19. Init général (scroll fluide, AOS, ScrollTrigger)
================================================================ */

/* ================================================================
   1. CONFIGURATION — modifie ces valeurs librement
================================================================ */
const CONFIG = {
  // Date de début de la relation (année, mois-1, jour, heure, minute)
  startDate: new Date(2023, 8, 10, 0, 0, 0), // 10 septembre 2023
  partnerName: "NTEUGHA",
  authorName: "Axel",
};

/* ================================================================
   2. DONNÉES DES SOUVENIRS
   -----------------------------------------------------------------
   Pour ajouter/supprimer un souvenir : ajoute ou retire un objet
   dans le tableau ci-dessous. Champs :
     type : "image" | "video"
     src  : chemin vers le fichier dans assets/
     date : texte libre (peut être vide "")
     text : petite phrase associée
     mood : (vidéos uniquement) "drole" | "tendre" | "souvenir"
================================================================ */
const memoryTexts = [
  "Un simple moment qui est devenu un souvenir.",
  "Je ne savais pas encore que je sourirais autant avec toi.",
  "Ce genre de moment paraît petit, mais c'est exactement ce que je veux garder.",
  "Si je pouvais revivre certains moments encore et encore, celui-ci ferait partie de la liste.",
  "Un jour ordinaire, rendu inoubliable par toi.",
  "Ce sourire-là, je pourrais le regarder toute une vie.",
  "Un instant volé, gardé précieusement.",
  "Rien de spécial ce jour-là. Sauf toi.",
  "Une photo de plus, une raison de plus.",
  "Ce moment-là mérite d'être raconté encore et encore.",
];

const videoMoods = {
  drole: "Merci pour tous ces moments où tu m'as fait rire.",
  tendre: "Il y a des moments qu'on voudrait mettre sur pause.",
  souvenir: "Un jour on regardera tout ça avec le sourire.",
};
const moodCycle = ["tendre", "drole", "souvenir"];

const photoCount = 29;
const videoCount = 20;

const memories = [];
for (let i = 1; i <= photoCount; i++) {
  const n = String(i).padStart(2, "0");
  memories.push({
    type: "image",
    src: `assets/photos/photo-${n}.jpg`,
    date: "",
    text: memoryTexts[(i - 1) % memoryTexts.length],
  });
}
for (let i = 1; i <= videoCount; i++) {
  const n = String(i).padStart(2, "0");
  const mood = moodCycle[(i - 1) % moodCycle.length];
  memories.push({
    type: "video",
    src: `assets/videos/video-${n}.mp4`,
    poster: `assets/videos/posters/video-${n}.jpg`,
    date: "",
    text: videoMoods[mood],
    mood,
  });
}

const photoMemories = memories.filter((m) => m.type === "image");
const videoMemories = memories.filter((m) => m.type === "video");

/* Chapitre 3 — ce que j'aime chez toi */
const likes = [
  "Ton sourire.",
  "Ta façon de parler.",
  "Ta personnalité.",
  "Ta manière de me rendre heureux.",
  "Tes petites habitudes.",
  "La personne que tu es.",
];

/* 100 raisons — la liste est complétée automatiquement si besoin */
const reasonsSeed = [
  "Ton sourire.", "Ton rire.", "Ta façon de me regarder.", "Ta voix.",
  "Tes petites habitudes.", "Ta personnalité.", "Les moments où tu me fais rire.",
  "La personne que tu es.", "Ta patience avec moi.", "Ta douceur.",
  "Ta force tranquille.", "Ta curiosité.", "Ta manière de raconter une histoire.",
  "Ton regard le matin.", "Ta façon de dire mon prénom.", "Ton énergie.",
  "Ta bonne humeur.", "Ta générosité.", "Ta manière de prendre soin de moi.",
  "Ton honnêteté.", "Ta créativité.", "Ta façon de danser sans te soucier du regard des autres.",
  "Ton humour parfois inattendu.", "Ta loyauté.", "Ta manière de m'écouter vraiment.",
  "Ta façon de chanter faux avec conviction.", "Ton courage.", "Ta tendresse.",
  "Ta manière de voir la vie.", "Ta simplicité.",
];
const reasons = [];
for (let i = 0; i < 100; i++) {
  reasons.push(reasonsSeed[i % reasonsSeed.length]);
}

/* Lettre d'amour — texte complet, modifiable librement */
const letterParagraphs = [
  `Le 10 septembre 2023, je ne savais pas encore que cette journée allait devenir un point de départ. Un simple jour, comme un autre, jusqu'à ce qu'il ne le soit plus.`,
  `Depuis, tu es devenue bien plus qu'un souvenir parmi d'autres. Tu es le fil qui relie mes journées les plus ordinaires à quelque chose qui ressemble à du bonheur.`,
  `Il y a eu des moments heureux, beaucoup. Des fous rires pour rien, des silences confortables, des petites victoires qu'on a célébrées ensemble.`,
  `Il y a eu aussi des moments plus difficiles. Je ne veux pas prétendre que tout a toujours été simple, parce qu'une relation parfaite n'existe pas. Ce qui existe, en revanche, c'est le choix de continuer à essayer, ensemble, à chaque fois.`,
  `Et c'est exactement ce que je veux : continuer à construire quelque chose avec toi. Pas quelque chose de parfait, mais quelque chose de vrai.`,
  `Alors avant toute chose, je voulais simplement te dire merci. Merci pour ta patience, merci pour ta présence, merci pour tout ce que tu apportes, souvent sans même t'en rendre compte.`,
];

/* ================================================================
   2bis. FILET DE SÉCURITÉ — le site ne doit JAMAIS dépendre
   entièrement d'un CDN externe. Si GSAP ne s'est pas chargé
   (réseau lent, bloqueur de script, CDN indisponible...), on
   fournit un remplaçant minimal qui applique directement l'état
   final (sans animation) plutôt que de laisser le site planter.
================================================================ */
(function ensureGsapFallback() {
  if (window.gsap) return;
  console.warn("GSAP indisponible : repli sur des transitions simples (le site reste fonctionnel).");

  function resolveTargets(target) {
    if (typeof target === "string") return Array.from(document.querySelectorAll(target));
    if (target instanceof NodeList || Array.isArray(target)) return Array.from(target);
    return [target];
  }

  function applyVars(el, vars) {
    if (!el) return;
    const reserved = ["duration", "delay", "ease", "onComplete", "onUpdate", "onStart", "stagger", "scrollTrigger"];
    if (el.style !== undefined) {
      if (vars.opacity !== undefined) el.style.opacity = vars.opacity;
      if (vars.display !== undefined) el.style.display = vars.display;
      if (vars.filter !== undefined) el.style.filter = vars.filter;
      if (vars.x !== undefined || vars.y !== undefined || vars.scale !== undefined || vars.rotate !== undefined) {
        const x = vars.x || 0, y = vars.y || 0, sc = vars.scale !== undefined ? vars.scale : 1, rot = vars.rotate || 0;
        el.style.transform = `translate(${x}px,${y}px) scale(${sc}) rotate(${rot}deg)`;
      }
      if (vars.volume !== undefined && "volume" in el) el.volume = vars.volume;
    } else {
      Object.keys(vars).forEach((k) => { if (!reserved.includes(k)) el[k] = vars[k]; });
    }
  }

  function runTween(target, vars) {
    const els = resolveTargets(target);
    const delay = (vars.delay || 0) * 1000;
    setTimeout(() => {
      els.forEach((el) => applyVars(el, vars));
      if (typeof vars.onUpdate === "function") vars.onUpdate.call({ targets: () => els });
      if (typeof vars.onComplete === "function") vars.onComplete();
    }, delay);
    return { kill() {}, targets: () => els };
  }

  window.gsap = {
    to: (target, vars) => runTween(target, vars),
    from: (target, vars) => runTween(target, vars),
    fromTo: (target, fromVars, toVars) => runTween(target, toVars),
    set: (target, vars) => runTween(target, { ...vars, delay: 0 }),
    registerPlugin: () => {},
    ticker: { add: () => {}, remove: () => {}, lagSmoothing: () => {} },
    timeline: () => {
      const tl = { to: () => tl, from: () => tl, fromTo: () => tl, set: () => tl, kill: () => {} };
      return tl;
    },
  };
})();

/* ================================================================
   3. UTILITAIRES
================================================================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;

function rand(min, max) { return Math.random() * (max - min) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function showToast(message) {
  const container = $("#toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* ================================================================
   4. CURSEUR PERSONNALISÉ
================================================================ */
function initCursor() {
  if (isTouch) return;
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });
  (function loop() {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  $$("a, button, .polaroid, .video-card, .flip-card, .memory-card").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
  });
}

/* ================================================================
   5. ÉTOILES / COEURS AMBIANTS
================================================================ */
const starCanvas = $("#star-canvas");
const starCtx = starCanvas.getContext("2d");
let stars = [];
let starAnimId = null;
let heartFormationProgress = 0; // 0 = étoiles dispersées, 1 = coeur formé
let heartFormationActive = false;

function resizeStarCanvas() {
  starCanvas.width = window.innerWidth * devicePixelRatio;
  starCanvas.height = window.innerHeight * devicePixelRatio;
  starCanvas.style.width = window.innerWidth + "px";
  starCanvas.style.height = window.innerHeight + "px";
  starCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function heartPoint(t, cx, cy, scale) {
  // Équation paramétrique de coeur
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return { x: cx + x * scale, y: cy + y * scale };
}

function createStars(count) {
  stars = [];
  const w = window.innerWidth, h = window.innerHeight;
  for (let i = 0; i < count; i++) {
    stars.push({
      x: rand(0, w),
      y: rand(0, h),
      baseX: rand(0, w),
      baseY: rand(0, h),
      r: rand(0.6, 1.8),
      tw: rand(0, Math.PI * 2),
      speed: rand(0.4, 1.4),
      heartT: (i / count) * Math.PI * 2,
      isHeartShaped: i % 3 === 0,
    });
  }
}

let shootingStars = [];
function maybeSpawnShootingStar() {
  if (Math.random() < 0.006 && shootingStars.length < 2) {
    shootingStars.push({
      x: rand(0, window.innerWidth * 0.6),
      y: rand(0, window.innerHeight * 0.3),
      len: rand(80, 160),
      speed: rand(9, 15),
      life: 1,
    });
  }
}

function drawStars(time) {
  const w = window.innerWidth, h = window.innerHeight;
  starCtx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.42;
  const heartScale = Math.min(w, h) / 22;

  stars.forEach((s) => {
    let tx = s.baseX, ty = s.baseY;
    if (heartFormationProgress > 0) {
      const hp = heartPoint(s.heartT, cx, cy, heartScale);
      tx = s.baseX + (hp.x - s.baseX) * heartFormationProgress;
      ty = s.baseY + (hp.y - s.baseY) * heartFormationProgress;
    }
    s.x += (tx - s.x) * 0.04;
    s.y += (ty - s.y) * 0.04;

    const twinkle = 0.5 + 0.5 * Math.sin(time * 0.001 * s.speed + s.tw);
    const alpha = 0.35 + twinkle * 0.65;
    starCtx.beginPath();
    if (heartFormationProgress > 0.6) {
      starCtx.fillStyle = `rgba(245, 184, 214, ${alpha})`;
    } else {
      starCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    }
    starCtx.arc(s.x, s.y, s.r * (1 + heartFormationProgress * 0.6), 0, Math.PI * 2);
    starCtx.fill();
  });

  if (!heartFormationActive) {
    maybeSpawnShootingStar();
    shootingStars.forEach((sh) => {
      sh.x += sh.speed;
      sh.y += sh.speed * 0.45;
      sh.life -= 0.012;
      const grad = starCtx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.45);
      grad.addColorStop(0, `rgba(255,255,255,${sh.life})`);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      starCtx.strokeStyle = grad;
      starCtx.lineWidth = 2;
      starCtx.beginPath();
      starCtx.moveTo(sh.x, sh.y);
      starCtx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.45);
      starCtx.stroke();
    });
    shootingStars = shootingStars.filter((sh) => sh.life > 0 && sh.x < window.innerWidth + 200);
  }

  starAnimId = requestAnimationFrame(drawStars);
}

function initStars() {
  resizeStarCanvas();
  createStars(prefersReducedMotion ? 60 : window.innerWidth < 640 ? 90 : 160);
  window.addEventListener("resize", () => {
    resizeStarCanvas();
  });
  drawStars(0);
}

function formHeart(active) {
  heartFormationActive = active;
  gsap.to({ v: heartFormationProgress }, {
    v: active ? 1 : 0,
    duration: 2.6,
    ease: "power2.inOut",
    onUpdate: function () { heartFormationProgress = this.targets()[0].v; },
  });
}

/* Coeurs flottants ambiants (DOM, légers) */
function spawnFloatingHeart() {
  const container = $("#floating-hearts");
  const el = document.createElement("div");
  el.className = "floating-heart";
  el.textContent = pick(["❤️", "💗", "💕"]);
  el.style.left = rand(4, 96) + "vw";
  el.style.setProperty("--drift", rand(-60, 60) + "px");
  el.style.animationDuration = rand(7, 13) + "s";
  el.style.fontSize = rand(0.8, 1.6) + "rem";
  container.appendChild(el);
  setTimeout(() => el.remove(), 14000);
}
function initFloatingHearts() {
  if (prefersReducedMotion) return;
  setInterval(spawnFloatingHeart, 2600);
}

/* ================================================================
   6. LECTEUR AUDIO
================================================================ */
function initAudioPlayer() {
  const audio = $("#bg-audio");
  const toggle = $("#audio-toggle");
  const iconPlay = $("#icon-play");
  const iconPause = $("#icon-pause");
  const slider = $("#volume-slider");
  audio.volume = 0.5;

  function setPlayingUI(playing) {
    iconPlay.style.display = playing ? "none" : "block";
    iconPause.style.display = playing ? "block" : "none";
  }

  toggle.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {});
      setPlayingUI(true);
    } else {
      audio.pause();
      setPlayingUI(false);
    }
  });

  slider.addEventListener("input", () => { audio.volume = parseFloat(slider.value); });

  window.startBackgroundMusic = function () {
    audio.volume = 0;
    audio.play().then(() => {
      gsap.to(audio, { volume: 0.5, duration: 2.5 });
      setPlayingUI(true);
    }).catch(() => { setPlayingUI(false); });
  };

  window.duckMusic = function (down) {
    gsap.to(audio, { volume: down ? 0.75 : 0.5, duration: .8 });
  };
}

/* ================================================================
   7. INTRO CINÉMATIQUE
================================================================ */
function typeLine(el, text, speed = 45) {
  return new Promise((resolve) => {
    el.style.opacity = 1;
    let i = 0;
    (function step() {
      el.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) {
        setTimeout(step, speed);
      } else {
        resolve();
      }
    })();
  });
}

async function playIntroSequence() {
  const lines = $$(".tw-line");
  for (const line of lines) {
    await typeLine(line, line.dataset.text);
    await new Promise((r) => setTimeout(r, 850));
    if (line !== lines[lines.length - 1]) {
      gsap.to(line, { opacity: 0, duration: 0.5 });
    }
  }
  const startBtn = $("#start-btn");
  startBtn.hidden = false;
}

function initIntro() {
  const intro = $("#intro");
  const startBtn = $("#start-btn");
  const flash = $("#light-flash");
  const main = $("#main-content");
  const audioPlayer = $("#audio-player");

  // Étoiles progressives en fond d'intro : gérées par le canvas global déjà actif
  playIntroSequence();

  startBtn.addEventListener("click", () => {
    // Explosion douce de lumière
    gsap.to(flash, { opacity: 1, duration: 0.5, onComplete: () => {
      gsap.to(flash, { opacity: 0, duration: 1, delay: 0.15 });
    }});

    // Étoiles -> coeurs, brièvement, pour marquer la transition
    formHeart(true);
    setTimeout(() => formHeart(false), 1600);

    window.startBackgroundMusic();

    intro.classList.add("is-gone");
    setTimeout(() => {
      intro.style.display = "none";
      main.hidden = false;
      audioPlayer.classList.remove("is-hidden");
      document.dispatchEvent(new CustomEvent("site:entered"));
    }, 1200);
  });
}

/* ================================================================
   8. COMPTEUR TEMPS RÉEL
================================================================ */
function initCounter() {
  const els = {
    years: $("#c-years"), months: $("#c-months"), days: $("#c-days"),
    hours: $("#c-hours"), minutes: $("#c-minutes"), seconds: $("#c-seconds"),
  };

  function update() {
    const now = new Date();
    const start = CONFIG.startDate;
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonth; months--;
    }
    if (months < 0) { months += 12; years--; }

    els.years.textContent = years;
    els.months.textContent = months;
    els.days.textContent = days;
    els.hours.textContent = String(hours).padStart(2, "0");
    els.minutes.textContent = String(minutes).padStart(2, "0");
    els.seconds.textContent = String(seconds).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/* ================================================================
   9. CARTES SOUVENIRS PROGRESSIVES (Chapitre 2)
================================================================ */
function initMemoryCards() {
  const container = $("#memory-cards");
  const subset = photoMemories.slice(0, 10);
  subset.forEach((m) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.innerHTML = `
      <img class="memory-card-media" src="${m.src}" alt="Souvenir" loading="lazy">
      <div class="memory-card-body">
        ${m.date ? `<div class="memory-card-date">${m.date}</div>` : ""}
        <p class="memory-card-text">${m.text}</p>
      </div>`;
    container.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  $$(".memory-card", container).forEach((el) => observer.observe(el));
}

/* ================================================================
   10. GALERIE IMMERSIVE + LIGHTBOX
================================================================ */
function initGallery() {
  const wall = $("#gallery-wall");
  photoMemories.forEach((m, i) => {
    const rot = (i % 5 - 2) * 2.4;
    const card = document.createElement("div");
    card.className = "polaroid";
    card.style.setProperty("--rot", rot + "deg");
    card.innerHTML = `<img src="${m.src}" alt="Souvenir" loading="lazy"><span class="polaroid-caption">❤</span>`;
    card.addEventListener("click", () => openLightbox(m));
    wall.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  $$(".polaroid", wall).forEach((el) => observer.observe(el));
}

function spawnLightboxParticles() {
  const container = $("#lightbox-particles");
  container.innerHTML = "";
  const count = prefersReducedMotion ? 0 : 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const isHeart = Math.random() < 0.5;
    p.textContent = isHeart ? "❤" : "✦";
    p.style.position = "absolute";
    p.style.left = rand(10, 90) + "%";
    p.style.top = rand(10, 90) + "%";
    p.style.fontSize = rand(0.7, 1.4) + "rem";
    p.style.color = isHeart ? "rgba(245,184,214,.7)" : "rgba(217,178,106,.8)";
    p.style.opacity = 0;
    container.appendChild(p);
    gsap.to(p, { opacity: 1, y: -20, duration: 1.4, delay: rand(0, 0.6), ease: "power1.out" });
  }
}

function openLightbox(m) {
  const lightbox = $("#lightbox");
  $("#lightbox-img").src = m.src;
  $("#lightbox-text").textContent = m.text;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  spawnLightboxParticles();
}
function closeLightbox() {
  const lightbox = $("#lightbox");
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
}

/* ================================================================
   11. SECTION VIDÉOS + LECTEUR MODAL
================================================================ */
const moodLabel = { drole: "😂 drôle", tendre: "❤️ tendre", souvenir: "🥹 souvenir" };

function initVideoGrid() {
  const grid = $("#video-grid");
  videoMemories.forEach((m) => {
    const card = document.createElement("div");
    card.className = "video-card";
    card.innerHTML = `
      <span class="video-card-tag">${moodLabel[m.mood] || ""}</span>
      <img src="${m.poster}" alt="Aperçu vidéo" loading="lazy">
      <div class="video-card-play"><span>▶</span></div>
      <p class="video-card-sub">${m.text}</p>`;
    card.addEventListener("click", () => openVideoModal(m));
    grid.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  $$(".video-card", grid).forEach((el) => observer.observe(el));
}

function openVideoModal(m) {
  const modal = $("#video-modal");
  const player = $("#video-modal-player");
  player.src = m.src; // chargé seulement au clic (aucune vidéo préchargée)
  player.load();
  player.play().catch(() => {});
  $("#video-modal-caption").textContent = m.text;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  window.duckMusic(false);
  $("#bg-audio").pause();
}
function closeVideoModal() {
  const modal = $("#video-modal");
  const player = $("#video-modal-player");
  player.pause();
  player.removeAttribute("src");
  player.load();
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

/* ================================================================
   12. FILM DE NOS SOUVENIRS (mode cinéma)
================================================================ */
const cinemaCaptions = [
  "Des milliers de secondes...",
  "Des centaines de sourires...",
  "Des souvenirs qu'on n'oubliera jamais...",
  "Une seule personne...",
];

function initCinema() {
  $("#film-btn").addEventListener("click", () => playCinema());
  $("#cinema-close").addEventListener("click", () => stopCinema());
}

let cinemaTimer = null;
let cinemaIndex = 0;
let cinemaSequence = [];

function buildCinemaSequence() {
  // Alterne photo/photo/vidéo, insère les légendes du cahier entre les scènes
  const seq = [];
  const photos = photoMemories.slice(0, 10);
  const videos = videoMemories.slice(0, 4);
  const pool = [];
  photos.forEach((p, i) => { pool.push(p); if (i === 1) pool.push({ caption: cinemaCaptions[0] }); });
  pool.push({ caption: cinemaCaptions[1] });
  videos.slice(0, 2).forEach((v) => pool.push(v));
  pool.push({ caption: cinemaCaptions[2] });
  photos.slice(2, 5).forEach((p) => pool.push(p));
  pool.push({ caption: cinemaCaptions[3] });
  pool.push({ caption: "Toi ❤️", isFinal: true });
  return pool;
}

function playCinema() {
  cinemaSequence = buildCinemaSequence();
  cinemaIndex = 0;
  const cinema = $("#cinema");
  cinema.classList.add("is-open");
  cinema.setAttribute("aria-hidden", "false");
  window.duckMusic(false);
  showCinemaFrame();
}

function showCinemaFrame() {
  const imgEl = $("#cinema-media-img");
  const videoEl = $("#cinema-media-video");
  const caption = $("#cinema-caption");
  imgEl.classList.remove("is-showing");
  videoEl.classList.remove("is-showing");
  videoEl.pause();

  if (cinemaIndex >= cinemaSequence.length) {
    setTimeout(() => stopCinema(), 2200);
    return;
  }
  const frame = cinemaSequence[cinemaIndex];
  let holdTime = 2600;

  if (frame.caption) {
    caption.textContent = frame.caption;
    caption.style.fontSize = frame.isFinal ? "clamp(2rem, 7vw, 3.4rem)" : "";
    holdTime = frame.isFinal ? 3000 : 2000;
  } else if (frame.type === "image") {
    imgEl.src = frame.src;
    imgEl.classList.add("is-showing");
    caption.textContent = "";
    holdTime = 2400;
  } else if (frame.type === "video") {
    videoEl.src = frame.src;
    videoEl.classList.add("is-showing");
    videoEl.currentTime = 0;
    videoEl.play().catch(() => {});
    caption.textContent = "";
    holdTime = 4000;
  }

  cinemaIndex++;
  cinemaTimer = setTimeout(showCinemaFrame, holdTime);
}

function stopCinema() {
  clearTimeout(cinemaTimer);
  const cinema = $("#cinema");
  cinema.classList.remove("is-open");
  cinema.setAttribute("aria-hidden", "true");
  $("#cinema-media-video").pause();
  window.duckMusic(false);
}

/* ================================================================
   13. CARTES RETOURNABLES (Chapitre 3 + 100 raisons)
================================================================ */
function initFlipCards() {
  const grid = $("#likes-grid");
  likes.forEach((text) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-face flip-card-front">❤️</div>
        <div class="flip-card-face flip-card-back">${text}</div>
      </div>`;
    card.addEventListener("click", () => {
      const wasFlipped = card.classList.contains("is-flipped");
      card.classList.toggle("is-flipped");
      if (!wasFlipped && window.confetti && !prefersReducedMotion) {
        confetti({ particleCount: 18, spread: 45, gravity: 0.6, scalar: 0.6, origin: { y: 0.6 } });
      }
    });
    grid.appendChild(card);
  });
}

function initReasonsGrid() {
  const grid = $("#reasons-grid");
  const counterEl = $("#reasons-found");
  let found = 0;
  reasons.forEach((text, i) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-face flip-card-front">${i + 1}</div>
        <div class="flip-card-face flip-card-back">${text}</div>
      </div>`;
    card.addEventListener("click", () => {
      if (!card.classList.contains("is-flipped")) {
        found++;
        counterEl.textContent = found;
        if (found % 10 === 0 && window.confetti && !prefersReducedMotion) {
          confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
        }
      }
      card.classList.toggle("is-flipped");
    });
    grid.appendChild(card);
  });
}

/* ================================================================
   14. LETTRE D'AMOUR
================================================================ */
function initLetter() {
  const envelope = $("#envelope");
  const scene = $("#letter-scene");
  const textEl = $("#letter-text-content");
  const finalEl = $("#letter-final");
  let opened = false;

  envelope.addEventListener("click", async () => {
    envelope.classList.add("is-open");
    window.duckMusic(true);
    setTimeout(async () => {
      scene.classList.add("is-open");
      scene.setAttribute("aria-hidden", "false");
      if (!opened) {
        opened = true;
        await playLetter(textEl, finalEl);
      }
    }, 700);
  });

  $("#letter-close").addEventListener("click", () => {
    scene.classList.remove("is-open");
    scene.setAttribute("aria-hidden", "true");
    window.duckMusic(false);
  });
}

async function playLetter(textEl, finalEl) {
  const full = letterParagraphs.join("\n\n");
  let i = 0;
  textEl.textContent = "";
  await new Promise((resolve) => {
    (function step() {
      textEl.textContent = full.slice(0, i);
      i += 3;
      if (i <= full.length) {
        setTimeout(step, 18);
      } else {
        textEl.textContent = full;
        resolve();
      }
    })();
  });
  await new Promise((r) => setTimeout(r, 900));
  finalEl.hidden = false;
  gsap.from(finalEl, { opacity: 0, y: 20, duration: 1.2, ease: "power2.out" });
}

/* ================================================================
   15. MINI-JEU "VAS-TU ME QUITTER UN JOUR ?"
================================================================ */
const ouiTaunts = [
  "Impossible 😌", "Tu essaies vraiment ? 😂", "Erreur détectée ❤️",
  "Ce bouton n'est pas disponible 😭", "Réponse refusée 🤭",
];

function initMinigame() {
  const btnOui = $("#btn-oui");
  const btnNon = $("#btn-non");
  const container = $(".minigame-buttons");
  const taunt = $("#minigame-taunt");

  function fleeButton(clientX, clientY) {
    const rect = container.getBoundingClientRect();
    const bw = btnOui.offsetWidth, bh = btnOui.offsetHeight;
    let nx, ny, tries = 0;
    do {
      nx = rand(0, rect.width - bw);
      ny = rand(0, rect.height - bh);
      tries++;
    } while (tries < 8 && Math.hypot(nx - (clientX - rect.left), ny - (clientY - rect.top)) < 90);
    btnOui.style.left = nx + "px";
    btnOui.style.top = ny + "px";
    if (Math.random() < 0.4) {
      taunt.textContent = pick(ouiTaunts);
      gsap.fromTo(taunt, { opacity: 0 }, { opacity: 1, duration: .3 });
    }
    gsap.fromTo(btnOui, { scale: 0.85, rotate: rand(-8, 8) }, { scale: 1, rotate: 0, duration: .35, ease: "back.out(2)" });
  }

  btnOui.style.position = "absolute";
  const proximityHandler = (e) => {
    const rect = btnOui.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    if (dist < 110) fleeButton(e.clientX, e.clientY);
  };
  window.addEventListener("mousemove", proximityHandler);
  btnOui.addEventListener("touchstart", (e) => {
    e.preventDefault();
    fleeButton(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });
  btnOui.addEventListener("click", (e) => { e.preventDefault(); fleeButton(e.clientX, e.clientY); });

  btnNon.addEventListener("click", () => {
    if (window.confetti && !prefersReducedMotion) {
      confetti({ particleCount: 140, spread: 100, origin: { y: 0.6 }, colors: ["#f5b8d6", "#d9b26a", "#ffffff"] });
      setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 }, shapes: ["circle"] }), 300);
    }
    if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
    gsap.fromTo("body", { filter: "brightness(1.6)" }, { filter: "brightness(1)", duration: .6 });
    btnNon.disabled = true;
    btnOui.style.display = "none";
    taunt.textContent = "";
    const result = $("#minigame-result");
    result.hidden = false;
    $$(".result-line", result).forEach((line, i) => {
      setTimeout(() => line.classList.add("is-visible"), i * 900);
    });
  });
}

/* ================================================================
   16. EASTER EGGS
================================================================ */
function spawnClickableStars() {
  // Quelques étoiles cliquables en overlay DOM, positionnées aléatoirement
  const messages = ["Tu es incroyable ❤️", "Merci d'exister.", "Je suis chanceux de t'avoir.", "Ton sourire est mon préféré."];
  const wrap = document.createElement("div");
  wrap.style.position = "fixed";
  wrap.style.inset = "0";
  wrap.style.zIndex = "60";
  wrap.style.pointerEvents = "none";
  document.body.appendChild(wrap);

  for (let i = 0; i < 6; i++) {
    const star = document.createElement("button");
    star.textContent = "✦";
    star.setAttribute("aria-label", "Étoile secrète");
    star.style.position = "absolute";
    star.style.left = rand(5, 92) + "vw";
    star.style.top = rand(8, 92) + "vh";
    star.style.color = "rgba(240,217,168,.9)";
    star.style.fontSize = rand(1, 1.6) + "rem";
    star.style.pointerEvents = "auto";
    star.style.filter = "drop-shadow(0 0 6px rgba(240,217,168,.7))";
    star.style.animation = `scrollHint ${rand(2, 4)}s ease-in-out infinite`;
    star.addEventListener("click", () => {
      showToast(pick(messages));
      if (window.confetti && !prefersReducedMotion) {
        confetti({ particleCount: 20, spread: 40, scalar: 0.5, origin: { y: 0.4 } });
      }
      star.style.left = rand(5, 92) + "vw";
      star.style.top = rand(8, 92) + "vh";
    });
    wrap.appendChild(star);
  }
}

function initIdleDetector() {
  let idleTimer = null;
  const idleMsg = $("#idle-message");
  function reset() {
    idleMsg.classList.remove("is-visible");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      idleMsg.hidden = false;
      requestAnimationFrame(() => idleMsg.classList.add("is-visible"));
      setTimeout(() => { idleMsg.classList.remove("is-visible"); }, 3500);
    }, 15000);
  }
  ["mousemove", "touchstart", "scroll", "keydown", "click"].forEach((evt) =>
    window.addEventListener(evt, reset, { passive: true })
  );
  reset();
}

function initHeartDoubleClick() {
  document.addEventListener("dblclick", (e) => {
    if (window.confetti && !prefersReducedMotion) {
      confetti({
        particleCount: 30, spread: 60, scalar: 0.7,
        origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
        shapes: ["circle"], colors: ["#f5b8d6", "#ffd9ec"],
      });
    }
  });
}

function initSecretCode() {
  let buffer = "";
  window.addEventListener("keydown", (e) => {
    if (e.key.length === 1) {
      buffer = (buffer + e.key).slice(-4).toUpperCase();
      if (buffer === "LOVE") {
        if (window.confetti && !prefersReducedMotion) {
          confetti({ particleCount: 200, spread: 160, origin: { y: 0.5 } });
        }
        showToast("Tu as trouvé un secret ❤️");
      }
    }
  });
}

/* ================================================================
   17. SECTION HUMOUR
================================================================ */
const fakePopups = [
  { title: "⚠️ Analyse terminée.", body: "Résultat : une personne beaucoup trop importante détectée." },
  { title: "⚠️ Attention. Erreur système.", body: "Cause : elle est trop mignonne." },
];
function initHumour() {
  $("#fake-error-btn").addEventListener("click", () => {
    const data = pick(fakePopups);
    $("#fake-popup-title").textContent = data.title;
    $("#fake-popup-body").textContent = data.body;
    $("#fake-popup").hidden = false;
  });
  $("#fake-popup-close").addEventListener("click", () => { $("#fake-popup").hidden = true; });
}

/* ================================================================
   18. FINAL CINÉMATIQUE + CADEAU
================================================================ */
const heartCanvas = $("#heart-canvas");
const heartCtx = heartCanvas.getContext("2d");
let galaxyItems = [];

function resizeHeartCanvas() {
  heartCanvas.width = heartCanvas.offsetWidth * devicePixelRatio;
  heartCanvas.height = heartCanvas.offsetHeight * devicePixelRatio;
  heartCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function drawGalaxy(time) {
  const w = heartCanvas.offsetWidth, h = heartCanvas.offsetHeight;
  heartCtx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.38;
  galaxyItems.forEach((it) => {
    const angle = it.angle + time * 0.00006 * it.dir;
    const x = cx + Math.cos(angle) * it.radius;
    const y = cy + Math.sin(angle) * it.radius * 0.55;
    const scale = 0.7 + 0.3 * Math.sin(time * 0.0008 + it.phase);
    heartCtx.save();
    heartCtx.globalAlpha = 0.85;
    heartCtx.shadowColor = "rgba(245,184,214,.7)";
    heartCtx.shadowBlur = 14;
    heartCtx.translate(x, y);
    heartCtx.scale(scale, scale);
    heartCtx.drawImage(it.img, -it.size / 2, -it.size / 2, it.size, it.size);
    heartCtx.restore();
  });
  requestAnimationFrame(drawGalaxy);
}

function initGalaxy() {
  resizeHeartCanvas();
  window.addEventListener("resize", resizeHeartCanvas);
  const chosen = photoMemories.slice(10, 18);
  chosen.forEach((m, i) => {
    const img = new Image();
    img.src = m.src;
    galaxyItems.push({
      img,
      angle: (i / chosen.length) * Math.PI * 2,
      radius: rand(90, 190),
      dir: i % 2 === 0 ? 1 : -1,
      phase: rand(0, Math.PI * 2),
      size: rand(46, 74),
    });
  });
  drawGalaxy(0);
}

const finaleLines = [
  "Dans un monde rempli de milliards de personnes…",
  "Le plus beau hasard de ma vie a été de rencontrer la bonne personne.",
  "Depuis le 10 septembre 2023…",
  "Tu as ajouté des couleurs à des journées qui étaient parfois ordinaires.",
  "Je ne promets pas que chaque jour sera parfait…",
  "Mais je promets de continuer à prendre soin de ce que nous construisons.",
];

async function playFinaleSequence() {
  const msgEl = $("#finale-message");
  for (const line of finaleLines) {
    msgEl.textContent = "";
    gsap.fromTo(msgEl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9 });
    msgEl.textContent = line;
    await new Promise((r) => setTimeout(r, 2600));
    await gsap.to(msgEl, { opacity: 0, duration: 0.5 }).then(() => {});
  }
  msgEl.textContent = "";

  $("#finale-big").hidden = false;
  gsap.from("#finale-big", { opacity: 0, scale: 0.85, duration: 1.2, ease: "power2.out" });
  await new Promise((r) => setTimeout(r, 2600));
  gsap.to("#finale-big", { opacity: 0, duration: 0.6 });
  await new Promise((r) => setTimeout(r, 700));
  $("#finale-big").hidden = true;

  $("#finale-triplet").hidden = false;
  gsap.from("#finale-triplet p", { opacity: 0, y: 12, stagger: 0.5, duration: 0.8 });
  await new Promise((r) => setTimeout(r, 3200));
  gsap.to("#finale-triplet", { opacity: 0, duration: 0.6 });
  await new Promise((r) => setTimeout(r, 700));
  $("#finale-triplet").hidden = true;

  $("#finale-last").hidden = false;
  gsap.from("#finale-last p", { opacity: 0, y: 12, stagger: 0.4, duration: 0.9 });
  await new Promise((r) => setTimeout(r, 1200));

  const giftBtn = $("#gift-btn");
  giftBtn.hidden = false;
  gsap.from(giftBtn, { opacity: 0, y: 14, duration: 0.9 });
}

function initFinale() {
  let started = false;
  const finale = $("#finale");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !started) {
        started = true;
        formHeart(true);
        initGalaxy();
        playFinaleSequence();
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });
  observer.observe(finale);

  $("#gift-btn").addEventListener("click", openGiftScene);
}

const giftLines = ["Au fait…", "Je voulais juste te rappeler une dernière chose.", "Je t'aime. ❤️"];
async function openGiftScene() {
  const scene = $("#gift-scene");
  const body = $("#phone-notif-body");
  scene.classList.add("is-open");
  scene.setAttribute("aria-hidden", "false");
  window.duckMusic(true);
  await new Promise((r) => setTimeout(r, 1800));
  for (const line of giftLines) {
    body.textContent = "";
    gsap.fromTo(body, { opacity: 0 }, { opacity: 1, duration: .5 });
    body.textContent = line;
    await new Promise((r) => setTimeout(r, 2000));
  }
  if (window.confetti && !prefersReducedMotion) {
    confetti({ particleCount: 100, spread: 100, origin: { y: 0.4 }, colors: ["#f5b8d6", "#d9b26a"] });
  }
}

/* ================================================================
   19. INIT GÉNÉRAL
================================================================ */
function initModalClosers() {
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
  $("#video-modal-close").addEventListener("click", closeVideoModal);
  $("#video-modal-bg").addEventListener("click", closeVideoModal);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeVideoModal();
      stopCinema();
    }
  });
}

function initSmoothScrollAndReveal() {
  // Lenis — défilement fluide
  if (window.Lenis && !prefersReducedMotion) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  // AOS — apparitions au scroll
  if (window.AOS) {
    AOS.init({ duration: 900, once: true, offset: 60, disable: prefersReducedMotion });
  }

  // Parallaxe légère sur le hero
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to("[data-parallax]", {
      yPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initStars();
  initCursor();
  initAudioPlayer();
  initIntro();
  initModalClosers();
  initMinigame();
  initHumour();
  initIdleDetector();
  initHeartDoubleClick();
  initSecretCode();
});

document.addEventListener("site:entered", () => {
  initFloatingHearts();
  initCounter();
  initMemoryCards();
  initGallery();
  initVideoGrid();
  initCinema();
  initFlipCards();
  initReasonsGrid();
  initLetter();
  initFinale();
  spawnClickableStars();
  initSmoothScrollAndReveal();
});
