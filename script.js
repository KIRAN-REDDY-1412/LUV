/* ==========================================================================
   OUR LOVE STORY — INTERACTIVE VANILLA JS ENGINE
   Pure HTML5 / CSS3 / Vanilla JS · Zero External Dependencies
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. EDITABLE CONFIGURATION (FOR KIRAN TO PERSONALIZE)
     ------------------------------------------------------------------------ */
  const APP_CONFIG = {
    // IMPORTANT: Enter your chosen secret password string below (never guessed).
    // While left empty (""), Scene 01 shows a discreet setup note + Preview button.
    // Once you set a real password here, strict validation turns on automatically.
    secretPassword: "0303",
    passwordHint: "Our 1st kiss day and month",
    passwordCaseSensitive: false,

    // Couple photographs for Scene 04 (Our Album).
    // Place your actual photos inside assets/photos/ matching these filenames,
    // or update the paths here. Never replaced with stock photos.
    albumPhotos: [
      {
        id: "album-1",
        src: "assets/photos/album-1.jpg",
        label: "Memory 01",
        caption: "Where our little story began 🎒",
        aspect: "portrait",
      },
      {
        id: "album-2",
        src: "assets/photos/album-2.jpg",
        label: "Memory 02",
        caption: "My favourite beginning ❤️",
        aspect: "square",
      },
      {
        id: "album-3",
        src: "assets/photos/album-3.jpg",
        label: "Memory 03",
        caption: "Your smile, my happiness 🥺",
        aspect: "portrait",
      },
      {
        id: "album-4",
        src: "assets/photos/album-4.jpg",
        label: "Memory 04",
        caption: "Two hearts, countless memories 💜",
        aspect: "landscape",
      },
      {
        id: "album-5",
        src: "assets/photos/album-5.jpg",
        label: "Memory 05",
        caption: "Our beautiful craziness 😂",
        aspect: "square",
      },
      {
        id: "album-6",
        src: "assets/photos/album-6.jpg",
        label: "Memory 06",
        caption: "Still collecting reasons to smile ✨",
        aspect: "portrait",
      },
    ],

    // Scene 05: Our Songs.
    // Place your actual couple photos in assets/photos/ and authorized audio
    // files in assets/music/. Update `startTime` (seconds) to match each lyric.
    songs: [
      {
        id: "song-1",
        title: "Perfect",
        artist: "Ed Sheeran",
        lyric: "We were just kids when we fell in love",
        photo: "assets/photos/song-1.jpg",
        audio: "assets/music/perfect.mp3",
        startTime: 0, // Set exact seconds where requested lyric begins
      },
      {
        id: "song-2",
        title: "A Thousand Years",
        artist: "Christina Perri",
        lyric: "I have died every day waiting for you",
        photo: "assets/photos/song-2.jpg",
        audio: "assets/music/a-thousand-years.mp3",
        startTime: 0, // Set exact seconds where requested lyric begins
      },
      {
        id: "song-3",
        title: "Die With A Smile",
        artist: "Lady Gaga and Bruno Mars",
        lyric: "If the world was ending, I'd wanna be next to you",
        photo: "assets/photos/song-3.jpg",
        audio: "assets/music/die-with-a-smile.mp3",
        startTime: 0, // Set exact seconds where requested lyric begins
      },
    ],
  };

  /* ------------------------------------------------------------------------
     2. STORY DATA (SCENE 03 CHAPTERS & SCENE 07 NANNA'S TRIBUTE)
     ------------------------------------------------------------------------ */
  const SCENE_META = [
    { id: 1, label: "Password" },
    { id: 2, label: "Welcome" },
    { id: 3, label: "Our Journey" },
    { id: 4, label: "Our Album" },
    { id: 5, label: "Our Songs" },
    { id: 6, label: "First Proposal" },
    { id: 7, label: "Nanna's Words" },
    { id: 8, label: "Forever Promise" },
  ];

  const JOURNEY_CHAPTERS = [
    {
      num: "01",
      title: "Where It Began",
      era: "7th Class · School Days",
      paragraphs: [
        "Sometimes I wonder how a simple chapter of school life became one of the most beautiful parts of my entire life.",
        "Who would have thought that a girl I met in 7th class would become someone so special to me?",
        "Back then, we were just two students living our little school lives. We had classes, friends, homework, silly conversations, laughter and so many ordinary days.",
        "We didn’t know what the future had planned for us.",
        "But somewhere between those school days, something beautiful started happening.",
        "I started noticing you in ways I couldn’t explain. Your presence slowly became something special.",
        "I didn’t know what love really meant back then.",
        "But I knew one thing...",
        "There was something about you that made ordinary days feel special.",
      ],
    },
    {
      num: "02",
      title: "A School Memory That Became a Lifetime Feeling",
      era: "Classrooms · Corridors · Smiles",
      paragraphs: [
        "Do you remember those school days?",
        "Those classrooms, those corridors, those familiar faces, those little moments when we happened to meet...",
        "Maybe they seemed like normal moments at that time.",
        "But today, when I look back, I realise how precious they were.",
        "There were moments when just seeing you could make my day better.",
        "Sometimes a small conversation was enough to make me smile for hours.",
        "We didn’t need expensive gifts, beautiful places or extraordinary plans to create memories.",
        "Sometimes, simply being around each other was enough.",
        "Because that was where my story with you began.",
      ],
    },
    {
      num: "03",
      title: "From School Days to 2026",
      era: "Almost 8½ Years Together",
      paragraphs: [
        "Look at us now.",
        "The little school days are behind us. Life has changed so much.",
        "Today, it’s 2026.",
        "I’m in BTech 3rd year, 2nd semester, and when I look back, I realise something that genuinely makes me emotional.",
        "It’s almost 8½ years of this beautiful journey.",
        "Eight and a half years!",
        "We’ve grown from school students into people with bigger dreams, responsibilities and a different understanding of life.",
        "But the memories we’ve collected along the way remain precious.",
        "If I could travel back in time, I wouldn’t mind visiting those school days again, just to experience some of those little moments one more time.",
      ],
    },
    {
      num: "04",
      title: "We Weren't Perfect, But We Never Stopped Learning",
      era: "Understanding · Forgiveness · Growth",
      paragraphs: [
        "I don’t want to tell our story as if everything was always beautiful and perfect.",
        "We had misunderstandings.",
        "We had moments when we didn’t understand each other properly.",
        "Sometimes little things became big arguments.",
        "There were fights, silence, disappointment and moments when things didn’t feel easy.",
        "But those moments also taught us something important.",
        "Loving someone doesn’t mean agreeing on everything.",
        "It means trying to understand each other even when things become difficult.",
        "It means listening instead of assuming.",
        "Explaining instead of giving up.",
        "Accepting mistakes instead of allowing ego to become bigger than the relationship.",
        "We fought, we talked, we fixed things, we learned and we tried again.",
        "We weren’t perfect.",
        "But every little effort to understand each other made our journey more meaningful.",
      ],
    },
    {
      num: "05",
      title: "Our Story Continues",
      era: "Today · Tomorrow · Always",
      paragraphs: [
        "It’s not just about counting years.",
        "It’s about all those conversations that became memories.",
        "It’s about smiles, silly moments, little arguments and beautiful moments of understanding.",
        "Thank you for being a part of this journey.",
        "I hope we continue growing, understanding each other, supporting each other’s dreams and creating memories that our future selves will smile about.",
        "From two school students in 7th class to this beautiful journey of almost 8½ years...",
        "If I had to choose one beautiful story from all the chapters of my life...",
        "I would still choose the one that started with you.",
      ],
      quote: "This isn’t the end of our story. It’s another beautiful chapter. 💜",
    },
  ];

  const NANNA_FLOW = {
    greeting: {
      stepLabel: "Greeting",
      text: "Hii ra Ammulu bangaram, ela unna? Nannu miss avutunnava? 🥺",
      buttons: [
        { label: "Yes 🥺", action: "branch_yes", variant: "primary" },
        { label: "No 🥺", action: "branch_no", variant: "secondary" },
      ],
    },
    branch_yes: {
      stepLabel: "Nanna's Reply",
      text: "Naku telusu ra bangaram, nuvvu nannu miss avutunnav ani.\n\nNenu kuda ninnu chala miss avutunna.\n\nAyina nenu ekkadiki vella ledhu ra, nithone unna. ❤️🥺",
      buttons: [{ label: "Okay ❤️", action: "msg_1", variant: "primary" }],
    },
    branch_no: {
      stepLabel: "Nanna's Reply",
      text: "Enti ra bangaram, kopama?\n\nCheppakunda vellipoya ani. Sorry ra 🥺🥺🥺\n\nAyina nenu ekkadiki vella? Nithone unna ga...!",
      buttons: [{ label: "Okay ❤️", action: "msg_1", variant: "primary" }],
    },
    msg_1: {
      stepLabel: "Message 01 of 05",
      text: "Edho cheppali ani vachinattu unnav...!\n\nNaku anni telusu ra nanna.... ni santosham ea kadha naku kavalsindhi...",
      buttons: [{ label: "Next ❤️", action: "msg_2", variant: "primary" }],
    },
    msg_2: {
      stepLabel: "Message 02 of 05",
      text: "Nuvvu happy ga ne untunava mari Kiran tho?\n\nMisunderstandings vastai kani meru iddaru vatini overcome cheyali ok na?",
      buttons: [{ label: "Okay ❤️", action: "msg_3", variant: "primary" }],
    },
    msg_3: {
      stepLabel: "Message 03 of 05",
      text: "Most important third person mi middle lo rakudadhu.\n\nEven mi godava loki parents koda rakudadhu.\n\nMi problem meru ea solve chesukovali. Meru ea fix chesukovali ok na?",
      buttons: [{ label: "Okay ❤️", action: "msg_4", variant: "primary" }],
    },
    msg_4: {
      stepLabel: "Message 04 of 05",
      text: "Kiran ki nuvvu ante chala istam.\n\nKadhu, pichi!\n\nEntha kastam vachina vadini vadili petti vellaku...\n\nNanna chepindhi vintava...?",
      buttons: [{ label: "Vinta Nanna 🥺", action: "msg_5", variant: "primary" }],
    },
    msg_5: {
      stepLabel: "Message 05 of 05",
      text: "Okay jagrata ra.\n\nNanna neku nenu gurthu vachina prethi sari Kiran tho matladu.\n\nKiran ki cheppu, vadu happy ga feel avuthadu....",
      buttons: [{ label: "Okay Nanna ❤️", action: "to_scene_8", variant: "primary" }],
    },
  };

  /* ------------------------------------------------------------------------
     3. RUNTIME STATE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    captions: "our_love_story_captions_v1",
    reducedMotion: "our_love_story_reduced_motion_v1",
  };
  const state = {
    currentScene: 1,
    isTransitioning: false,
    unlocked: false,
    chapterIndex: 0,
    isTurningPage: false,
    lightboxIndex: 0,
    captions: loadSavedCaptions(),
    selectedSongIndex: null,
    songAudioReady: false,
    songInitializedForIndex: null,
    isAudioPlaying: false,
    proposal1Choice: null,
    nannaHistory: ["greeting"],
    nannaBranch: null,
    nannaTypingTimer: null,
    nannaFullText: "",
    nannaIsTyping: false,
    finalStage: "proposal", // "proposal" | "promise" | "forever"
    manualReducedMotion: localStorage.getItem(STORAGE_KEYS.reducedMotion) === "true",
    foreverHeartMode: false,
  };

  /* ------------------------------------------------------------------------
     4. UTILITIES & DOM HELPERS
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function prefersReducedMotion() {
    return (
      state.manualReducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function loadSavedCaptions() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.captions) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  }

  function saveCaptions() {
    try {
      localStorage.setItem(STORAGE_KEYS.captions, JSON.stringify(state.captions));
    } catch {
      // Ignore storage quota / private mode issues
    }
  }

  function getAlbumCaption(photo) {
    return state.captions[photo.id] || photo.caption;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function createPlaceholderHTML(title, hint, iconType = "photo") {
    const iconSvg =
      iconType === "music"
        ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
        : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;
    return `
      <div class="photo-placeholder">
        <span class="photo-placeholder__ring">${iconSvg}</span>
        <span class="photo-placeholder__title">${escapeHTML(title)}</span>
        <span class="photo-placeholder__hint">${escapeHTML(hint)}</span>
      </div>
    `;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderSmartImage(container, src, alt, fallbackTitle, fallbackHint, iconType = "photo") {
    container.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.decoding = "async";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      container.innerHTML = createPlaceholderHTML(fallbackTitle, fallbackHint, iconType);
    });
    container.appendChild(img);
  }

  /* ------------------------------------------------------------------------
     5. MODERN <dialog> TOP-LAYER EXIT & LIGHT-DISMISS FALLBACKS
     ------------------------------------------------------------------------ */
  let supportsDisplayTransitionCache;
  function canTransitionDisplay() {
    if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransitionCache;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeRomanticDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 800)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function wireDialogEnhancements(dialog) {
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeRomanticDialog(dialog);
    });

    // Fallback for browsers without native closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) closeRomanticDialog(dialog);
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. PARTICLE & HEART CELEBRATION CANVAS
     ------------------------------------------------------------------------ */
  const canvas = $("#particle-canvas");
  const ctx = canvas.getContext("2d");
  const ambientParticles = [];
  const burstHearts = [];
  let pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let animFrameId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientParticles() {
    ambientParticles.length = 0;
    const count = window.innerWidth < 640 ? 28 : 48;
    for (let i = 0; i < count; i++) {
      ambientParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.4 + 0.9,
        vy: -(Math.random() * 0.28 + 0.1),
        vx: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.45 + 0.18,
        hue: Math.random() > 0.72 ? "pink" : Math.random() > 0.18 ? "lavender" : "gold",
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function drawHeartPath(x, y, size, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    const s = size * 0.5;
    ctx.moveTo(0, s * 0.45);
    ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.15, s * 0.45, 0, s * 1.35);
    ctx.bezierCurveTo(s * 1.15, s * 0.45, s, -s * 0.45, 0, s * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnHeartCelebration(originX, originY, count = 28) {
    if (prefersReducedMotion()) return;
    const colors = ["#c4b5fd", "#e9d5ff", "#f5b8e8", "#f9a8d4", "#ddd6fe", "#fde68a"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 4.5 + 1.8;
      burstHearts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 2.5 - 1.2,
        gravity: 0.045,
        size: Math.random() * 11 + 8,
        alpha: 1,
        decay: Math.random() * 0.008 + 0.007,
        rot: (Math.random() - 0.5) * 0.7,
        vrot: (Math.random() - 0.5) * 0.04,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  function spawnRisingForeverHeart() {
    if (prefersReducedMotion()) return;
    const colors = ["#c4b5fd", "#f5b8e8", "#f9a8d4", "#ede9fe"];
    burstHearts.push({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 18,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -(Math.random() * 1.5 + 0.9),
      gravity: 0,
      size: Math.random() * 11 + 7,
      alpha: 0.85,
      decay: 0.0022,
      rot: (Math.random() - 0.5) * 0.4,
      vrot: (Math.random() - 0.5) * 0.012,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  let foreverSpawnTimer = 0;

  function renderParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const reduced = prefersReducedMotion();
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    const isNannaScene = state.currentScene === 7;

    for (const p of ambientParticles) {
      if (!reduced) {
        p.phase += 0.012;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        if (p.y < -12) {
          p.y = window.innerHeight + 12;
          p.x = Math.random() * window.innerWidth;
        }
        if (p.x < -12) p.x = window.innerWidth + 12;
        if (p.x > window.innerWidth + 12) p.x = -12;
      }

      const px = p.x + pointer.x * (p.r * 3);
      const py = p.y + pointer.y * (p.r * 3);
      const alpha = reduced ? p.alpha * 0.65 : p.alpha * (0.72 + Math.sin(p.phase * 1.4) * 0.28);

      let rgb = "196, 181, 253";
      if (isNannaScene && Math.random() > 0.02 && p.hue === "gold") rgb = "253, 230, 138";
      else if (p.hue === "pink") rgb = "245, 184, 232";
      else if (isNannaScene && p.hue === "lavender") rgb = "233, 213, 255";

      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (state.foreverHeartMode && !reduced) {
      foreverSpawnTimer += 1;
      if (foreverSpawnTimer % 22 === 0 && burstHearts.length < 48) {
        spawnRisingForeverHeart();
      }
    }

    for (let i = burstHearts.length - 1; i >= 0; i--) {
      const h = burstHearts[i];
      h.x += h.vx;
      h.y += h.vy;
      h.vy += h.gravity;
      h.rot += h.vrot;
      h.alpha -= h.decay;

      if (h.alpha <= 0 || h.y < -40) {
        burstHearts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, h.alpha);
      ctx.fillStyle = h.color;
      drawHeartPath(h.x, h.y, h.size, h.rot);
      ctx.restore();
    }

    animFrameId = requestAnimationFrame(renderParticles);
  }

  function applyMotionPreference() {
    document.body.classList.toggle("reduced-motion", state.manualReducedMotion);
    const btn = $("#btn-motion-toggle");
    if (btn) {
      const iconOn = $(".icon-motion-on", btn);
      const iconOff = $(".icon-motion-off", btn);
      iconOn.hidden = state.manualReducedMotion;
      iconOff.hidden = !state.manualReducedMotion;
      btn.setAttribute(
        "aria-label",
        state.manualReducedMotion ? "Resume animations" : "Pause animations"
      );
      btn.title = state.manualReducedMotion ? "Resume animations" : "Pause animations";
    }
    const chk = $("#chk-reduce-motion");
    if (chk) chk.checked = state.manualReducedMotion;
  }

  /* ------------------------------------------------------------------------
     7. SUBTLE 3D PARALLAX ON HERO CARDS
     ------------------------------------------------------------------------ */
  function setupParallax() {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (prefersReducedMotion()) return;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        pointer.targetX = nx;
        pointer.targetY = ny;

        const activeScene = $(`.scene[data-scene="${state.currentScene}"]`);
        const cards = activeScene ? $$("[data-parallax-card]", activeScene) : [];
        for (const card of cards) {
          card.style.transform = `perspective(1200px) rotateY(${(nx * 2.4).toFixed(2)}deg) rotateX(${(-ny * 2).toFixed(2)}deg)`;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     8. SCENE NAVIGATION & PROGRESS CHROME
     ------------------------------------------------------------------------ */
  function buildProgressDots() {
    const list = $("#progress-dots");
    list.innerHTML = "";
    SCENE_META.forEach((meta) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "progress-dot";
      btn.dataset.targetScene = String(meta.id);
      btn.setAttribute("aria-label", `Scene 0${meta.id}: ${meta.label}`);
      btn.title = `${meta.id}. ${meta.label}`;
      btn.addEventListener("click", () => {
        if (!state.unlocked && meta.id > 1) return;
        goToScene(meta.id);
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function updateChrome() {
    const s = state.currentScene;
    document.body.dataset.activeScene = String(s);

    const backBtn = $("#btn-global-back");
    const progressNav = $("#scene-progress");
    const progressLabel = $("#progress-label");

    backBtn.hidden = s <= 1;
    progressNav.hidden = s <= 1;

    const meta = SCENE_META[s - 1];
    progressLabel.textContent = `0${s} / 08 · ${meta.label}`;

    $$(".progress-dot").forEach((dot) => {
      const id = Number(dot.dataset.targetScene);
      dot.classList.toggle("is-current", id === s);
      dot.classList.toggle("is-complete", id < s);
      dot.setAttribute("aria-current", id === s ? "step" : "false");
    });

    const miniAudioBtn = $("#btn-mini-audio");
    miniAudioBtn.hidden = state.selectedSongIndex === null;
    miniAudioBtn.classList.toggle("is-playing", state.isAudioPlaying);
    miniAudioBtn.setAttribute(
      "aria-label",
      state.isAudioPlaying ? "Pause music" : "Play music"
    );
  }

  function goToScene(targetScene, { force = false } = {}) {
    if (targetScene < 1 || targetScene > 8) return;
    if (state.isTransitioning) return;
    if (targetScene === state.currentScene && !force) return;

    state.isTransitioning = true;
    const prevEl = $(`.scene[data-scene="${state.currentScene}"]`);
    const nextEl = $(`.scene[data-scene="${targetScene}"]`);

    const transitionMs = prefersReducedMotion() ? 160 : 520;

    if (prevEl) {
      prevEl.classList.add("is-exiting");
      prevEl.classList.remove("is-active");
    }

    setTimeout(() => {
      if (prevEl) {
        prevEl.hidden = true;
        prevEl.classList.remove("is-exiting");
      }

      state.currentScene = targetScene;
      state.foreverHeartMode = targetScene === 8 && state.finalStage === "forever";
      document.body.classList.toggle("is-forever", state.foreverHeartMode);

      if (nextEl) {
        nextEl.hidden = false;
        // Force reflow so entry opacity/transform transitions play cleanly
        void nextEl.offsetWidth;
        nextEl.classList.add("is-active");
      }

      // Reset scene-specific parallax tilt
      $$("[data-parallax-card]").forEach((el) => {
        el.style.transform = "";
      });

      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      updateChrome();

      if (targetScene === 7) {
        renderNannaCurrentMessage();
      }

      setTimeout(() => {
        state.isTransitioning = false;
        const heading = nextEl ? $("h1, h2", nextEl) : null;
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
        }
      }, 280);
    }, transitionMs);
  }

  /* ------------------------------------------------------------------------
     9. SCENE 01: PASSWORD ENTRANCE
     ------------------------------------------------------------------------ */
  function setupPasswordScene() {
    const form = $("#password-form");
    const input = $("#password-input");
    const feedback = $("#password-feedback");
    const stage = $("#teddy-stage");
    const toggleBtn = $("#btn-toggle-password");
    const setupNote = $("#password-setup-note");
    const previewBtn = $("#btn-preview-enter");
    const passwordHint = $("#password-hint");

    const hasConfiguredPassword =
      typeof APP_CONFIG.secretPassword === "string" &&
      APP_CONFIG.secretPassword.trim().length > 0;

    setupNote.hidden = hasConfiguredPassword;
    passwordHint.textContent = hasConfiguredPassword && APP_CONFIG.passwordHint
      ? `Hint: ${APP_CONFIG.passwordHint}`
      : "";

    toggleBtn.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      toggleBtn.setAttribute("aria-pressed", String(!showing));
      toggleBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      $(".icon-eye-open", toggleBtn).hidden = !showing;
      $(".icon-eye-closed", toggleBtn).hidden = showing;
    });

    input.addEventListener("input", () => {
      input.classList.remove("is-error");
      feedback.textContent = "";
      feedback.classList.remove("is-success");
    });

    function unlockAndProceed() {
      state.unlocked = true;
      feedback.textContent = "Welcome in, my everything... 💜";
      feedback.classList.add("is-success");
      const rect = stage.getBoundingClientRect();
      spawnHeartCelebration(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      setTimeout(() => goToScene(2), prefersReducedMotion() ? 220 : 680);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (state.isTransitioning) return;

      const entered = input.value.trim();

      if (!hasConfiguredPassword) {
        feedback.textContent =
          "Password not configured yet — tap 'Preview Our Story' below or set APP_CONFIG.secretPassword in script.js.";
        feedback.classList.remove("is-success");
        return;
      }

      if (!entered) {
        input.classList.add("is-error");
        feedback.textContent = "Type our little secret password first, cutie 🥺";
        triggerTeddyShake(stage);
        input.focus();
        return;
      }

      const expected = APP_CONFIG.secretPassword.trim();
      const matched = APP_CONFIG.passwordCaseSensitive
        ? entered === expected
        : entered.toLowerCase() === expected.toLowerCase();

      if (matched) {
        unlockAndProceed();
      } else {
        input.classList.add("is-error");
        const cuteErrors = [
          "Oops! That’s not our secret word, cutie. Try once more 🥺💜",
          "Hehe, close maybe? Think of us and try again ❤️",
          "Not quite my love — the teddy bears know you’ll get it! 🧸",
        ];
        const msg = cuteErrors[Math.floor(Math.random() * cuteErrors.length)];
        feedback.textContent = msg;
        feedback.classList.remove("is-success");
        triggerTeddyShake(stage);
        input.select();
      }
    });

    if (previewBtn) {
      previewBtn.addEventListener("click", () => {
        if (hasConfiguredPassword) return;
        unlockAndProceed();
      });
    }
  }

  function triggerTeddyShake(stage) {
    if (prefersReducedMotion()) return;
    stage.classList.remove("is-shaking");
    void stage.offsetWidth;
    stage.classList.add("is-shaking");
    setTimeout(() => stage.classList.remove("is-shaking"), 500);
  }

  /* ------------------------------------------------------------------------
     10. SCENE 02: WELCOME SCREEN
     ------------------------------------------------------------------------ */
  function setupWelcomeScene() {
    $("#btn-welcome-come").addEventListener("click", () => {
      goToScene(3);
    });
  }

  /* ------------------------------------------------------------------------
     11. SCENE 03: OUR BEAUTIFUL JOURNEY (3D MEMORY BOOK)
     ------------------------------------------------------------------------ */
  function renderChapterDots() {
    const container = $("#chapter-dots");
    container.innerHTML = "";
    JOURNEY_CHAPTERS.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chapter-dot";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `Chapter ${ch.num}: ${ch.title}`);
      btn.setAttribute("aria-selected", String(idx === state.chapterIndex));
      btn.classList.toggle("is-active", idx === state.chapterIndex);
      btn.addEventListener("click", () => {
        if (idx === state.chapterIndex) return;
        turnToChapter(idx, idx > state.chapterIndex ? "next" : "prev");
      });
      container.appendChild(btn);
    });
  }

  function populateChapterContent(idx) {
    const ch = JOURNEY_CHAPTERS[idx];
    const kickerText = `Chapter ${ch.num} of 0${JOURNEY_CHAPTERS.length}`;
    $("#book-chapter-kicker").textContent = kickerText;
    $("#book-chapter-title").textContent = ch.title;
    $("#book-chapter-era").textContent = ch.era;
    $("#book-chapter-kicker-mobile").textContent = kickerText;
    $("#book-chapter-title-mobile").textContent = ch.title;

    const body = $("#book-chapter-body");
    body.innerHTML = "";
    ch.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.style.setProperty("--line-i", String(i));
      p.textContent = text;
      body.appendChild(p);
    });

    if (ch.quote) {
      const q = document.createElement("p");
      q.className = "chapter-quote";
      q.style.setProperty("--line-i", String(ch.paragraphs.length));
      q.textContent = `“${ch.quote}”`;
      body.appendChild(q);
    }

    $("#book-text-scroll").scrollTop = 0;

    renderChapterDots();

    const prevBtn = $("#btn-prev-chapter");
    const nextBtn = $("#btn-next-chapter");
    const contBtn = $("#btn-journey-continue");
    const isLast = idx === JOURNEY_CHAPTERS.length - 1;

    prevBtn.disabled = idx === 0;
    nextBtn.hidden = isLast;
    contBtn.hidden = !isLast;
  }

  function turnToChapter(targetIdx, direction = "next") {
    if (state.isTurningPage || targetIdx < 0 || targetIdx >= JOURNEY_CHAPTERS.length) return;
    state.isTurningPage = true;
    const book = $("#book-3d");
    const cls = direction === "next" ? "is-turning-next" : "is-turning-prev";
    const reduced = prefersReducedMotion();

    if (!reduced) {
      book.classList.remove("is-turning-next", "is-turning-prev");
      void book.offsetWidth;
      book.classList.add(cls);
    }

    setTimeout(() => {
      state.chapterIndex = targetIdx;
      populateChapterContent(targetIdx);
    }, reduced ? 0 : 210);

    setTimeout(() => {
      book.classList.remove("is-turning-next", "is-turning-prev");
      state.isTurningPage = false;
    }, reduced ? 120 : 700);
  }

  function setupJourneyScene() {
    populateChapterContent(0);

    $("#btn-prev-chapter").addEventListener("click", () => {
      if (state.chapterIndex > 0) turnToChapter(state.chapterIndex - 1, "prev");
    });

    $("#btn-next-chapter").addEventListener("click", () => {
      if (state.chapterIndex < JOURNEY_CHAPTERS.length - 1) {
        turnToChapter(state.chapterIndex + 1, "next");
      }
    });

    $("#btn-journey-continue").addEventListener("click", () => goToScene(4));
  }

  /* ------------------------------------------------------------------------
     12. SCENE 04: OUR ALBUM (CURATED POLAROID GALLERY + LIGHTBOX)
     ------------------------------------------------------------------------ */
  function renderAlbumGallery() {
    const gallery = $("#polaroid-gallery");
    gallery.innerHTML = "";

    APP_CONFIG.albumPhotos.forEach((photo, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `polaroid-card polaroid-card--${photo.aspect}`;
      btn.setAttribute("role", "listitem");
      const caption = getAlbumCaption(photo);
      btn.setAttribute("aria-label", `Open ${photo.label}: ${caption}`);

      const slot = document.createElement("div");
      slot.className = "polaroid-photo-slot";
      const fileName = photo.src.split("/").pop();
      renderSmartImage(
        slot,
        photo.src,
        caption,
        photo.label,
        `Add ${fileName}`,
        "photo"
      );

      const cap = document.createElement("p");
      cap.className = "polaroid-caption";
      cap.textContent = caption;

      btn.appendChild(slot);
      btn.appendChild(cap);

      btn.addEventListener("click", () => openLightbox(idx));
      gallery.appendChild(btn);
    });
  }

  function openLightbox(idx) {
    state.lightboxIndex = idx;
    updateLightboxContent();
    $("#lightbox-edit-row").hidden = true;
    const dialog = $("#lightbox-dialog");
    if (!dialog.open) dialog.showModal();
  }

  function updateLightboxContent() {
    const photo = APP_CONFIG.albumPhotos[state.lightboxIndex];
    const caption = getAlbumCaption(photo);
    const frame = $("#lightbox-photo-frame");
    const fileName = photo.src.split("/").pop();

    renderSmartImage(
      frame,
      photo.src,
      caption,
      photo.label,
      `Add photo at assets/photos/${fileName}`,
      "photo"
    );

    $("#lightbox-caption").textContent = caption;
    $("#lightbox-meta").textContent = `${photo.label} of 0${APP_CONFIG.albumPhotos.length}`;
    $("#lightbox-caption-input").value = caption;
  }

  function setupAlbumScene() {
    renderAlbumGallery();

    const dialog = $("#lightbox-dialog");
    wireDialogEnhancements(dialog);

    $("#btn-lightbox-close").addEventListener("click", () => closeRomanticDialog(dialog));
    $("#btn-lightbox-back").addEventListener("click", () => closeRomanticDialog(dialog));

    $("#btn-lightbox-prev").addEventListener("click", () => {
      state.lightboxIndex =
        (state.lightboxIndex - 1 + APP_CONFIG.albumPhotos.length) %
        APP_CONFIG.albumPhotos.length;
      $("#lightbox-edit-row").hidden = true;
      updateLightboxContent();
    });

    $("#btn-lightbox-next").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % APP_CONFIG.albumPhotos.length;
      $("#lightbox-edit-row").hidden = true;
      updateLightboxContent();
    });

    $("#btn-lightbox-edit").addEventListener("click", () => {
      const row = $("#lightbox-edit-row");
      row.hidden = !row.hidden;
      if (!row.hidden) {
        const input = $("#lightbox-caption-input");
        input.focus();
        input.select();
      }
    });

    $("#btn-lightbox-save-caption").addEventListener("click", () => {
      const photo = APP_CONFIG.albumPhotos[state.lightboxIndex];
      const val = $("#lightbox-caption-input").value.trim();
      if (val) {
        state.captions[photo.id] = val;
        saveCaptions();
        renderAlbumGallery();
        updateLightboxContent();
      }
      $("#lightbox-edit-row").hidden = true;
    });

    $("#lightbox-caption-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        $("#btn-lightbox-save-caption").click();
      }
    });

    $("#btn-album-continue").addEventListener("click", () => goToScene(5));
  }

  /* ------------------------------------------------------------------------
     13. SCENE 05: OUR SONGS (3D MUSIC CARDS & HTML5 AUDIO PLAYER)
     ------------------------------------------------------------------------ */
  const audioEl = $("#story-audio");

  function getAudioSource(song) {
    return song.audio;
  }

  function getAudioErrorMessage(song) {
    const fileName = song.audio.split("/").pop();
    return `Could not play ${fileName}. Confirm it is a supported MP3 audio file in assets/music/.`;
  }

  function renderSongCards() {
    const grid = $("#songs-grid");
    grid.innerHTML = "";

    APP_CONFIG.songs.forEach((song, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "song-card";
      card.setAttribute("role", "listitem");
      const isSelected = state.selectedSongIndex === idx;
      const isPlaying = isSelected && state.isAudioPlaying;
      card.classList.toggle("is-selected", isSelected);
      card.classList.toggle("is-playing", isPlaying);

      const media = document.createElement("div");
      media.className = "song-card__media";
      const fileName = song.photo.split("/").pop();
      renderSmartImage(
        media,
        song.photo,
        `${song.title} couple photograph`,
        `Couple Photo 0${idx + 1}`,
        `Add ${fileName}`,
        "music"
      );

      const badge = document.createElement("span");
      badge.className = "song-card__badge";
      badge.setAttribute("aria-hidden", "true");
      badge.innerHTML = isPlaying
        ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`
        : `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
      media.appendChild(badge);

      const indexP = document.createElement("p");
      indexP.className = "song-card__index";
      indexP.textContent = `Song 0${idx + 1}`;

      const title = document.createElement("h2");
      title.className = "song-card__title";
      title.textContent = song.title;

      const artist = document.createElement("p");
      artist.className = "song-card__artist";
      artist.textContent = song.artist;

      const lyric = document.createElement("p");
      lyric.className = "song-card__lyric";
      lyric.textContent = `“${song.lyric}”`;

      card.append(media, indexP, title, artist, lyric);
      card.addEventListener("click", () => selectSong(idx, true));
      grid.appendChild(card);
    });
  }

  function updatePlayerUI() {
    const panel = $("#music-player-panel");
    const hasSong = state.selectedSongIndex !== null;
    panel.hidden = !hasSong;
    if (!hasSong) return;

    const song = APP_CONFIG.songs[state.selectedSongIndex];
    $("#player-lyric-cue").textContent = `“${song.lyric}”`;
    $("#player-title").textContent = song.title;
    $("#player-artist").textContent = song.artist;

    const frame = $("#player-photo-frame");
    renderSmartImage(
      frame,
      song.photo,
      song.title,
      song.title,
      "",
      "music"
    );

    const toggleBtn = $("#btn-song-toggle");
    $(".icon-play", toggleBtn).hidden = state.isAudioPlaying;
    $(".icon-pause", toggleBtn).hidden = !state.isAudioPlaying;
    toggleBtn.setAttribute("aria-label", state.isAudioPlaying ? "Pause song" : "Play song");

    updateChrome();
    renderSongCards();
  }

  async function selectSong(idx, autoPlay = true) {
    const switching = state.selectedSongIndex !== idx;
    state.selectedSongIndex = idx;
    const song = APP_CONFIG.songs[idx];
    const statusEl = $("#player-status");

    if (switching) {
      audioEl.pause();
      state.isAudioPlaying = false;
      state.songAudioReady = false;
      state.songInitializedForIndex = null;
      audioEl.src = getAudioSource(song);
      audioEl.load();
      statusEl.textContent = "Loading authorized audio...";
      $("#player-seek").value = 0;
      $("#player-current-time").textContent = "0:00";
      $("#player-duration").textContent = "0:00";
    }

    updatePlayerUI();

    if (autoPlay) {
      await attemptPlayCurrentSong(switching);
    }
  }

  async function attemptPlayCurrentSong(seekToStart = false) {
    if (state.selectedSongIndex === null) return;
    const song = APP_CONFIG.songs[state.selectedSongIndex];
    const statusEl = $("#player-status");

    try {
      if (seekToStart && song.startTime > 0 && state.songInitializedForIndex !== state.selectedSongIndex) {
        const applySeek = () => {
          if (Number.isFinite(audioEl.duration) && song.startTime < audioEl.duration) {
            audioEl.currentTime = song.startTime;
          }
          state.songInitializedForIndex = state.selectedSongIndex;
        };
        if (audioEl.readyState >= 1) applySeek();
        else audioEl.addEventListener("loadedmetadata", applySeek, { once: true });
      }
      await audioEl.play();
      state.isAudioPlaying = true;
      state.songAudioReady = true;
      statusEl.textContent = "";
    } catch {
      state.isAudioPlaying = false;
      statusEl.textContent = getAudioErrorMessage(song);
    }
    updatePlayerUI();
  }

  function setupSongsScene() {
    audioEl.volume = Number($("#player-volume").value);
    renderSongCards();

    $("#btn-song-toggle").addEventListener("click", async () => {
      if (state.selectedSongIndex === null) return;
      if (state.isAudioPlaying) {
        audioEl.pause();
        state.isAudioPlaying = false;
        updatePlayerUI();
      } else {
        await attemptPlayCurrentSong(state.songInitializedForIndex !== state.selectedSongIndex);
      }
    });

    $("#btn-song-prev").addEventListener("click", () => {
      const next =
        state.selectedSongIndex === null
          ? 0
          : (state.selectedSongIndex - 1 + APP_CONFIG.songs.length) % APP_CONFIG.songs.length;
      selectSong(next, true);
    });

    $("#btn-song-next").addEventListener("click", () => {
      const next =
        state.selectedSongIndex === null
          ? 0
          : (state.selectedSongIndex + 1) % APP_CONFIG.songs.length;
      selectSong(next, true);
    });

    $("#btn-mini-audio").addEventListener("click", async () => {
      if (state.selectedSongIndex === null) return;
      if (state.isAudioPlaying) {
        audioEl.pause();
        state.isAudioPlaying = false;
      } else {
        await attemptPlayCurrentSong(false);
      }
      updatePlayerUI();
    });

    const seekInput = $("#player-seek");
    let isSeeking = false;
    seekInput.addEventListener("input", () => {
      isSeeking = true;
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        const t = (Number(seekInput.value) / 100) * audioEl.duration;
        $("#player-current-time").textContent = formatTime(t);
      }
    });
    seekInput.addEventListener("change", () => {
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        audioEl.currentTime = (Number(seekInput.value) / 100) * audioEl.duration;
      }
      isSeeking = false;
    });

    const volInput = $("#player-volume");
    const muteBtn = $("#btn-song-mute");
    volInput.addEventListener("input", () => {
      audioEl.volume = Number(volInput.value);
      audioEl.muted = audioEl.volume === 0;
      $(".icon-vol-on", muteBtn).hidden = audioEl.muted;
      $(".icon-vol-off", muteBtn).hidden = !audioEl.muted;
    });
    muteBtn.addEventListener("click", () => {
      audioEl.muted = !audioEl.muted;
      $(".icon-vol-on", muteBtn).hidden = audioEl.muted;
      $(".icon-vol-off", muteBtn).hidden = !audioEl.muted;
    });

    audioEl.addEventListener("loadedmetadata", () => {
      $("#player-duration").textContent = formatTime(audioEl.duration);
      state.songAudioReady = true;
    });

    audioEl.addEventListener("timeupdate", () => {
      if (!isSeeking && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        seekInput.value = String((audioEl.currentTime / audioEl.duration) * 100);
        $("#player-current-time").textContent = formatTime(audioEl.currentTime);
      }
    });

    audioEl.addEventListener("ended", () => {
      const next = (state.selectedSongIndex + 1) % APP_CONFIG.songs.length;
      selectSong(next, true);
    });

    audioEl.addEventListener("error", () => {
      if (state.selectedSongIndex === null) return;
      const song = APP_CONFIG.songs[state.selectedSongIndex];
      state.isAudioPlaying = false;
      state.songAudioReady = false;
      $("#player-status").textContent = getAudioErrorMessage(song);
      updatePlayerUI();
    });

    $("#btn-songs-continue").addEventListener("click", () => goToScene(6));
  }

  /* ------------------------------------------------------------------------
     14. SCENE 06: FIRST PROPOSAL
     ------------------------------------------------------------------------ */
  function triggerRingBurst(sparkleId) {
    const el = $(`#${sparkleId}`);
    if (!el || prefersReducedMotion()) return;
    el.classList.remove("is-bursting");
    void el.offsetWidth;
    el.classList.add("is-bursting");
    setTimeout(() => el.classList.remove("is-bursting"), 1100);
  }

  function setupFirstProposalScene() {
    const yesBtn = $("#btn-proposal1-yes");
    const noBtn = $("#btn-proposal1-no");
    const resp = $("#proposal1-response");
    const contWrap = $("#proposal1-continue-wrap");

    yesBtn.addEventListener("click", () => {
      state.proposal1Choice = "yes";
      resp.hidden = false;
      resp.classList.remove("is-playful");
      resp.textContent = "You just made my world even more beautiful! 🥺💜";
      contWrap.hidden = false;

      triggerRingBurst("proposal1-sparkle");
      const rect = yesBtn.getBoundingClientRect();
      spawnHeartCelebration(rect.left + rect.width / 2, rect.top, 36);
      const stageRect = $("#proposal1-stage").getBoundingClientRect();
      spawnHeartCelebration(
        stageRect.left + stageRect.width * 0.5,
        stageRect.top + stageRect.height * 0.47,
        24
      );
    });

    noBtn.addEventListener("click", () => {
      state.proposal1Choice = "no";
      resp.hidden = false;
      resp.classList.add("is-playful");
      resp.textContent = "Are you sure? Think once more, my love! 🥺";
      // Keep both choices available without forcing the answer, and allow continuing gracefully
      contWrap.hidden = false;
    });

    $("#btn-proposal1-continue").addEventListener("click", () => goToScene(7));
  }

  /* ------------------------------------------------------------------------
     15. SCENE 07: NANNA'S CONVERSATION (SEQUENTIAL ROMAN TELUGU TRIBUTE)
     ------------------------------------------------------------------------ */
  function stopNannaTyping() {
    if (state.nannaTypingTimer) {
      clearTimeout(state.nannaTypingTimer);
      state.nannaTypingTimer = null;
    }
    state.nannaIsTyping = false;
    $("#nanna-caret").classList.remove("is-typing");
  }

  function finishNannaTypingImmediately() {
    if (!state.nannaIsTyping) return;
    stopNannaTyping();
    $("#nanna-dialogue-text").textContent = state.nannaFullText;
    $("#nanna-buttons").classList.remove("is-waiting");
  }

  function renderNannaCurrentMessage() {
    stopNannaTyping();
    const key = state.nannaHistory[state.nannaHistory.length - 1];
    const node = NANNA_FLOW[key];
    if (!node) return;

    $("#nanna-step-label").textContent = node.stepLabel;
    $("#btn-nanna-prev-msg").hidden = state.nannaHistory.length <= 1;

    const textEl = $("#nanna-dialogue-text");
    const caretEl = $("#nanna-caret");
    const buttonsWrap = $("#nanna-buttons");

    buttonsWrap.innerHTML = "";
    node.buttons.forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn btn--${b.variant} ${b.variant === "primary" ? "btn--glow" : ""}`;
      btn.textContent = b.label;
      btn.addEventListener("click", () => handleNannaChoice(b.action));
      buttonsWrap.appendChild(btn);
    });

    state.nannaFullText = node.text;

    if (prefersReducedMotion()) {
      textEl.textContent = node.text;
      buttonsWrap.classList.remove("is-waiting");
      return;
    }

    textEl.textContent = "";
    caretEl.classList.add("is-typing");
    buttonsWrap.classList.add("is-waiting");
    state.nannaIsTyping = true;

    const chars = Array.from(node.text); // handles emojis cleanly as full code points
    let i = 0;

    function typeNext() {
      if (!state.nannaIsTyping) return;
      if (i < chars.length) {
        textEl.textContent += chars[i];
        const ch = chars[i];
        i += 1;
        let delay = 26;
        if (ch === "\n") delay = 190;
        else if (".!?".includes(ch)) delay = 130;
        else if (ch === ",") delay = 75;
        state.nannaTypingTimer = setTimeout(typeNext, delay);
      } else {
        stopNannaTyping();
        buttonsWrap.classList.remove("is-waiting");
      }
    }

    state.nannaTypingTimer = setTimeout(typeNext, 160);
  }

  function handleNannaChoice(action) {
    if (state.isTransitioning) return;
    if (action === "to_scene_8") {
      goToScene(8);
      return;
    }
    if (action === "branch_yes") state.nannaBranch = "yes";
    if (action === "branch_no") state.nannaBranch = "no";

    if (NANNA_FLOW[action]) {
      state.nannaHistory.push(action);
      renderNannaCurrentMessage();
    }
  }

  function setupNannaScene() {
    $("#nanna-message-box").addEventListener("click", finishNannaTypingImmediately);
    $("#btn-nanna-prev-msg").addEventListener("click", () => {
      if (state.nannaHistory.length <= 1) return;
      stopNannaTyping();
      state.nannaHistory.pop();
      renderNannaCurrentMessage();
    });
  }

  /* ------------------------------------------------------------------------
     16. SCENE 08: FINAL PROPOSAL, PROMISE & FOREVER
     ------------------------------------------------------------------------ */
  function setFinalStage(stage) {
    state.finalStage = stage;
    const isTogether = stage === "promise" || stage === "forever";
    const isForever = stage === "forever";

    $("#final-stage-proposal").hidden = stage !== "proposal";
    $("#final-stage-promise").hidden = stage !== "promise";
    $("#final-stage-forever").hidden = stage !== "forever";

    $("#final-img-proposal").classList.toggle("is-visible", !isTogether);
    $("#final-img-together").classList.toggle("is-visible", isTogether);
    $("#final-sparkle").classList.toggle("is-together", isTogether);

    state.foreverHeartMode = isForever;
    document.body.classList.toggle("is-forever", isForever);
  }

  function setupFinalProposalScene() {
    $("#btn-final-yes").addEventListener("click", () => {
      if (state.isTransitioning) return;
      triggerRingBurst("final-sparkle");
      const stageRect = $("#final-visual-stage").getBoundingClientRect();
      spawnHeartCelebration(
        stageRect.left + stageRect.width * 0.5,
        stageRect.top + stageRect.height * 0.45,
        48
      );
      setTimeout(() => {
        setFinalStage("promise");
        $("#final-stage-promise").scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }, prefersReducedMotion() ? 180 : 620);
    });

    $("#btn-forever-always").addEventListener("click", async () => {
      if (state.isTransitioning) return;
      setFinalStage("forever");

      const rect = $("#final-visual-stage").getBoundingClientRect();
      spawnHeartCelebration(rect.left + rect.width / 2, rect.top + rect.height / 2, 54);
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });

      // Softly play authorized music if user already selected a song with a valid source
      if (state.selectedSongIndex !== null && state.songAudioReady && !state.isAudioPlaying) {
        audioEl.volume = Math.min(audioEl.volume, 0.55);
        await attemptPlayCurrentSong(false);
      }
    });

    $("#btn-replay-story").addEventListener("click", () => {
      state.chapterIndex = 0;
      populateChapterContent(0);
      setFinalStage("proposal");
      goToScene(2);
    });
  }

  /* ------------------------------------------------------------------------
     17. CUSTOMIZE DIALOG (LIVE PHOTO/AUDIO PREVIEW, CAPTIONS, MOTION)
     ------------------------------------------------------------------------ */
  function renderCustomizeLists() {
    const albumList = $("#customize-album-list");
    albumList.innerHTML = "";
    APP_CONFIG.albumPhotos.forEach((photo) => {
      const row = document.createElement("div");
      row.className = "customize-row";

      const info = document.createElement("div");
      info.className = "customize-row__info";
      const label = document.createElement("span");
      label.className = "customize-row__label";
      label.textContent = `${photo.label} (${photo.src.split("/").pop()})`;
      const input = document.createElement("input");
      input.type = "text";
      input.className = "customize-row__input";
      input.value = getAlbumCaption(photo);
      input.maxLength = 90;
      input.setAttribute("aria-label", `Caption for ${photo.label}`);
      input.addEventListener("input", () => {
        state.captions[photo.id] = input.value;
        saveCaptions();
        renderAlbumGallery();
      });
      info.append(label, input);

      row.append(info);
      albumList.appendChild(row);
    });

    const songList = $("#customize-song-list");
    songList.innerHTML = "";
    APP_CONFIG.songs.forEach((song) => {
      const row = document.createElement("div");
      row.className = "customize-row";

      const info = document.createElement("div");
      info.className = "customize-row__info";
      const label = document.createElement("span");
      label.className = "customize-row__label";
      label.textContent = song.title;
      const sub = document.createElement("span");
      sub.style.fontSize = "0.75rem";
      sub.style.color = "rgba(221,214,254,0.7)";
      sub.textContent = `${song.photo.split("/").pop()} · ${song.audio.split("/").pop()}`;
      info.append(label, sub);

      row.append(info);
      songList.appendChild(row);
    });

    const jumpGrid = $("#customize-jump-grid");
    jumpGrid.innerHTML = "";
    SCENE_META.forEach((meta) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--ghost btn--sm";
      btn.textContent = `0${meta.id}. ${meta.label}`;
      btn.addEventListener("click", () => {
        if (!state.unlocked && meta.id > 1 && APP_CONFIG.secretPassword.trim()) {
          return;
        }
        state.unlocked = true;
        closeRomanticDialog($("#customize-dialog"));
        goToScene(meta.id);
      });
      jumpGrid.appendChild(btn);
    });
  }

  function setupCustomizeDialog() {
    const dialog = $("#customize-dialog");
    wireDialogEnhancements(dialog);

    $("#btn-open-customize").addEventListener("click", () => {
      renderCustomizeLists();
      dialog.showModal();
    });
    $("#btn-customize-close").addEventListener("click", () => closeRomanticDialog(dialog));
    $("#btn-customize-done").addEventListener("click", () => closeRomanticDialog(dialog));

    $("#chk-reduce-motion").addEventListener("change", (e) => {
      state.manualReducedMotion = e.target.checked;
      localStorage.setItem(STORAGE_KEYS.reducedMotion, String(state.manualReducedMotion));
      applyMotionPreference();
    });

    $("#btn-reset-captions").addEventListener("click", () => {
      state.captions = {};
      saveCaptions();
      renderAlbumGallery();
      renderCustomizeLists();
    });
  }

  /* ------------------------------------------------------------------------
     18. INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    resizeCanvas();
    initAmbientParticles();
    renderParticles();
    window.addEventListener("resize", () => {
      resizeCanvas();
      initAmbientParticles();
    });

    applyMotionPreference();
    $("#btn-motion-toggle").addEventListener("click", () => {
      state.manualReducedMotion = !state.manualReducedMotion;
      localStorage.setItem(STORAGE_KEYS.reducedMotion, String(state.manualReducedMotion));
      applyMotionPreference();
    });

    buildProgressDots();
    $("#btn-global-back").addEventListener("click", () => {
      if (state.currentScene > 1) goToScene(state.currentScene - 1);
    });

    setupParallax();
    setupPasswordScene();
    setupWelcomeScene();
    setupJourneyScene();
    setupAlbumScene();
    setupSongsScene();
    setupFirstProposalScene();
    setupNannaScene();
    setupFinalProposalScene();
    setupCustomizeDialog();

    updateChrome();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
