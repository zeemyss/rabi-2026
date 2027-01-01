/* ==========================================================================
   CUSTOMIZABLE CONTENT — Edit everything for Rabiatul right here!
   ========================================================================== */
const CONFIG = {
  // 1) Entry Gate
  entryGate: {
    question: "What is the first nickname i gave it to you?",
    options: ["Rabi", "Dawiy", "Robek", "Robi"],
    // Only 1 real nickname unlocks the page; the other 3 trigger the impostor alert
    correctOption: "Dawiy",
    impostorMessage:
      "YE KE NI?!?! 🚨 ce pikir lagi",
  },

  // Hero Header
  hero: {
    badge: "Jeemy's Recap!",
    title: "Jom Kita Recap",
    subtitle:
      "3 hari jugak la aku nak siapkan benda ni🥱",
  },

  // 2) Alter Ego Selector
  alterEgos: [
    {
      id: "robek",
      name: "Robek",
      emoji: "🔥",
      greeting:
        "Hi Robek! saya Jeemzknucklezz ( betul ke aku eja ni??)",
    },
    {
      id: "rabi",
      name: "Rabi",
      emoji: "✨",
      greeting:
        "Hi Rabi! saya Azeem",
    },
    {
      id: "dawiy",
      name: "Dawiy",
      emoji: "🧸",
      greeting:
        "Hi Dawiy! saya Jeemy",
    },
  ],

  // 3) 2026 "Wrapped" Bento Grid Stats (Add `photo: "assets/your-photo.jpg"` to any card to show a photo!)
  wrappedStats: [
    {
      emoji: "⚡",
      label: "Pengenalan",
      value: '"Rabiatul Adawiyah"',
      caption:
        "Rabi, 20, TTGI, Port Klang, banyak lori, budak UM, warga BP1, suka gelak tak bersebab, complete trail mini tahan on the first try (you dont know how impressive that was like literally impressive🤯)",
      photo: "assets/rabi pfp.jpg",
      tone: "coral",
      wide: true,
    },
  ],

  // Voice Notes (Put your .mp3, .m4a, or .opus files in assets/ and update `audio` paths)
  voiceNotes: [
    {
      title: "Voice Note #1",
      audio: "assets/pelapis najwa latif.opus",
      note: "Tekan play kalau ready nak dengar!",
    },
    {
      title: "Voice Note #2",
      audio: "assets/mantep.opus",
      note: "Part ni serious sikit (or maybe tak).",
    },
    {
      title: "Voice Note #3",
      audio: "assets/gelabah.opus",
      note: "ni last HAHAH",
    },
  ],

  // 4) Polaroid Memory Cards (Replace `photo` with your real image paths like "assets/pic1.jpg")
  polaroids: [
    {
      photo: "assets/rabi sepang.jpg",
      placeholderEmoji: "📸",
      caption: "SIC Open Day",
      date: "2026",
      note: "Ni first time ada org2 jerit nama aku dari sideline AHAHAH",
      tilt: "-2deg",
    },
    {
      photo: "assets/xc f6.jpg",
      placeholderEmoji: "🧋",
      caption: "Merentas Desa",
      date: "2025",
      note: "slayy moment. Janji medal",
      tilt: "1.8deg",
    },
    {
      photo: "assets/run event.jpg",
      placeholderEmoji: "🌅",
      caption: "Team ANTA👟(Shah Alam Edition)",
      date: "2026",
      note: "First running event",
      tilt: "-1.2deg",
    },
    {
      photo: "assets/grad f6.JPG",
      placeholderEmoji: "🎉",
      caption: "Graduation 2026",
      date: "2026",
      note: "tujuan asal ni kita nak buat someone tu jealous kan AHHAHA",
      tilt: "2.2deg",
    },
    {
      photo: "assets/end f6.jpg",
      placeholderEmoji: "🎉",
      caption: "MERDEKA F6🏁",
      date: "2026",
      note: "ni la shot paling memorable sbb nk dpt shot ni 2 take je. WE NAIL ITT!",
      tilt: "2.2deg",
    },
    {
      photo: "assets/rabi raya.jpg",
      placeholderEmoji: "🎉",
      caption: "Raya Rumah Bino",
      date: "2026",
      note: "gravit8, photoshoot ga jelas ahahah, udin eh nama adik bino kata aku ganteng",
      tilt: "2.2deg",
    },
  ],

  // 5) 3-Question Friendship Quiz
  quiz: [
    {
      question: "Benda pertama ko buat time nampak muka aku",
      options: [
        {
          text: "Takde reaction",
          isCorrect: false,
          feedback: "jujur ah jujur, kita 2 tau ni mmg impossible",
        },
        {
          text: "Gelak",
          isCorrect: true,
          feedback: "YAA BETULL!",
        },
        {
          text: "Serious",
          isCorrect: false,
          feedback: "Ni option ke? kita terlampau gila untuk ini",
        },
      ],
    },
  ],

  // 6) Sealed Envelope & Typewriter Letter
 envelope: {
    recipient: "Rabiatul",
    password: "port klang", // Leave "" if you don't want a password
    passwordPrompt: "Masukkan password rahsia dulu 🔐",
    passwordPlaceholder: "Type password...",
    passwordButton: "Unlock",
    wrongPasswordMessage: "Salah password! Cuba fikir balik 👀",
    typeSpeedMs: 24,
    letterText: `Dear Rabiatul,

Rabi, first of all, aku nak thank you sebab masih sudi berkawan dengan aku sampai sekarang. Kalau aku reflect balik, aku realise yang ada banyak benda aku pernah buat salah dekat kau. Aku pernah buat kau menangis, pernah marah-marah kau and mungkin ada banyak lagi benda yang aku sendiri tak sedar dah buat kau terasa hati atau sakit hati.

Honestly, realisation ni hit me like a wall. It feels quite depressing bila aku fikir balik macam mana aku pernah treat kau tapi still choose to stay and be my friend. Aku tak tahu kalau selama ni kau pernah pendam apa-apa atau sebenarnya ada rasa marah dekat aku even though kau tak pernah tunjuk. But just so u know aku mintak maaf sangat2. Aku faham kalau ada benda yang kau masih terasa sampai sekarang and aku tak expect kau untuk lupakan gitu je.

Aku boleh janji yang moving forward, aku akan lebih aware dengan cara aku treat kau, improve how I communicate with you and learn to handle disagreements dengan lebih matang. Aku tak nak ulang kesilapan yang sama, especially dengan orang yang aku genuinely appreciate dalam hidup aku.

The urge nak chat kau hari-hari tu memang kuat tapi value of understanding on your current life sekarang much more important and aku tak nak kacau "moment" ko tengah experience skrg ni. Honestly, susah juga kan BFF uni jauh-jauh ni HAHAHA. Rindu dia lain macam. Hari-hari teringat je CEYYY. Dok laa tunggu noti katak tu masuk aduyaii...

Anyway, thank you for staying, thank you for your patience, and thank you for being my friend. Semoga era BFF kita ni sustain sampai entah bila until God knows when. I really hope we get to create more memories together. Best of luck to youu, Rabi. ❤️`,
    signoff: "Jeemy",
  },
  // 7) 2027 Renewal Prompt
  renewal: {
    question: "renew tak lesen BFF 2027?",
    yesText: "OFCOSS! 💖",
    noText: "taknak",
    confirmedTitle: "2027 Contract Signed!",
    confirmedBody:
      "Harga mati, takleh refund, contract permanent. Ko terikat dengan aku for the whole year, Robek👍",
    dodgeMessages: [
      "Nice try 😌",
      "Wrong button, bestie!",
      "That button is decorative only.",
      "ko rasa aku bagi tekan ke?",
      "tekan je OFCOSS!!",
    ],
  },
};

/* ==========================================================================
   App Logic — No need to edit below unless customizing behavior
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initEntryGate();
  initHero();
  initAlterEgos();
  initWrappedBento();
  initVoiceNotes();
  initPolaroids();
  initQuiz();
  initEnvelope();
  initRenewal();
  initScrollReveal();
});

/* 1) Entry Gate */
function initEntryGate() {
  const gate = document.getElementById("entry-gate");
  const main = document.getElementById("main-content");
  const questionEl = document.getElementById("gate-question");
  const optionsEl = document.getElementById("gate-options");
  const alertBox = document.getElementById("impostor-alert");
  const alertText = document.getElementById("impostor-text");

  questionEl.textContent = CONFIG.entryGate.question;

  CONFIG.entryGate.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gate-btn";
    btn.textContent = opt;

    btn.addEventListener("click", () => {
      if (opt === CONFIG.entryGate.correctOption) {
        btn.classList.add("is-correct");
        alertBox.classList.add("hidden");
        gate.classList.add("is-unlocking");

        setTimeout(() => {
          gate.classList.add("hidden");
          main.classList.remove("hidden");
          window.scrollTo({ top: 0, behavior: "instant" });
          triggerInitialReveals();
        }, 420);
      } else {
        btn.classList.remove("is-wrong");
        void btn.offsetWidth; // restart shake animation
        btn.classList.add("is-wrong");
        alertText.textContent = CONFIG.entryGate.impostorMessage;
        alertBox.classList.remove("hidden");
      }
    });

    optionsEl.appendChild(btn);
  });
}

/* Hero */
function initHero() {
  document.getElementById("hero-badge").textContent = CONFIG.hero.badge;
  document.getElementById("hero-title").textContent = CONFIG.hero.title;
  document.getElementById("hero-subtitle").textContent = CONFIG.hero.subtitle;
}

/* 2) Alter Ego Selector */
function initAlterEgos() {
  const container = document.getElementById("alter-ego-buttons");
  const noteCard = document.getElementById("alter-ego-note");
  const greetingEl = document.getElementById("alter-ego-greeting");

  CONFIG.alterEgos.forEach((ego) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ego-pill";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.innerHTML = `<span>${ego.emoji}</span><span>${ego.name}</span>`;

    btn.addEventListener("click", () => {
      container.querySelectorAll(".ego-pill").forEach((pill) => {
        pill.classList.remove("is-active");
        pill.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      greetingEl.textContent = ego.greeting;
      noteCard.classList.remove("hidden");
      noteCard.style.animation = "none";
      void noteCard.offsetWidth;
      noteCard.style.animation = "";
    });

    container.appendChild(btn);
  });
}

/* 3) 2026 Wrapped Bento Grid */
function initWrappedBento() {
  const grid = document.getElementById("bento-grid");

  CONFIG.wrappedStats.forEach((stat) => {
    const card = document.createElement("div");
    card.className = `bento-card tone-${stat.tone}${stat.wide ? " is-wide" : ""}`;
    const photoMarkup = stat.photo
      ? `<div class="bento-photo-wrap"><img class="bento-photo" src="${stat.photo}" alt="${stat.label}" loading="lazy" /></div>`
      : "";
    card.innerHTML = `
      <div class="bento-top">
        <span class="bento-label">${stat.label}</span>
        <span class="bento-emoji" aria-hidden="true">${stat.emoji}</span>
      </div>
      ${photoMarkup}
      <div class="bento-value">${stat.value}</div>
      <p class="bento-caption">${stat.caption}</p>
    `;
    grid.appendChild(card);
  });
}

/* Voice Notes Player */
function initVoiceNotes() {
  const list = document.getElementById("voice-notes-list");
  if (!list || !Array.isArray(CONFIG.voiceNotes)) return;

  const tapeClasses = ["washi-pink", "washi-sage", "washi-yellow"];
  const barHeights = [35, 60, 45, 85, 70, 40, 95, 65, 50, 80, 90, 55, 40, 75, 85, 60, 45, 70, 50, 35, 65, 80, 45, 30];
  const players = [];

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  CONFIG.voiceNotes.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "paper-card voice-card";
    const tapeClass = tapeClasses[index % tapeClasses.length];

    card.innerHTML = `
      <div class="washi-tape ${tapeClass}"></div>
      <div class="voice-row">
        <button class="voice-play-btn" type="button" aria-label="Play ${item.title}">
          <svg class="icon-play" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          <svg class="icon-pause hidden" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
        </button>
        <div class="voice-meta">
          <div class="voice-top">
            <span class="voice-title">${item.title}</span>
            <button class="voice-speed-btn" type="button">1x</button>
          </div>
          <div class="voice-waveform" title="Tap to seek"></div>
          <div class="voice-times">
            <span class="voice-current">0:00</span>
            <span class="voice-duration">0:00</span>
          </div>
        </div>
      </div>
      ${item.note ? `<p class="voice-note-caption">"${item.note}"</p>` : ""}
      <p class="voice-error hidden"></p>
    `;

    const audio = new Audio(item.audio);
    audio.preload = "metadata";
    players.push({ audio, card });

    const playBtn = card.querySelector(".voice-play-btn");
    const iconPlay = card.querySelector(".icon-play");
    const iconPause = card.querySelector(".icon-pause");
    const speedBtn = card.querySelector(".voice-speed-btn");
    const waveform = card.querySelector(".voice-waveform");
    const currentEl = card.querySelector(".voice-current");
    const durationEl = card.querySelector(".voice-duration");
    const errorEl = card.querySelector(".voice-error");

    const bars = barHeights.map((h, i) => {
      const bar = document.createElement("div");
      bar.className = "voice-bar";
      bar.style.height = `${h}%`;
      bar.addEventListener("click", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = ((i + 1) / barHeights.length) * audio.duration;
        }
      });
      waveform.appendChild(bar);
      return bar;
    });

    function syncUI() {
      const isPlaying = !audio.paused && !audio.ended;
      iconPlay.classList.toggle("hidden", isPlaying);
      iconPause.classList.toggle("hidden", !isPlaying);

      const dur = audio.duration || 0;
      const cur = audio.currentTime || 0;
      currentEl.textContent = formatTime(cur);
      if (dur > 0) durationEl.textContent = formatTime(dur);

      const progress = dur > 0 ? cur / dur : 0;
      bars.forEach((bar, i) => {
        const active = i / bars.length <= progress;
        bar.classList.toggle("is-active", active);
      });
    }

    audio.addEventListener("loadedmetadata", syncUI);
    audio.addEventListener("timeupdate", syncUI);
    audio.addEventListener("ended", () => {
      audio.currentTime = 0;
      syncUI();
    });

    playBtn.addEventListener("click", async () => {
      errorEl.classList.add("hidden");
      if (audio.paused) {
        players.forEach((p) => {
          if (p.audio !== audio && !p.audio.paused) {
            p.audio.pause();
            p.card.querySelector(".icon-play").classList.remove("hidden");
            p.card.querySelector(".icon-pause").classList.add("hidden");
          }
        });
        try {
          await audio.play();
          syncUI();
        } catch {
          errorEl.textContent = `Add "${item.audio}" to your folder to play this voice note.`;
          errorEl.classList.remove("hidden");
        }
      } else {
        audio.pause();
        syncUI();
      }
    });

    const speeds = [1, 1.5, 2];
    let speedIdx = 0;
    speedBtn.addEventListener("click", () => {
      speedIdx = (speedIdx + 1) % speeds.length;
      audio.playbackRate = speeds[speedIdx];
      speedBtn.textContent = `${speeds[speedIdx]}x`;
    });

    list.appendChild(card);
  });
}

/* 4) Polaroid Memory Cards */
function initPolaroids() {
  const grid = document.getElementById("polaroid-grid");

  CONFIG.polaroids.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--tilt", item.tilt || "-1deg");
    card.setAttribute("aria-label", `Flip Polaroid: ${item.caption}`);

    const photoMarkup = item.photo
      ? `<img class="polaroid-photo" src="${item.photo}" alt="${item.caption}" loading="lazy" />`
      : `<div class="polaroid-placeholder">
           <span>${item.placeholderEmoji || "📷"}</span>
           <small>Add photo in script.js</small>
         </div>`;

    card.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-face polaroid-front">
          <div class="polaroid-photo-wrap">${photoMarkup}</div>
          <div class="polaroid-meta">
            <span class="polaroid-caption">${item.caption}</span>
            <span class="polaroid-date">${item.date}</span>
          </div>
          <span class="polaroid-tap-hint">tap to flip ↻</span>
        </div>
        <div class="polaroid-face polaroid-back">
          <span class="polaroid-back-label">${item.date} · Memory Note</span>
          <p class="polaroid-note">${item.note}</p>
          <span class="polaroid-tap-hint">tap to flip back ↺</span>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      card.classList.toggle("is-flipped");
    });

    grid.appendChild(card);
  });
}

/* 5) 3-Question Friendship Quiz */
function initQuiz() {
  const container = document.getElementById("quiz-container");
  const summaryEl = document.getElementById("quiz-summary");
  const summaryTitle = document.getElementById("quiz-summary-title");
  const summaryText = document.getElementById("quiz-summary-text");

  let answeredCount = 0;
  let score = 0;

  CONFIG.quiz.forEach((q, qIndex) => {
    const card = document.createElement("div");
    card.className = "paper-card quiz-card";

    card.innerHTML = `
      <span class="quiz-q-num">Question ${qIndex + 1} of ${CONFIG.quiz.length}</span>
      <p class="quiz-question">${q.question}</p>
      <div class="quiz-options"></div>
      <div class="quiz-feedback hidden"></div>
    `;

    const optsWrap = card.querySelector(".quiz-options");
    const feedbackEl = card.querySelector(".quiz-feedback");

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt.text;

      btn.addEventListener("click", () => {
        if (optsWrap.dataset.answered === "true") return;
        optsWrap.dataset.answered = "true";

        optsWrap.querySelectorAll(".quiz-opt").forEach((b) => {
          b.disabled = true;
        });

        btn.classList.add("is-selected", opt.isCorrect ? "is-correct" : "is-wrong");
        feedbackEl.textContent = opt.feedback;
        feedbackEl.classList.remove("hidden");

        answeredCount += 1;
        if (opt.isCorrect) score += 1;

        if (answeredCount === CONFIG.quiz.length) {
          summaryTitle.textContent = `You scored ${score}/${CONFIG.quiz.length}!`;
          summaryText.textContent =
            score === CONFIG.quiz.length
              ? "Certified bestie gw nih boss."
              : "Sikit lagi! You still get 10/10 for being friends with jeemy😌";
          summaryEl.classList.remove("hidden");
        }
      });

      optsWrap.appendChild(btn);
    });

    container.appendChild(card);
  });
}

/* 6) Sealed Envelope & Typewriter Letter */
function initEnvelope() {
  const trigger = document.getElementById("envelope-trigger");
  const recipientEl = document.getElementById("envelope-recipient");
  const passwordBox = document.getElementById("envelope-password-box");
  const passwordPrompt = document.getElementById("envelope-password-prompt");
  const passwordForm = document.getElementById("envelope-password-form");
  const passwordInput = document.getElementById("envelope-password-input");
  const passwordBtn = document.getElementById("envelope-password-btn");
  const passwordError = document.getElementById("envelope-password-error");
  const letterCard = document.getElementById("letter-card");
  const letterBody = document.getElementById("letter-body");
  const signoffEl = document.getElementById("letter-signoff");
  const skipBtn = document.getElementById("skip-typewriter");

  recipientEl.textContent = CONFIG.envelope.recipient;
  signoffEl.textContent = CONFIG.envelope.signoff;
  passwordPrompt.textContent = CONFIG.envelope.passwordPrompt || "Enter password to open 🔐";
  passwordInput.placeholder = CONFIG.envelope.passwordPlaceholder || "Password...";
  passwordBtn.textContent = CONFIG.envelope.passwordButton || "Unlock";

  let opened = false;
  let timerId = null;

  function finishTyping() {
    if (timerId) clearTimeout(timerId);
    letterBody.textContent = CONFIG.envelope.letterText;
    signoffEl.classList.remove("hidden");
    skipBtn.classList.add("hidden");
  }

  function openEnvelopeAndType() {
    if (opened) return;
    opened = true;
    passwordBox.classList.add("hidden");
    trigger.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");

    setTimeout(() => {
      letterCard.classList.remove("hidden");
      let i = 0;
      const text = CONFIG.envelope.letterText;
      const cursor = document.createElement("span");
      cursor.className = "letter-cursor";

      function typeNext() {
        if (i <= text.length) {
          letterBody.textContent = text.slice(0, i);
          letterBody.appendChild(cursor);
          i += 1;
          timerId = setTimeout(typeNext, CONFIG.envelope.typeSpeedMs);
        } else {
          finishTyping();
        }
      }

      typeNext();
    }, 450);
  }

  trigger.addEventListener("click", () => {
    if (opened) return;
    const requiredPassword = (CONFIG.envelope.password || "").trim();
    if (!requiredPassword) {
      openEnvelopeAndType();
      return;
    }

    passwordBox.classList.remove("hidden");
    passwordInput.focus();
  });

  passwordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim().toLowerCase();
    const expected = (CONFIG.envelope.password || "").trim().toLowerCase();

    if (entered === expected) {
      passwordError.classList.add("hidden");
      openEnvelopeAndType();
    } else {
      passwordInput.classList.remove("is-wrong");
      void passwordInput.offsetWidth;
      passwordInput.classList.add("is-wrong");
      passwordError.textContent =
        CONFIG.envelope.wrongPasswordMessage || "Wrong password! Try again.";
      passwordError.classList.remove("hidden");
      passwordInput.select();
    }
  });

  skipBtn.addEventListener("click", finishTyping);
}

/* 7) 2027 Renewal Prompt (Confetti + Dodging "No" Button) */
function initRenewal() {
  const heading = document.getElementById("renewal-heading");
  const sub = document.getElementById("renewal-sub");
  const arena = document.getElementById("renewal-arena");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const dodgeHint = document.getElementById("dodge-hint");
  const confirmed = document.getElementById("renewal-confirmed");
  const confirmedTitle = document.getElementById("confirmed-title");
  const confirmedBody = document.getElementById("confirmed-body");

  heading.textContent = CONFIG.renewal.question;
  sub.textContent = CONFIG.renewal.subtitle;
  btnYes.textContent = CONFIG.renewal.yesText;
  btnNo.textContent = CONFIG.renewal.noText;
  confirmedTitle.textContent = CONFIG.renewal.confirmedTitle;
  confirmedBody.textContent = CONFIG.renewal.confirmedBody;

  let dodgeCount = 0;

  function dodgeNoButton(e) {
    if (e) e.preventDefault();
    const arenaRect = arena.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();

    const maxX = Math.max(40, (arenaRect.width - btnRect.width) / 2);
    const maxY = 42;
    const offsetX = (Math.random() * 2 - 1) * maxX;
    const offsetY = (Math.random() * 2 - 1) * maxY;

    btnNo.style.transform = `translate(${offsetX.toFixed(0)}px, ${offsetY.toFixed(0)}px)`;

    const msgs = CONFIG.renewal.dodgeMessages;
    dodgeHint.textContent = msgs[dodgeCount % msgs.length];
    dodgeCount += 1;
  }

  btnNo.addEventListener("mouseenter", dodgeNoButton);
  btnNo.addEventListener("touchstart", dodgeNoButton, { passive: false });
  btnNo.addEventListener("click", dodgeNoButton);

  btnYes.addEventListener("click", () => {
    arena.classList.add("hidden");
    dodgeHint.classList.add("hidden");
    confirmed.classList.remove("hidden");

    if (typeof confetti === "function") {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.65 },
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 220);
    }
  });
}

/* Scroll Reveal Observer */
let revealObserver = null;

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => revealObserver.observe(el));
}

function triggerInitialReveals() {
  document.querySelectorAll(".reveal").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("is-visible");
      if (revealObserver) revealObserver.unobserve(el);
    }
  });
}
