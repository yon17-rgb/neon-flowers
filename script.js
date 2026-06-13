(() => {
  const config = {
    typingText: "Halo... ada sesuatu buat kamu ✨",
    letterText: "Semoga senyummu selalu ada. Ini cuma website kecil, tapi niatnya lumayan. 💖",
    starCount: 230,
    rainCount: 190,
    heartCount: 32,
    flowerColor: "#ff4df0",
    ...(window.APP_CONFIG || {})
  };

  const $ = (selector) => document.querySelector(selector);

  const galaxyCanvas = $("#galaxy");
  const rainCanvas = $("#rain");
  const starsBox = $("#stars");
  const heartsBox = $("#hearts");
  const typingEl = $("#typing");
  const openBtn = $("#openBtn");
  const letter = $("#letter");
  const letterText = $("#letterText");
  const musicBtn = $("#musicBtn");
  const bgm = $("#bgm");

  const galaxyCtx = galaxyCanvas.getContext("2d");
  const rainCtx = rainCanvas.getContext("2d");

  let width = 0;
  let height = 0;
  let galaxyObjects = [];
  let rainDrops = [];
  let typingIndex = 0;
  let typingDone = false;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    const ratio = window.devicePixelRatio || 1;

    [galaxyCanvas, rainCanvas].forEach((canvas) => {
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    });

    galaxyCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
    rainCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

    createGalaxy();
    createRain();
  }

  function createGalaxy() {
    galaxyObjects = [];

    for (let i = 0; i < config.starCount; i += 1) {
      galaxyObjects.push({
        x: random(0, width),
        y: random(0, height),
        radius: random(0.45, 2.25),
        speed: random(0.12, 0.65),
        drift: random(-0.18, 0.18),
        opacity: random(0.25, 1)
      });
    }
  }

  function drawGalaxy() {
    const gradient = galaxyCtx.createRadialGradient(
      width * 0.5,
      height * 0.42,
      20,
      width * 0.5,
      height * 0.5,
      Math.max(width, height)
    );

    gradient.addColorStop(0, "#21165f");
    gradient.addColorStop(0.38, "#09072b");
    gradient.addColorStop(1, "#01020c");

    galaxyCtx.fillStyle = gradient;
    galaxyCtx.fillRect(0, 0, width, height);

    const time = Date.now() * 0.00018;

    galaxyCtx.save();
    galaxyCtx.translate(width / 2, height / 2);
    galaxyCtx.rotate(Math.sin(time) * 0.025);
    galaxyCtx.translate(-width / 2, -height / 2);

    galaxyObjects.forEach((star) => {
      star.y += star.speed;
      star.x += star.drift;

      if (star.y > height + 8) {
        star.y = -8;
        star.x = random(0, width);
      }

      if (star.x < -8) star.x = width + 8;
      if (star.x > width + 8) star.x = -8;

      galaxyCtx.beginPath();
      galaxyCtx.globalAlpha = star.opacity;
      galaxyCtx.fillStyle = "#ffffff";
      galaxyCtx.shadowBlur = 13;
      galaxyCtx.shadowColor = "#7df9ff";
      galaxyCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      galaxyCtx.fill();
    });

    galaxyCtx.restore();
    galaxyCtx.globalAlpha = 1;
    galaxyCtx.shadowBlur = 0;

    drawNebula(time);
  }

  function drawNebula(time) {
    const blobs = [
      { x: 0.25, y: 0.25, r: 145, c: "rgba(255,77,240,0.09)" },
      { x: 0.78, y: 0.28, r: 125, c: "rgba(125,249,255,0.08)" },
      { x: 0.52, y: 0.76, r: 165, c: "rgba(138,92,255,0.10)" }
    ];

    blobs.forEach((blob, i) => {
      const x = width * blob.x + Math.sin(time * 8 + i) * 18;
      const y = height * blob.y + Math.cos(time * 7 + i) * 18;
      const gradient = galaxyCtx.createRadialGradient(x, y, 0, x, y, blob.r);

      gradient.addColorStop(0, blob.c);
      gradient.addColorStop(1, "rgba(0,0,0,0)");

      galaxyCtx.fillStyle = gradient;
      galaxyCtx.fillRect(0, 0, width, height);
    });
  }

  function createRain() {
    rainDrops = [];

    for (let i = 0; i < config.rainCount; i += 1) {
      rainDrops.push({
        x: random(0, width),
        y: random(-height, height),
        length: random(9, 24),
        speed: random(3.8, 8.5),
        opacity: random(0.13, 0.52)
      });
    }
  }

  function drawRain() {
    rainCtx.clearRect(0, 0, width, height);
    rainCtx.lineWidth = 1;

    rainDrops.forEach((drop) => {
      rainCtx.beginPath();
      rainCtx.strokeStyle = `rgba(125, 249, 255, ${drop.opacity})`;
      rainCtx.moveTo(drop.x, drop.y);
      rainCtx.lineTo(drop.x - 2, drop.y + drop.length);
      rainCtx.stroke();

      drop.y += drop.speed;
      drop.x -= 0.45;

      if (drop.y > height + drop.length) {
        drop.y = random(-150, -20);
        drop.x = random(0, width);
      }

      if (drop.x < -20) {
        drop.x = width + 20;
      }
    });
  }

  function animate() {
    drawGalaxy();
    drawRain();
    requestAnimationFrame(animate);
  }

  function createDomStars() {
    starsBox.innerHTML = "";

    for (let i = 0; i < config.starCount; i += 1) {
      const star = document.createElement("span");
      const size = random(1, 3.6);

      star.className = "star";
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${random(0, 100)}%`;
      star.style.top = `${random(0, 100)}%`;
      star.style.animationDelay = `${random(0, 2.5)}s`;
      star.style.animationDuration = `${random(1.2, 3.8)}s`;

      starsBox.appendChild(star);
    }
  }

  function createHeart(isBurst = false) {
    const heart = document.createElement("span");
    const icons = ["💖", "💗", "💘", "💕", "💞", "🌸", "✨"];

    heart.className = "heart";
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = `${random(4, 96)}%`;
    heart.style.fontSize = `${random(16, isBurst ? 38 : 30)}px`;
    heart.style.animationDuration = `${random(4.2, 8.5)}s`;

    heartsBox.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);
  }

  function startHearts() {
    const interval = Math.max(260, 5200 / config.heartCount);
    setInterval(() => createHeart(false), interval);
  }

  function burstHearts(total = 18) {
    for (let i = 0; i < total; i += 1) {
      setTimeout(() => createHeart(true), i * 95);
    }
  }

  function typeText() {
    if (!typingEl || typingDone) return;

    typingEl.textContent = config.typingText.slice(0, typingIndex);
    typingIndex += 1;

    if (typingIndex <= config.typingText.length) {
      setTimeout(typeText, 72);
    } else {
      typingDone = true;
    }
  }

  function applyFlowerColor() {
    document.documentElement.style.setProperty("--pink", config.flowerColor);

    document.querySelectorAll(".petal").forEach((petal) => {
      petal.style.background = `radial-gradient(circle at 40% 22%, #ffd7fb, ${config.flowerColor} 52%, #b800c7)`;
      petal.style.filter = `drop-shadow(0 0 14px ${config.flowerColor})`;
    });
  }

  function updateMusicButton() {
    if (!musicBtn || !bgm) return;
    musicBtn.textContent = bgm.paused ? "🔇" : "🔊";
  }

  async function playMusic() {
    if (!bgm) return;

    try {
      bgm.muted = false;
      bgm.volume = 0.85;
      bgm.load();
      await bgm.play();
    } catch (error) {
      console.log("Audio belum bisa diputar:", error);
    }

    updateMusicButton();
  }

  function toggleMusic() {
    if (!bgm) return;

    if (bgm.paused) {
      playMusic();
    } else {
      bgm.pause();
      updateMusicButton();
    }
  }

  function openLetter() {
    letter.classList.remove("hidden");
    openBtn.textContent = "Surat Sudah Terbuka 💖";
    openBtn.disabled = true;

    if (letterText) {
      letterText.textContent = config.letterText;
    }

    burstHearts(22);
    playMusic();
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);

    openBtn.addEventListener("click", openLetter);
    musicBtn.addEventListener("click", toggleMusic);

    // Tambahan buat HP: sentuhan pertama ikut membuka izin audio browser.
    document.addEventListener("pointerdown", () => {
      if (bgm && bgm.paused) {
        playMusic();
      }
    }, { once: true });

    if (bgm) {
      bgm.addEventListener("play", updateMusicButton);
      bgm.addEventListener("pause", updateMusicButton);
      bgm.addEventListener("error", updateMusicButton);
    }
  }

  function init() {
    if (letterText) {
      letterText.textContent = config.letterText;
    }

    resizeCanvas();
    createDomStars();
    applyFlowerColor();
    typeText();
    startHearts();
    bindEvents();
    updateMusicButton();
    animate();
  }

  init();
})();
