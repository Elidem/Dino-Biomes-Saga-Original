const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

const menu = document.querySelector("#menu");
const menuStatus = document.querySelector("#menuStatus");
const menuTitle = document.querySelector("#menuTitle");
const langLabel = document.querySelector("#langLabel");
const langSelect = document.querySelector("#langSelect");
const speciesLabel = document.querySelector("#speciesLabel");
const colorLabel = document.querySelector("#colorLabel");
const colorPicker = document.querySelector("#colorPicker");
const playButton = document.querySelector("#playButton");
const speciesGrid = document.querySelector("#speciesGrid");
const biomeText = document.querySelector("#biomeText");
const scoreText = document.querySelector("#scoreText");
const bestText = document.querySelector("#bestText");

const storageKey = "dino-biomes-best";

const translations = {
  fr: {
    title: "DINO BIOMES",
    ready: "Prêt à courir",
    gameOver: "Fin de course",
    lang: "Langue",
    species: "Espèce",
    color: "Couleur",
    play: "JOUER",
    replay: "REJOUER",
    biome: "BIOME",
    score: "SCORE",
    best: "BEST",
    names: {
      prairie: "Prairie",
      savanna: "Savane",
      jungle: "Jungle",
      arctic: "Arctique",
      volcanic: "Volcan"
    }
  },
  en: {
    title: "DINO BIOMES",
    ready: "Ready to run",
    gameOver: "Run ended",
    lang: "Language",
    species: "Species",
    color: "Color",
    play: "PLAY",
    replay: "PLAY AGAIN",
    biome: "BIOME",
    score: "SCORE",
    best: "BEST",
    names: {
      prairie: "Prairie",
      savanna: "Savanna",
      jungle: "Jungle",
      arctic: "Arctic",
      volcanic: "Volcano"
    }
  },
  es: {
    title: "BIOMAS DINO",
    ready: "Listo para correr",
    gameOver: "Carrera terminada",
    lang: "Idioma",
    species: "Especie",
    color: "Color",
    play: "JUGAR",
    replay: "JUGAR OTRA VEZ",
    biome: "BIOMA",
    score: "PUNTOS",
    best: "RECORD",
    names: {
      prairie: "Pradera",
      savanna: "Sabana",
      jungle: "Jungla",
      arctic: "Ártico",
      volcanic: "Volcán"
    }
  },
  de: {
    title: "DINO BIOME",
    ready: "Bereit zum Lauf",
    gameOver: "Lauf beendet",
    lang: "Sprache",
    species: "Spezies",
    color: "Farbe",
    play: "SPIELEN",
    replay: "NOCHMAL",
    biome: "BIOM",
    score: "PUNKTE",
    best: "BESTE",
    names: {
      prairie: "Prärie",
      savanna: "Savanne",
      jungle: "Dschungel",
      arctic: "Arktis",
      volcanic: "Vulkan"
    }
  },
  it: {
    title: "DINO BIOMI",
    ready: "Pronto a correre",
    gameOver: "Corsa finita",
    lang: "Lingua",
    species: "Specie",
    color: "Colore",
    play: "GIOCA",
    replay: "RIGIOCA",
    biome: "BIOMA",
    score: "PUNTI",
    best: "MIGLIORE",
    names: {
      prairie: "Prateria",
      savanna: "Savana",
      jungle: "Giungla",
      arctic: "Artico",
      volcanic: "Vulcano"
    }
  },
  ja: {
    title: "恐竜バイオーム",
    ready: "スタート準備",
    gameOver: "ラン終了",
    lang: "言語",
    species: "種",
    color: "色",
    play: "プレイ",
    replay: "もう一度",
    biome: "バイオーム",
    score: "スコア",
    best: "ベスト",
    names: {
      prairie: "草原",
      savanna: "サバンナ",
      jungle: "ジャングル",
      arctic: "北極",
      volcanic: "火山"
    }
  }
};

const biomes = [
  {
    id: "prairie",
    skyTop: "#89c7d9",
    skyBottom: "#f3d592",
    ground: "#62b36f",
    groundDark: "#326b3d",
    obstacle: "#315c36",
    hill: "#6aa96c",
    weather: "none"
  },
  {
    id: "savanna",
    skyTop: "#d47f42",
    skyBottom: "#f3c66b",
    ground: "#c8954d",
    groundDark: "#7d552d",
    obstacle: "#8f4c24",
    hill: "#a86f35",
    weather: "heat"
  },
  {
    id: "jungle",
    skyTop: "#143a32",
    skyBottom: "#417759",
    ground: "#17462e",
    groundDark: "#082015",
    obstacle: "#6bbf7a",
    hill: "#24563a",
    weather: "rain"
  },
  {
    id: "arctic",
    skyTop: "#bce6ef",
    skyBottom: "#f6fbff",
    ground: "#eff9ff",
    groundDark: "#86b8cf",
    obstacle: "#2176a6",
    hill: "#c7e7ef",
    weather: "snow"
  },
  {
    id: "volcanic",
    skyTop: "#351820",
    skyBottom: "#b84a33",
    ground: "#2d2522",
    groundDark: "#171311",
    obstacle: "#e4572e",
    hill: "#5b2b2a",
    weather: "ash"
  }
];

const species = {
  trex: { width: 74, height: 76, hitW: 62, hitH: 62 },
  diplo: { width: 108, height: 82, hitW: 88, hitH: 62 },
  tri: { width: 86, height: 72, hitW: 76, hitH: 58 },
  stego: { width: 88, height: 76, hitW: 78, hitH: 60 },
  raptor: { width: 78, height: 68, hitW: 66, hitH: 54 },
  bird: { width: 94, height: 70, hitW: 74, hitH: 48 }
};

const state = {
  width: 0,
  height: 0,
  dpr: 1,
  running: false,
  gameOver: false,
  lang: "fr",
  dinoType: "trex",
  score: 0,
  best: Number.parseInt(localStorage.getItem(storageKey) || "0", 10) || 0,
  speed: 6.8,
  frame: 0,
  nextSpawn: 82,
  keys: new Set(),
  clouds: [],
  stars: [],
  dust: [],
  obstacles: [],
  dino: {
    x: 0,
    y: 0,
    vy: 0,
    grounded: false,
    ducking: false
  }
};

function setupBackdrop() {
  state.clouds = Array.from({ length: 9 }, () => ({
    x: Math.random() * Math.max(state.width, 900),
    y: 40 + Math.random() * Math.max(state.height * 0.22, 100),
    scale: 0.55 + Math.random() * 0.9,
    drift: 0.16 + Math.random() * 0.35
  }));

  state.stars = Array.from({ length: 90 }, () => ({
    x: Math.random() * Math.max(state.width, 900),
    y: Math.random() * Math.max(state.height * 0.48, 240),
    r: 0.8 + Math.random() * 1.9,
    alpha: 0.35 + Math.random() * 0.65
  }));
}

function resize() {
  state.dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.width = window.innerWidth;
  state.height = window.innerHeight;
  canvas.width = Math.floor(state.width * state.dpr);
  canvas.height = Math.floor(state.height * state.dpr);
  canvas.style.width = `${state.width}px`;
  canvas.style.height = `${state.height}px`;
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  state.dino.x = Math.max(98, Math.min(178, state.width * 0.16));
  clampDinoToGround();
  setupBackdrop();
}

function groundY() {
  return Math.max(355, state.height - Math.max(92, state.height * 0.18));
}

function currentSpec() {
  return species[state.dinoType] || species.trex;
}

function currentBiome() {
  const index = Math.floor(state.score / 1150) % biomes.length;
  return biomes[index];
}

function clampDinoToGround() {
  const spec = currentSpec();
  const height = state.dino.ducking ? spec.height * 0.66 : spec.height;
  const floor = groundY() - height;
  if (!state.running || state.dino.y === 0 || state.dino.y > floor) {
    state.dino.y = floor;
    state.dino.vy = 0;
    state.dino.grounded = true;
  }
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === "ja" ? "ja" : lang;
  const t = translations[lang];
  menuTitle.textContent = t.title;
  langLabel.textContent = t.lang;
  speciesLabel.textContent = t.species;
  colorLabel.textContent = t.color;
  playButton.textContent = state.gameOver ? t.replay : t.play;
  menuStatus.textContent = state.gameOver ? t.gameOver : t.ready;
  updateHud();
}

function updateHud() {
  const t = translations[state.lang];
  const biome = currentBiome();
  biomeText.textContent = `${t.biome}: ${t.names[biome.id].toUpperCase()}`;
  scoreText.textContent = `${t.score}: ${Math.floor(state.score / 10)}`;
  bestText.textContent = `${t.best}: ${state.best}`;
}

function resetGame() {
  state.running = true;
  state.gameOver = false;
  state.score = 0;
  state.speed = 6.8;
  state.frame = 0;
  state.nextSpawn = 70;
  state.obstacles = [];
  state.dust = [];
  state.dino.vy = 0;
  state.dino.ducking = false;
  state.dino.grounded = true;
  clampDinoToGround();
  menu.classList.add("is-hidden");
  updateHud();
}

function endGame() {
  state.running = false;
  state.gameOver = true;
  state.best = Math.max(state.best, Math.floor(state.score / 10));
  localStorage.setItem(storageKey, String(state.best));
  menu.classList.remove("is-hidden");
  setLanguage(state.lang);
}

function jump() {
  if (!state.running) {
    resetGame();
    return;
  }

  if (state.dino.grounded) {
    state.dino.vy = -Math.max(15.5, state.height * 0.028);
    state.dino.grounded = false;
    state.dino.ducking = false;
    burstDust(10);
  }
}

function burstDust(count) {
  const spec = currentSpec();
  for (let i = 0; i < count; i += 1) {
    state.dust.push({
      x: state.dino.x + spec.width * (0.2 + Math.random() * 0.5),
      y: groundY() - 8 + Math.random() * 8,
      vx: -1.2 - Math.random() * 2.8,
      vy: -Math.random() * 1.9,
      life: 25 + Math.random() * 18,
      max: 42,
      size: 2 + Math.random() * 5
    });
  }
}

function spawnObstacle() {
  const biome = currentBiome();
  const isTall = Math.random() > 0.68;
  const height = isTall ? 64 + Math.random() * 26 : 34 + Math.random() * 28;
  const width = isTall ? 30 + Math.random() * 24 : 42 + Math.random() * 34;
  state.obstacles.push({
    x: state.width + 80,
    y: groundY() - height,
    width,
    height,
    kind: biome.id,
    wobble: Math.random() * Math.PI * 2
  });

  const faster = Math.min(state.score / 1100, 7);
  state.nextSpawn = 68 + Math.random() * 74 - faster * 5;
}

function update() {
  state.frame += 1;

  if (!state.running) {
    updateScenery(1.2);
    updateDust();
    updateHud();
    return;
  }

  const wantsFast = state.keys.has("ArrowRight") || state.keys.has("KeyD");
  const wantsSlow = state.keys.has("ArrowLeft") || state.keys.has("KeyA");
  state.dino.ducking = state.keys.has("ArrowDown") || state.keys.has("KeyS");

  const baseSpeed = 6.8 + Math.min(state.score / 900, 5.6);
  const controlBoost = (wantsFast ? 4.2 : 0) - (wantsSlow ? 2.8 : 0);
  state.speed = Math.max(4.2, baseSpeed + controlBoost);
  state.score += state.speed * 0.8;

  const spec = currentSpec();
  const activeHeight = state.dino.ducking && state.dino.grounded ? spec.height * 0.66 : spec.height;
  const floor = groundY() - activeHeight;
  state.dino.vy += Math.max(0.72, state.height * 0.0012);
  state.dino.y += state.dino.vy;

  if (state.dino.y >= floor) {
    state.dino.y = floor;
    state.dino.vy = 0;
    if (!state.dino.grounded) burstDust(8);
    state.dino.grounded = true;
  } else {
    state.dino.grounded = false;
  }

  state.nextSpawn -= 1;
  if (state.nextSpawn <= 0) spawnObstacle();

  state.obstacles.forEach((obstacle) => {
    obstacle.x -= state.speed;
  });
  state.obstacles = state.obstacles.filter((obstacle) => obstacle.x + obstacle.width > -120);

  updateScenery(state.speed);
  updateDust();
  checkCollisions();
  updateHud();
}

function updateScenery(speed) {
  state.clouds.forEach((cloud) => {
    cloud.x -= cloud.drift + speed * 0.025;
    if (cloud.x < -180) {
      cloud.x = state.width + 120;
      cloud.y = 38 + Math.random() * Math.max(state.height * 0.24, 100);
    }
  });
}

function updateDust() {
  state.dust.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.05;
    particle.life -= 1;
  });
  state.dust = state.dust.filter((particle) => particle.life > 0);

  if (state.running && state.dino.grounded && state.frame % 5 === 0) {
    burstDust(1);
  }
}

function dinoBox() {
  const spec = currentSpec();
  const duckScale = state.dino.ducking && state.dino.grounded ? 0.66 : 1;
  return {
    x: state.dino.x + 10,
    y: state.dino.y + spec.height * (1 - duckScale) + 10,
    width: spec.hitW,
    height: spec.hitH * duckScale
  };
}

function checkCollisions() {
  const box = dinoBox();
  const hit = state.obstacles.some((obstacle) => {
    const pad = 8;
    return (
      box.x < obstacle.x + obstacle.width - pad &&
      box.x + box.width > obstacle.x + pad &&
      box.y < obstacle.y + obstacle.height - pad &&
      box.y + box.height > obstacle.y + pad
    );
  });

  if (hit) endGame();
}

function draw() {
  const biome = currentBiome();
  drawSky(biome);
  drawDistance(biome);
  drawWeather(biome);
  drawGround(biome);
  drawDust();
  drawObstacles(biome);
  drawDino();

  if (state.gameOver) drawImpactVignette();
}

function drawSky(biome) {
  const cycle = (Math.sin(state.frame * 0.004) + 1) / 2;
  const night = cycle < 0.22;
  const sky = ctx.createLinearGradient(0, 0, 0, state.height);

  if (night) {
    sky.addColorStop(0, "#071021");
    sky.addColorStop(0.55, "#182233");
    sky.addColorStop(1, biome.skyBottom);
  } else {
    sky.addColorStop(0, biome.skyTop);
    sky.addColorStop(0.62, biome.skyBottom);
    sky.addColorStop(1, biome.ground);
  }

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, state.width, state.height);

  if (night) {
    state.stars.forEach((star) => {
      ctx.globalAlpha = star.alpha;
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  const orbitX = ((state.frame * 0.18) % (state.width + 280)) - 120;
  const orbitY = 76 + Math.sin(state.frame * 0.002) * 30;
  ctx.fillStyle = night ? "#f5efe2" : "#ffe16c";
  ctx.beginPath();
  ctx.arc(orbitX, orbitY, night ? 24 : 38, 0, Math.PI * 2);
  ctx.fill();

  if (night) {
    ctx.fillStyle = "#182233";
    ctx.beginPath();
    ctx.arc(orbitX + 10, orbitY - 5, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  state.clouds.forEach((cloud) => drawCloud(cloud, night));
}

function drawCloud(cloud, night) {
  ctx.save();
  ctx.translate(cloud.x, cloud.y);
  ctx.scale(cloud.scale, cloud.scale);
  ctx.fillStyle = night ? "rgba(230, 238, 244, 0.2)" : "rgba(255, 250, 240, 0.62)";
  ctx.beginPath();
  ctx.ellipse(0, 18, 48, 22, 0, 0, Math.PI * 2);
  ctx.ellipse(34, 16, 38, 18, 0, 0, Math.PI * 2);
  ctx.ellipse(-32, 18, 35, 17, 0, 0, Math.PI * 2);
  ctx.ellipse(4, 2, 32, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDistance(biome) {
  const floor = groundY();
  const mountainSpeed = state.frame * (state.running ? state.speed : 1) * 0.035;
  const ridgeY = floor - Math.max(118, state.height * 0.23);

  ctx.fillStyle = `${biome.hill}99`;
  drawRidge(ridgeY, 140, mountainSpeed * 0.35);

  ctx.fillStyle = `${biome.hill}cc`;
  drawRidge(ridgeY + 52, 92, mountainSpeed);

  if (biome.weather === "heat") {
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#fff3a4";
    for (let i = 0; i < 8; i += 1) {
      const x = ((i * 190 - state.frame * 0.9) % (state.width + 200)) - 100;
      ctx.beginPath();
      ctx.ellipse(x, floor - 34 - Math.sin(state.frame * 0.03 + i) * 4, 44, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawRidge(baseY, height, offset) {
  ctx.beginPath();
  ctx.moveTo(0, state.height);
  ctx.lineTo(0, baseY);
  const step = 190;
  for (let x = -step; x < state.width + step; x += step) {
    const px = x - (offset % step);
    ctx.lineTo(px + step * 0.5, baseY - height * (0.55 + ((x / step) % 2) * 0.2));
    ctx.lineTo(px + step, baseY);
  }
  ctx.lineTo(state.width, state.height);
  ctx.closePath();
  ctx.fill();
}

function drawWeather(biome) {
  if (biome.weather === "rain") {
    ctx.strokeStyle = "rgba(220, 244, 255, 0.52)";
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 58; i += 1) {
      const x = (i * 48 + state.frame * 12) % (state.width + 80);
      const y = (i * 37 + state.frame * 18) % state.height;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 9, y + 24);
      ctx.stroke();
    }
  }

  if (biome.weather === "snow" || biome.weather === "ash") {
    ctx.fillStyle = biome.weather === "ash" ? "rgba(38, 29, 27, 0.45)" : "rgba(255, 255, 255, 0.82)";
    for (let i = 0; i < 62; i += 1) {
      const x = (i * 54 + Math.sin(state.frame * 0.02 + i) * 24) % state.width;
      const y = (i * 41 + state.frame * (biome.weather === "ash" ? 1.2 : 2.1)) % state.height;
      ctx.beginPath();
      ctx.arc(x, y, biome.weather === "ash" ? 2 : 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawGround(biome) {
  const floor = groundY();
  const grad = ctx.createLinearGradient(0, floor, 0, state.height);
  grad.addColorStop(0, biome.ground);
  grad.addColorStop(1, biome.groundDark);
  ctx.fillStyle = grad;
  ctx.fillRect(0, floor, state.width, state.height - floor);

  ctx.strokeStyle = "rgba(255, 250, 240, 0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, floor + 2);
  ctx.lineTo(state.width, floor + 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(20, 24, 17, 0.22)";
  for (let i = 0; i < 24; i += 1) {
    const x = ((i * 84 - state.frame * state.speed * 0.7) % (state.width + 90)) - 20;
    const y = floor + 26 + (i % 4) * 13;
    ctx.fillRect(x, y, 42, 3);
  }
}

function drawDust() {
  state.dust.forEach((particle) => {
    ctx.globalAlpha = Math.max(0, particle.life / particle.max) * 0.45;
    ctx.fillStyle = "#fff0c0";
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function drawObstacles(biome) {
  state.obstacles.forEach((obstacle) => {
    ctx.save();
    ctx.translate(obstacle.x, obstacle.y);
    ctx.fillStyle = biome.obstacle;

    if (obstacle.kind === "arctic") {
      ctx.beginPath();
      ctx.moveTo(obstacle.width * 0.5, 0);
      ctx.lineTo(obstacle.width, obstacle.height);
      ctx.lineTo(0, obstacle.height);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.58)";
      ctx.beginPath();
      ctx.moveTo(obstacle.width * 0.5, 0);
      ctx.lineTo(obstacle.width * 0.7, obstacle.height * 0.38);
      ctx.lineTo(obstacle.width * 0.35, obstacle.height * 0.32);
      ctx.closePath();
      ctx.fill();
    } else if (obstacle.kind === "jungle") {
      roundedRect(0, 0, obstacle.width, obstacle.height, 14);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 250, 240, 0.28)";
      for (let i = 0; i < 3; i += 1) {
        ctx.fillRect(7 + i * 11, 7, 4, obstacle.height - 14);
      }
    } else if (obstacle.kind === "volcanic") {
      roundedRect(0, obstacle.height * 0.18, obstacle.width, obstacle.height * 0.82, 10);
      ctx.fill();
      ctx.fillStyle = "#ffb04a";
      ctx.beginPath();
      ctx.arc(obstacle.width * 0.5, obstacle.height * 0.18, obstacle.width * 0.22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      roundedRect(0, 0, obstacle.width, obstacle.height, 12);
      ctx.fill();
      if (obstacle.height > 52) {
        ctx.fillRect(obstacle.width * 0.52, obstacle.height * 0.24, obstacle.width * 0.55, 10);
        ctx.fillRect(-obstacle.width * 0.25, obstacle.height * 0.42, obstacle.width * 0.55, 10);
      }
    }

    ctx.restore();
  });
}

function drawDino() {
  const spec = currentSpec();
  const color = colorPicker.value;
  const stride = Math.sin(state.frame * 0.32) * (state.dino.grounded ? 9 : 2);
  const squash = state.dino.ducking && state.dino.grounded ? 0.72 : 1;

  ctx.save();
  ctx.translate(state.dino.x, state.dino.y + spec.height * (1 - squash));
  ctx.scale(1, squash);
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.16)";
  ctx.lineWidth = 2;

  if (state.dinoType === "trex") drawTrex(stride);
  if (state.dinoType === "diplo") drawDiplo(stride);
  if (state.dinoType === "tri") drawTriceratops(stride);
  if (state.dinoType === "stego") drawStego(stride);
  if (state.dinoType === "raptor") drawRaptor(stride);
  if (state.dinoType === "bird") drawPterosaur(stride);

  ctx.restore();
}

function drawTrex(stride) {
  ctx.beginPath();
  ctx.moveTo(3, 43);
  ctx.quadraticCurveTo(18, 26, 48, 31);
  ctx.quadraticCurveTo(80, 34, 72, 56);
  ctx.quadraticCurveTo(48, 73, 18, 61);
  ctx.quadraticCurveTo(0, 55, 3, 43);
  ctx.fill();
  ctx.stroke();
  roundedRect(47, 12, 34, 28, 9);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(18, 58, 9, 18 + stride);
  ctx.fillRect(43, 57, 9, 18 - stride);
  ctx.fillRect(60, 41, 18, 6);
  drawEye(69, 21);
}

function drawDiplo(stride) {
  roundedRect(6, 38, 76, 30, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(73, 8, 12, 40);
  roundedRect(75, 0, 31, 15, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(8, 47);
  ctx.quadraticCurveTo(-25, 39, -34, 26);
  ctx.quadraticCurveTo(-15, 57, 10, 55);
  ctx.fill();
  ctx.fillRect(18, 64, 9, 17 + stride);
  ctx.fillRect(60, 64, 9, 17 - stride);
  drawEye(96, 5);
}

function drawTriceratops(stride) {
  roundedRect(8, 34, 62, 33, 16);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(58, 27);
  ctx.lineTo(82, 18);
  ctx.lineTo(78, 48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff0c0";
  ctx.beginPath();
  ctx.moveTo(78, 31);
  ctx.lineTo(97, 27);
  ctx.lineTo(82, 39);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = colorPicker.value;
  ctx.fillRect(21, 63, 9, 15 + stride);
  ctx.fillRect(53, 62, 9, 15 - stride);
  drawEye(72, 30);
}

function drawStego(stride) {
  roundedRect(8, 38, 68, 30, 17);
  ctx.fill();
  ctx.stroke();
  const plates = [
    [18, 36],
    [31, 25],
    [45, 27],
    [59, 35]
  ];
  ctx.fillStyle = "#f0a044";
  plates.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 8, y - 20);
    ctx.lineTo(x + 17, y);
    ctx.closePath();
    ctx.fill();
  });
  ctx.fillStyle = colorPicker.value;
  ctx.beginPath();
  ctx.moveTo(12, 49);
  ctx.quadraticCurveTo(-18, 43, -22, 30);
  ctx.quadraticCurveTo(-13, 58, 13, 57);
  ctx.fill();
  ctx.fillRect(24, 64, 9, 15 + stride);
  ctx.fillRect(56, 63, 9, 15 - stride);
  drawEye(67, 43);
}

function drawRaptor(stride) {
  ctx.beginPath();
  ctx.moveTo(5, 43);
  ctx.quadraticCurveTo(29, 24, 63, 35);
  ctx.quadraticCurveTo(80, 41, 67, 58);
  ctx.quadraticCurveTo(36, 70, 9, 57);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  roundedRect(50, 18, 31, 18, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(28, 57, 8, 17 + stride);
  ctx.fillRect(51, 56, 8, 17 - stride);
  ctx.beginPath();
  ctx.moveTo(12, 44);
  ctx.quadraticCurveTo(-19, 30, -27, 20);
  ctx.quadraticCurveTo(-13, 50, 13, 54);
  ctx.fill();
  drawEye(70, 23);
}

function drawPterosaur(stride) {
  const flap = Math.sin(state.frame * 0.22) * 15;
  roundedRect(33, 33, 39, 18, 10);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(37, 39);
  ctx.lineTo(-4, 18 + flap);
  ctx.lineTo(28, 52);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(66, 39);
  ctx.lineTo(108, 19 - flap);
  ctx.lineTo(75, 52);
  ctx.closePath();
  ctx.fill();
  roundedRect(66, 25, 26, 13, 7);
  ctx.fill();
  ctx.fillStyle = "#fff0c0";
  ctx.beginPath();
  ctx.moveTo(90, 30);
  ctx.lineTo(109, 34);
  ctx.lineTo(90, 38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = colorPicker.value;
  ctx.fillRect(43, 48, 7, 10 + stride * 0.2);
  ctx.fillRect(59, 48, 7, 10 - stride * 0.2);
  drawEye(83, 28);
}

function drawEye(x, y) {
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#111";
  ctx.beginPath();
  ctx.arc(x + 1, y, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = colorPicker.value;
}

function drawImpactVignette() {
  ctx.fillStyle = "rgba(30, 5, 5, 0.28)";
  ctx.fillRect(0, 0, state.width, state.height);
}

function roundedRect(x, y, width, height, radius) {
  const r = Math.min(radius, width * 0.5, height * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

function handleKeydown(event) {
  const playableKeys = ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
  if (playableKeys.includes(event.code)) event.preventDefault();
  state.keys.add(event.code);

  if (event.code === "Space" || event.code === "ArrowUp") jump();
}

function handleKeyup(event) {
  state.keys.delete(event.code);
}

function bindTouchButton(button) {
  const action = button.dataset.action;
  const keyMap = {
    slow: "ArrowLeft",
    fast: "ArrowRight",
    duck: "ArrowDown"
  };

  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    if (action === "jump") jump();
    if (keyMap[action]) state.keys.add(keyMap[action]);
    button.setPointerCapture(event.pointerId);
  });

  button.addEventListener("pointerup", () => {
    if (keyMap[action]) state.keys.delete(keyMap[action]);
  });

  button.addEventListener("pointercancel", () => {
    if (keyMap[action]) state.keys.delete(keyMap[action]);
  });
}

playButton.addEventListener("click", resetGame);
langSelect.addEventListener("change", (event) => setLanguage(event.target.value));
speciesGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dino]");
  if (!button) return;
  state.dinoType = button.dataset.dino;
  document.querySelectorAll(".dino-card").forEach((card) => card.classList.remove("is-active"));
  button.classList.add("is-active");
  clampDinoToGround();
});

document.querySelectorAll(".touch-controls button").forEach(bindTouchButton);
window.addEventListener("keydown", handleKeydown);
window.addEventListener("keyup", handleKeyup);
window.addEventListener("resize", resize);

resize();
setLanguage("fr");
loop();
