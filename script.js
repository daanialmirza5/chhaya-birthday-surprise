(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ================= DATA ================= */
  const PHOTO_COUNT = 15;
  const captions = ["birthday girl 🎂", "pocket rocket 🚀", "my Pokémon ✨", "that smile 💗", "gediyan 🛵",
    "carrom champ 🏆", "chopla vibes 🍲", "core memory 📸", "the best 🌸", "always shining ⭐",
    "crazy one 😂", "sunshine ☀️", "bestie 💞", "forever fav 🎀", "stay like this 🫶"];

  const memories = [
    { icon: "🪢", date: "Lakshya · where it began", title: "Tug of War & our first meeting", text: "Lakshya mein Tug of War ke time pe mile the. Haar gaye the, lekin maine wahan se kuch zyada hi achha jeet liya — ek aisi friendship." },
    { icon: "🍿", date: "After Lakshya", title: "Our first Snacking — 2nd place!", text: "Tu apna veg lekar baithi thi 😂 Trophy nahi mili, lekin usse kahin zyada achhi cheez mil gayi thi." },
    { icon: "🛣️", date: "Our first gedii", title: "First Parsikal trip with Sakshi", text: "Tu, main aur Sakshi. Woh long trip — BHAI KYA DIN THA WOH! 😂" },
    { icon: "🌧️", date: "Same trip", title: "Drenched in the rain, exploring the highway", text: "Baarish mein bheegna aur poore highway pe ghoomna. Sabki first gedii, aur ek bahut achhi memory." },
    { icon: "🎱", date: "Becoming routine", title: "Pool games, garden hangouts & Carrom", text: "Kabhi pool, kabhi garden mein baithna, kabhi carrom, kabhi shopping, kabhi bina reason ke ghoomna." },
    { icon: "🥟", date: "Our fixed point", title: "Chopla Pani Puri", text: "Kitne bhi din ho jaayein, wahan jaana toh banta hi hai. Ab wapas chalte hain kabhi!" },
    { icon: "🚁", date: "Night gediyan", title: "Late-night 'drone' excuses & dosa outings", text: "Drone ke naam pe ghar se nikalna… drone toh kabhi udaya nahi, par raat mein ghoomna aur Dosa khaana zaroor hua 😂" },
    { icon: "🌳", date: "One drone night", title: "Meeting Ayaan and Kapil at the garden", text: "Raat mein Drone udaane gaye the aur garden mein Ayaan aur Kapil mil gaye!" },
    { icon: "🚧", date: "The very next day", title: "The closed garden incident", text: "Garden band ho gaya tha aur humein jump maarke bahar nikalna pada. WHAT A CRAZY MEMORY! 😂" },
    { icon: "🍉", date: "A special first", title: "First visit to Chhaya's house", text: "Tune watermelon kaat ke diya aur teri mummy ki crazy-crazy baatein — maza hi aa gaya tha!" },
    { icon: "🧢", date: "Blogging day", title: "The cap & Assalamualaikum incident", text: "\"Haan Walaikum Assalam, ab cap pehen le.\" 😂😂 BHAI KYA CRAZY THA WOH DIN!" },
    { icon: "🙈", date: "A legendary day", title: "Hide and Seek day", text: "Tu kya gazab chhupi thi uss din! 😂" },
    { icon: "📈", date: "That Saturday", title: "When the friendship graph went UP", text: "Uss Saturday ke baad graph kabhi neeche aaya hi nahi. Ekdam UP, UP, UP aur bas UP!", special: true },
    { icon: "🍽️", date: "After that Saturday", title: "Hotel visits & Kapil Suti's fights", text: "Saath mein hotel jaana, baithkar khaana aur Kapil Suti ka jhagda dekhna." },
    { icon: "🥞", date: "Foodway", title: "The ₹150 Benne Dosa", text: "Corner mein baithkar tu apna veg kha rahi thi 😂 Aur woh 150 rupaye ka dosa — hisaab aaj bhi chal raha hai!" },
    { icon: "💌", date: "30 June · 1 July", title: "The confession & the Parsikal trip", text: "30 June ko confess kiya, aur next day 1st July ko Parsikal — baarish, chai, pakode, bhajiya. Kya hi din tha!", known: true, special: true },
    { icon: "☕", date: "3 July", title: "Again — with Sana and Shravni", text: "Wahi chai-vai, bhajiya-vajiya aur apni masti.", known: true },
    { icon: "🧇", date: "Around 22–23 July", title: "Waffle outings", text: "Pehle sabke saath, aur phir next day sirf hum chaar log. Kitna mazedaar tha!", known: true },
    { icon: "🍔", date: "A new favourite", title: "Our favourite Vada Pav aunty", text: "Tere ghar ke corner wali aunty — woh bhi humari favourite ban gayi! 😂" },
    { icon: "🏆", date: "HackCelestial", title: "Hackathon — and winning together!", text: "Wahan samajh aaya ki tere andar kitni badi strength hai. Tere paas teri bolne ki ability hai!", special: true },
  ];

  const jokes = [
    { e: "⚡", t: "Pokémon & Pocket Rocket", b: "Chhoti si, full energy, aur ekdum unstoppable. My Pokémon, my little pocket rocket! 🚀" },
    { e: "🚁", t: "Drone banane ke naam pe bahar jaana", b: "Drone toh kabhi udaya hi nahi… baaki sab kuch zaroor kiya 😂" },
    { e: "🥞", t: "The ₹150 Benne Dosa", b: "150 rupaye ka dosa! Hisaab aaj bhi dimaag mein chal raha hai. Aakhir Dosa hi toh tha 😂" },
    { e: "🥟", t: "Chopla Pani Puri is fixed", b: "Fixed point hai bhai. Wahan jaana toh banta hi hai!" },
    { e: "🤷‍♀️", t: "\"Main kya ukhaad loongi?\"", b: "ARE BROOOOO! Tere paas teri bolne ki ability hai! Saamne wale ko chup kara sakti hai 😂" },
    { e: "🧢", t: "The cap & Walaikum Assalam", b: "\"Haan Walaikum Assalam, ab cap pehen le.\" 😂😂" },
    { e: "🧗‍♀️", t: "Jumping out of the closed garden", b: "Garden band, aur hum log jump maarke bahar. Legends only. 😂" },
    { e: "🎯", t: "Carrom Champion Chhaya", b: "Starting mein bas khelte the, ab madam champion hain. Next Lakshya trophy pakki! 🏆" },
  ];

  /* ================= FLOATING HEARTS ================= */
  const floaties = $("#floaties");
  const floatEmojis = ["💗", "💕", "✨", "💖", "🤍", "💜", "🌸", "✨"];
  function spawnFloaty() {
    const el = document.createElement("span");
    el.className = "floaty";
    el.textContent = floatEmojis[Math.floor(Math.random() * floatEmojis.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = 12 + Math.random() * 16 + "px";
    el.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    el.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
    el.style.animationDuration = 8 + Math.random() * 8 + "s";
    floaties.appendChild(el);
    setTimeout(() => el.remove(), 17000);
  }
  for (let i = 0; i < 6; i++) setTimeout(spawnFloaty, i * 500);
  setInterval(spawnFloaty, 1100);

  /* ================= MUSIC (generated music-box, no copyrighted audio) ================= */
  // "Happy Birthday to You" melody (public domain), played as a soft music box via Web Audio.
  const musicBtn = $("#musicBtn");
  let ctx = null, master = null, playing = false, loopTimer = null;
  const N = { G4: 392, A4: 440, C5: 523.25, B4: 493.88, D5: 587.33, G5: 783.99, E5: 659.25, F5: 698.46 };
  const tune = [
    ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
    ["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
    ["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
    ["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
  ];
  const beat = 0.52;
  function pluck(freq, t, dur) {
    [1, 2].forEach((mult, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = i ? "sine" : "triangle";
      o.frequency.value = freq * mult;
      const peak = i ? 0.05 : 0.22;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur * 1.6, 0.9));
      o.connect(g).connect(master);
      o.start(t); o.stop(t + Math.max(dur * 1.6, 0.9) + 0.05);
    });
  }
  function playTune() {
    if (!playing) return;
    let t = ctx.currentTime + 0.1;
    tune.forEach(([n, d]) => { pluck(N[n], t, d * beat); t += d * beat; });
    const total = tune.reduce((s, [, d]) => s + d, 0) * beat;
    loopTimer = setTimeout(playTune, (total + 1.6) * 1000);
  }
  function startMusic() {
    if (playing) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.55;
        const delay = ctx.createDelay(); delay.delayTime.value = 0.28;
        const fb = ctx.createGain(); fb.gain.value = 0.25;
        master.connect(ctx.destination);
        master.connect(delay); delay.connect(fb).connect(delay); delay.connect(ctx.destination);
      }
      ctx.resume();
      playing = true; playTune();
      musicBtn.classList.add("playing");
      $(".music-label", musicBtn).textContent = "Pause";
    } catch (e) { /* audio not supported */ }
  }
  function stopMusic() {
    playing = false; clearTimeout(loopTimer);
    if (ctx) ctx.suspend();
    musicBtn.classList.remove("playing");
    $(".music-label", musicBtn).textContent = "Play";
  }
  musicBtn.addEventListener("click", () => {
    if (playing) stopMusic();
    else { if (ctx) ctx.resume(); startMusic(); }
  });

  /* ================= BUILD CONTENT ================= */
  const grid = $("#polaroidGrid");
  for (let i = 1; i <= PHOTO_COUNT; i++) {
    const fig = document.createElement("figure");
    fig.className = "polaroid reveal";
    fig.style.setProperty("--r", ((i % 2 ? -1 : 1) * (1 + (i * 7) % 4)) + "deg");
    fig.innerHTML = `<img src="assets/photos/${i}.jpeg" alt="Chhaya, photo ${i}" loading="lazy" /><figcaption>${captions[i - 1]}</figcaption>`;
    fig.addEventListener("click", () => openLightbox(i));
    grid.appendChild(fig);
  }

  const tl = $("#timeline");
  memories.forEach((m) => {
    const li = document.createElement("li");
    li.className = "tl-item reveal" + (m.special ? " special" : "");
    li.innerHTML = `<span class="tl-dot">${m.icon}</span>
      <div class="tl-card"><span class="tl-date${m.known ? " known" : ""}">${m.date}</span>
      <h3>${m.title}</h3><p>${m.text}</p></div>`;
    tl.appendChild(li);
  });

  const jg = $("#jokesGrid");
  jokes.forEach((j) => {
    const b = document.createElement("button");
    b.className = "joke reveal";
    b.setAttribute("aria-label", j.t);
    b.innerHTML = `<div class="joke-inner">
      <div class="joke-face joke-front"><span class="emoji">${j.e}</span><span class="jt">${j.t}</span><span class="tap">tap me</span></div>
      <div class="joke-face joke-back"><span class="jb-emoji">😂</span><span>${j.b}</span></div></div>`;
    b.addEventListener("click", (ev) => {
      b.classList.toggle("flipped");
      if (b.classList.contains("flipped")) burstAt(ev.clientX, ev.clientY, 18);
    });
    jg.appendChild(b);
  });

  // mark letter paragraphs for staggered unfold
  $$(".letter-content p").forEach((p) => p.classList.add("lp"));

  /* ================= REVEAL ON SCROLL ================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  const observeAll = () => $$(".reveal:not(.in)").forEach((el) => io.observe(el));

  const lpIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("show"); lpIO.unobserve(en.target); }
    });
  }, { threshold: 0.05 });

  let finaleFired = false;
  const finaleIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting && !finaleFired) { finaleFired = true; confettiRain(4500); }
      if (!en.isIntersecting) finaleFired = false;
    });
  }, { threshold: 0.45 });

  /* ================= TYPING ================= */
  function typeText(el, speed = 45) {
    const text = el.dataset.text;
    el.textContent = ""; el.classList.remove("done");
    let i = 0;
    const step = () => {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) setTimeout(step, speed);
      else el.classList.add("done");
    };
    setTimeout(step, 600);
  }

  /* ================= OPEN SURPRISE ================= */
  const landing = $("#landing"), exp = $("#experience");
  $("#openBtn").addEventListener("click", (ev) => {
    burstAt(ev.clientX, ev.clientY, 60);
    startMusic();
    musicBtn.classList.remove("hidden");
    landing.classList.add("leaving");
    setTimeout(() => {
      landing.classList.add("hidden");
      exp.classList.remove("hidden");
      document.body.classList.remove("locked");
      window.scrollTo({ top: 0 });
      observeAll();
      finaleIO.observe($("#finale"));
      typeText($("#typedQuote"));
    }, 850);
  });

  /* ================= LETTER ================= */
  const envelope = $("#envelope"), paper = $("#letterPaper");
  envelope.addEventListener("click", (ev) => {
    envelope.classList.add("open");
    burstAt(ev.clientX, ev.clientY, 30);
    setTimeout(() => {
      $("#envelopeWrap").classList.add("gone");
      paper.classList.add("unfolded");
      $$(".letter-content p", paper).forEach((p) => lpIO.observe(p));
    }, 750);
  });
  $("#readMoreBtn").addEventListener("click", () => {
    paper.classList.remove("collapsed");
    $$(".letter-content p", paper).forEach((p) => lpIO.observe(p));
  });

  /* ================= LIGHTBOX ================= */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let cur = 1;
  function openLightbox(i) { cur = i; lbImg.src = `assets/photos/${i}.jpeg`; lb.classList.remove("hidden"); }
  function closeLightbox() { lb.classList.add("hidden"); }
  function nav(d) { cur = ((cur - 1 + d + PHOTO_COUNT) % PHOTO_COUNT) + 1; lbImg.src = `assets/photos/${cur}.jpeg`; }
  $(".lb-close").addEventListener("click", closeLightbox);
  $(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); nav(-1); });
  $(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); nav(1); });
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") nav(-1);
    if (e.key === "ArrowRight") nav(1);
  });
  let tx = 0;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) nav(dx < 0 ? 1 : -1);
  });

  /* ================= CONFETTI ================= */
  const cv = $("#confetti"), c2 = cv.getContext("2d");
  let parts = [], raf = null;
  const colors = ["#f7c6d9", "#e88aab", "#d9c8f2", "#9b7fd1", "#ffd9c2", "#ffffff", "#ffb48a"];
  function resize() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; c2.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
  resize(); addEventListener("resize", resize);
  function addPart(x, y, vx, vy) {
    parts.push({ x, y, vx, vy, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3,
      c: colors[Math.floor(Math.random() * colors.length)], heart: Math.random() < .25, life: 0 });
  }
  function burstAt(x, y, n) {
    if (x == null || (x === 0 && y === 0)) { x = innerWidth / 2; y = innerHeight / 2; }
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 6;
      addPart(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 3);
    }
    loop();
  }
  function confettiRain(ms) {
    const end = performance.now() + ms;
    (function drop() {
      for (let i = 0; i < 5; i++) addPart(Math.random() * innerWidth, -10, (Math.random() - .5) * 2, 2 + Math.random() * 3);
      loop();
      if (performance.now() < end) setTimeout(drop, 60);
    })();
  }
  function drawHeart(x, y, s) {
    c2.beginPath();
    c2.moveTo(x, y + s / 4);
    c2.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s / 4);
    c2.bezierCurveTo(x - s / 2, y + s / 2, x, y + s * .7, x, y + s);
    c2.bezierCurveTo(x, y + s * .7, x + s / 2, y + s / 2, x + s / 2, y + s / 4);
    c2.bezierCurveTo(x + s / 2, y, x, y, x, y + s / 4);
    c2.fill();
  }
  function loop() {
    if (raf) return;
    const tick = () => {
      c2.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter((p) => p.y < innerHeight + 30 && p.life < 400);
      parts.forEach((p) => {
        p.vy += 0.12; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
        c2.fillStyle = p.c;
        if (p.heart) { drawHeart(p.x, p.y, p.s * 1.6); }
        else { c2.save(); c2.translate(p.x, p.y); c2.rotate(p.r); c2.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c2.restore(); }
      });
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = null; c2.clearRect(0, 0, innerWidth, innerHeight); }
    };
    raf = requestAnimationFrame(tick);
  }

  $("#confettiBtn").addEventListener("click", (ev) => { burstAt(ev.clientX, ev.clientY, 50); confettiRain(2500); });

  /* ================= REPLAY ================= */
  $("#replayBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      exp.classList.add("hidden");
      landing.classList.remove("hidden", "leaving");
      document.body.classList.add("locked");
      // reset letter & reveals so the journey replays fresh
      $("#envelopeWrap").classList.remove("gone");
      envelope.classList.remove("open");
      paper.classList.remove("unfolded");
      paper.classList.add("collapsed");
      $$(".letter-content p").forEach((p) => p.classList.remove("show"));
      $$(".reveal").forEach((el) => el.classList.remove("in"));
      $$(".joke").forEach((j) => j.classList.remove("flipped"));
      window.scrollTo({ top: 0 });
    }, 700);
  });
})();
