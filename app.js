/* ============================================================================
   VOXELCRAFT 3D — To'liq 3D Voxel Sandbox Survival O'yini (Three.js r128)
   ============================================================================ */

// 1. BLOK VA BUYUM TURLARI (ITEMS & BLOCKS)
const ITEMS = {
  grass:       { id: 'grass',       name: 'Grass Block',     block: true,  hardness: 0.6, tool: 'shovel', color: '#559e38', top: '#63b840', side: '#7a5638', icon: '🟩' },
  dirt:        { id: 'dirt',        name: 'Dirt',            block: true,  hardness: 0.5, tool: 'shovel', color: '#7a5638', icon: '🟫' },
  stone:       { id: 'stone',       name: 'Stone',           block: true,  hardness: 1.5, tool: 'pickaxe',color: '#808080', drop: 'cobblestone', icon: '🪨' },
  cobblestone: { id: 'cobblestone', name: 'Cobblestone',     block: true,  hardness: 1.6, tool: 'pickaxe',color: '#6b6b6b', icon: '🧱' },
  sand:        { id: 'sand',        name: 'Sand',            block: true,  hardness: 0.5, tool: 'shovel', color: '#dfd296', icon: '🟨' },
  snow:        { id: 'snow',        name: 'Snow Block',      block: true,  hardness: 0.4, tool: 'shovel', color: '#f2f7fa', icon: '⬜' },
  wood:        { id: 'wood',        name: 'Oak Log',         block: true,  hardness: 1.2, tool: 'axe',    color: '#664928', top: '#a8875a', icon: '🪵' },
  planks:      { id: 'planks',      name: 'Oak Planks',      block: true,  hardness: 1.0, tool: 'axe',    color: '#b8945f', icon: '🟧' },
  leaves:      { id: 'leaves',      name: 'Oak Leaves',      block: true,  hardness: 0.2, tool: 'none',   color: '#347a27', transparent: true, dropChance: 0.35, drop: 'apple', icon: '🌿' },
  water:       { id: 'water',       name: 'Water',           block: true,  hardness: 99,  liquid: true,   color: '#2b65ec', transparent: true, icon: '💧' },
  lava:        { id: 'lava',        name: 'Lava',            block: true,  hardness: 99,  liquid: true,   damage: 4, color: '#ff4500', icon: '🔥' },
  coal_ore:    { id: 'coal_ore',    name: 'Coal Ore',        block: true,  hardness: 2.0, tool: 'pickaxe',color: '#4a4a4a', drop: 'coal', icon: '⚫' },
  iron_ore:    { id: 'iron_ore',    name: 'Iron Ore',        block: true,  hardness: 2.5, tool: 'pickaxe',color: '#9e8b7a', icon: '🟤' },
  diamond_ore: { id: 'diamond_ore', name: 'Diamond Ore',     block: true,  hardness: 3.5, tool: 'pickaxe',color: '#4deeea', drop: 'diamond', icon: '💎' },
  craft_table: { id: 'craft_table', name: 'Crafting Table',  block: true,  hardness: 1.0, tool: 'axe',    color: '#9c6f3e', icon: '🛠️' },
  furnace:     { id: 'furnace',     name: 'Furnace',         block: true,  hardness: 1.8, tool: 'pickaxe',color: '#5c5c5c', icon: '🔥' },
  torch:       { id: 'torch',       name: 'Torch',           block: true,  hardness: 0.1, color: '#ffd700', icon: '🕯️' },

  // Buyumlar, Ovqatlar va Qurollar (Items, Food & Tools)
  stick:       { id: 'stick',       name: 'Stick',           block: false, color: '#8f6938', icon: '🥢' },
  coal:        { id: 'coal',        name: 'Coal',            block: false, color: '#222222', icon: '🪨' },
  iron_ingot:  { id: 'iron_ingot',  name: 'Iron Ingot',      block: false, color: '#d8d8d8', icon: '🥈' },
  diamond:     { id: 'diamond',     name: 'Diamond',         block: false, color: '#4deeea', icon: '💎' },
  apple:       { id: 'apple',       name: 'Apple',           block: false, food: 4, breed: true, color: '#d92626', icon: '🍎' },
  raw_meat:    { id: 'raw_meat',    name: 'Raw Beef',        block: false, food: 3, color: '#c44d4d', icon: '🥩' },
  cooked_meat: { id: 'cooked_meat', name: 'Cooked Steak',    block: false, food: 8, color: '#7a3b1e', icon: '🍖' },

  // Qurollar (Tools)
  wood_pickaxe:  { id: 'wood_pickaxe',  name: 'Wooden Pickaxe',  block: false, toolType: 'pickaxe', speed: 2.5, damage: 3, color: '#b8945f', icon: '⛏️' },
  stone_pickaxe: { id: 'stone_pickaxe', name: 'Stone Pickaxe',   block: false, toolType: 'pickaxe', speed: 4.0, damage: 4, color: '#808080', icon: '⛏️' },
  iron_pickaxe:  { id: 'iron_pickaxe',  name: 'Iron Pickaxe',    block: false, toolType: 'pickaxe', speed: 6.0, damage: 5, color: '#d8d8d8', icon: '⛏️' },
  wood_axe:      { id: 'wood_axe',      name: 'Wooden Axe',      block: false, toolType: 'axe',     speed: 2.5, damage: 4, color: '#b8945f', icon: '🪓' },
  wood_shovel:   { id: 'wood_shovel',   name: 'Wooden Shovel',   block: false, toolType: 'shovel',  speed: 2.5, damage: 2, color: '#b8945f', icon: '🥄' },
  wood_sword:    { id: 'wood_sword',    name: 'Wooden Sword',    block: false, toolType: 'sword',   speed: 1.5, damage: 6, color: '#b8945f', icon: '🗡️' },
  iron_sword:    { id: 'iron_sword',    name: 'Iron Sword',      block: false, toolType: 'sword',   speed: 1.5, damage: 10,color: '#d8d8d8', icon: '⚔️' }
};

// Crafting va Pech (Smelting) retseptlari
const RECIPES = [
  { out: 'planks',        count: 4, req: { wood: 1 },                    label: 'Oak Planks (x4)' },
  { out: 'stick',         count: 4, req: { planks: 2 },                  label: 'Sticks (x4)' },
  { out: 'craft_table',   count: 1, req: { planks: 4 },                  label: 'Crafting Table' },
  { out: 'furnace',       count: 1, req: { cobblestone: 8 },             label: 'Furnace (Pech)' },
  { out: 'torch',         count: 4, req: { coal: 1, stick: 1 },          label: 'Torches (x4)' },
  { out: 'wood_pickaxe',  count: 1, req: { planks: 3, stick: 2 },        label: 'Wooden Pickaxe' },
  { out: 'wood_axe',      count: 1, req: { planks: 3, stick: 2 },        label: 'Wooden Axe' },
  { out: 'wood_shovel',   count: 1, req: { planks: 1, stick: 2 },        label: 'Wooden Shovel' },
  { out: 'wood_sword',    count: 1, req: { planks: 2, stick: 1 },        label: 'Wooden Sword' },
  { out: 'stone_pickaxe', count: 1, req: { cobblestone: 3, stick: 2 },   label: 'Stone Pickaxe' },
  { out: 'iron_ingot',    count: 1, req: { iron_ore: 1, coal: 1 },       label: 'Smelt Iron Ingot (Pech)' },
  { out: 'iron_pickaxe',  count: 1, req: { iron_ingot: 3, stick: 2 },    label: 'Iron Pickaxe' },
  { out: 'iron_sword',    count: 1, req: { iron_ingot: 2, stick: 1 },    label: 'Iron Sword' },
  { out: 'cooked_meat',   count: 1, req: { raw_meat: 1, coal: 1 },       label: 'Cook Steak (Pech)' }
];

// 2. O'YIN HOLATI VA KONSTANTALAR
const CHUNK_SIZE = 12;
const WORLD_HEIGHT = 32;
const WATER_LEVEL = 8;
const RENDER_DISTANCE = 2; // 5x5 chunk atrofda doimiy yuklanadi

const game = {
  started: false,
  paused: false,
  inventoryOpen: false,
  dead: false,
  mode: 'survival', // 'survival' | 'creative'
  seed: 12345,
  timeOfDay: 0.28, // 0..1 (0.25 = tong, 0.5 = tush, 0.75 = shom, 0.0 = yarim tun)
  weather: 'clear', // 'clear' | 'rain' | 'storm'
  cameraMode: 'first', // 'first' | 'third'
  chunks: new Map(),
  modifiedBlocks: new Map(), // "x,y,z" -> blockId | null
  drops: [],
  particles: [],
  mobs: [],
  selectedSlot: 0,
  inventory: new Array(25).fill(null), // 0..8 = Hotbar, 9..24 = Backpack
  breaking: {
    active: false,
    target: null,
    progress: 0
  }
};

// O'yinchi fizikasi va parametrlari
const player = {
  pos: new THREE.Vector3(0, 22, 0),
  vel: new THREE.Vector3(0, 0, 0),
  yaw: 0,
  pitch: 0,
  height: 1.75,
  radius: 0.32,
  onGround: false,
  inWater: false,
  sneaking: false,
  health: 20,
  maxHealth: 20,
  hunger: 20,
  maxHunger: 20,
  hungerTimer: 0,
  hurtCooldown: 0,
  swingAnim: 0
};

const keys = {};

// 3. THREE.JS SAHNA, KAMERA VA YORUG'LIK
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.BasicShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#87ceeb');
scene.fog = new THREE.Fog('#87ceeb', 24, 58);

const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 120);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.58);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xfff5d6, 0.85);
sunLight.position.set(30, 60, 25);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 1024;
sunLight.shadow.mapSize.height = 1024;
scene.add(sunLight);

// 3-chi shaxs ko'rinishi uchun Player Modeli va 1-chi shaxs qo'li
const playerMesh = new THREE.Group();
const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.75, 0.3), new THREE.MeshLambertMaterial({ color: '#00aaaa' }));
pBody.position.y = 1.05;
const pHead = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), new THREE.MeshLambertMaterial({ color: '#e0ac69' }));
pHead.position.y = 1.68;
const pLegL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.68, 0.28), new THREE.MeshLambertMaterial({ color: '#2b3a8c' }));
pLegL.position.set(-0.15, 0.34, 0);
const pLegR = pLegL.clone();
pLegR.position.x = 0.15;
playerMesh.add(pBody, pHead, pLegL, pLegR);
playerMesh.visible = false;
scene.add(playerMesh);

// Birinchi shaxs qo'li / ushlab turilgan blok
const handMesh = new THREE.Mesh(
  new THREE.BoxGeometry(0.24, 0.24, 0.24),
  new THREE.MeshLambertMaterial({ color: '#e0ac69' })
);
handMesh.position.set(0.36, -0.32, -0.55);
camera.add(handMesh);
scene.add(camera);

// Blok nishon ramkasi (Selection Wireframe)
const highlightBox = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.01, 1.01, 1.01)),
  new THREE.LineBasicMaterial({ color: 0x000000 })
);
highlightBox.visible = false;
scene.add(highlightBox);

// Ob-havo zarralari (Yomg'ir / Qor)
const weatherCount = 700;
const weatherGeo = new THREE.BufferGeometry();
const weatherPositions = new Float32Array(weatherCount * 3);
for (let i = 0; i < weatherCount * 3; i += 3) {
  weatherPositions[i] = (Math.random() - 0.5) * 44;
  weatherPositions[i + 1] = Math.random() * 26;
  weatherPositions[i + 2] = (Math.random() - 0.5) * 44;
}
weatherGeo.setAttribute('position', new THREE.BufferAttribute(weatherPositions, 3));
const weatherMat = new THREE.PointsMaterial({ color: 0xaaccff, size: 0.18, transparent: true, opacity: 0.75 });
const weatherSystem = new THREE.Points(weatherGeo, weatherMat);
weatherSystem.visible = false;
scene.add(weatherSystem);

// 4. PIXEL TEXTURA GENERATORI (Minecraft uslubida)
const materialCache = new Map();

function createPixelTexture(hexColor, noiseAmount = 22, isLeaves = false) {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 16;
  const ctx = c.getContext('2d');
  const base = new THREE.Color(hexColor);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (isLeaves && (x + y) % 4 === 0 && Math.random() < 0.35) {
        ctx.fillStyle = '#1d4a15';
      } else {
        const delta = (Math.random() - 0.5) * (noiseAmount / 255);
        const r = Math.min(255, Math.max(0, Math.round((base.r + delta) * 255)));
        const g = Math.min(255, Math.max(0, Math.round((base.g + delta) * 255)));
        const b = Math.min(255, Math.max(0, Math.round((base.b + delta) * 255)));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.fillRect(x, y, 1, 1);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

function getBlockMaterial(blockId) {
  if (materialCache.has(blockId)) return materialCache.get(blockId);
  const def = ITEMS[blockId] || ITEMS.stone;

  if (blockId === 'grass') {
    const topMat = new THREE.MeshLambertMaterial({ map: createPixelTexture(def.top, 26) });
    const botMat = new THREE.MeshLambertMaterial({ map: createPixelTexture(def.side, 24) });
    const sideMat = new THREE.MeshLambertMaterial({ map: createPixelTexture(def.side, 24) });
    const mats = [sideMat, sideMat, topMat, botMat, sideMat, sideMat];
    materialCache.set(blockId, mats);
    return mats;
  }

  const mat = new THREE.MeshLambertMaterial({
    map: createPixelTexture(def.color, 24, blockId === 'leaves'),
    transparent: !!def.transparent,
    opacity: blockId === 'water' ? 0.68 : 1.0
  });
  materialCache.set(blockId, mat);
  return mat;
}

const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

// 5. PROSEDURAL DUNYO VA BIOME GENERATORI
function hash2D(x, z) {
  const n = Math.sin(x * 127.1 + z * 311.7 + game.seed * 0.13) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, z) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const a = hash2D(ix, iz);
  const b = hash2D(ix + 1, iz);
  const c = hash2D(ix, iz + 1);
  const d = hash2D(ix + 1, iz + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function getBiome(wx, wz) {
  const temp = smoothNoise(wx * 0.015 + 100, wz * 0.015 + 100);
  const humid = smoothNoise(wx * 0.015 - 200, wz * 0.015 - 200);
  if (temp < 0.3) return 'Snowy Mountains';
  if (temp > 0.72 && humid < 0.45) return 'Desert';
  if (humid > 0.68) return 'Jungle';
  if (humid > 0.48) return 'Forest';
  return 'Plains';
}

function getTerrainHeight(wx, wz, biome) {
  const base = smoothNoise(wx * 0.04, wz * 0.04) * 9 + smoothNoise(wx * 0.1, wz * 0.1) * 3;
  let extra = 0;
  if (biome === 'Snowy Mountains') extra = smoothNoise(wx * 0.05, wz * 0.05) * 10;
  if (biome === 'Desert') extra = -1.5;
  return Math.max(3, Math.min(WORLD_HEIGHT - 6, Math.floor(6 + base + extra)));
}

function getGeneratedBlock(wx, wy, wz) {
  const key = `${wx},${wy},${wz}`;
  if (game.modifiedBlocks.has(key)) {
    return game.modifiedBlocks.get(key);
  }

  if (wy === 0) return 'stone';

  const biome = getBiome(wx, wz);
  const surfaceY = getTerrainHeight(wx, wz, biome);

  // G'orlar (Caves)
  if (wy > 2 && wy < surfaceY - 2) {
    const caveVal = smoothNoise(wx * 0.14 + wy * 0.2, wz * 0.14 - wy * 0.2);
    if (caveVal > 0.76) {
      return wy <= 3 ? 'lava' : null;
    }
  }

  if (wy < surfaceY) {
    if (wy >= surfaceY - 3) {
      return biome === 'Desert' ? 'sand' : 'dirt';
    }
    // Yer osti rudalari (Coal, Iron, Diamond)
    const oreRoll = hash2D(wx * 3 + wy, wz * 5 - wy);
    if (wy < 6 && oreRoll > 0.965) return 'diamond_ore';
    if (wy < 13 && oreRoll > 0.93) return 'iron_ore';
    if (oreRoll > 0.89) return 'coal_ore';
    return 'stone';
  }

  if (wy === surfaceY) {
    if (wy < WATER_LEVEL) return 'sand';
    if (biome === 'Desert') return 'sand';
    if (biome === 'Snowy Mountains' && wy > 13) return 'snow';
    return 'grass';
  }

  // Suv (Oceans & Lakes)
  if (wy > surfaceY && wy <= WATER_LEVEL) {
    return 'water';
  }

  // Daraxtlar (Forest, Jungle, Plains)
  if (surfaceY >= WATER_LEVEL && biome !== 'Desert') {
    const treeChance = biome === 'Jungle' ? 0.045 : biome === 'Forest' ? 0.03 : 0.008;
    const h = hash2D(wx, wz);
    if (h < treeChance && Math.abs(wx) % 3 !== 0 && Math.abs(wz) % 3 !== 0) {
      const trunkH = biome === 'Jungle' ? 6 : 4;
      if (wy > surfaceY && wy <= surfaceY + trunkH) return 'wood';
      if (wy > surfaceY + trunkH && wy <= surfaceY + trunkH + 2) return 'leaves';
    }
    // Qo'shni kataklardagi daraxt barglari
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        if (dx === 0 && dz === 0) continue;
        const nh = hash2D(wx + dx, wz + dz);
        if (nh < treeChance && Math.abs(wx + dx) % 3 !== 0 && Math.abs(wz + dz) % 3 !== 0) {
          const nSurf = getTerrainHeight(wx + dx, wz + dz, biome);
          const trunkH = biome === 'Jungle' ? 6 : 4;
          if (nSurf >= WATER_LEVEL && wy >= nSurf + trunkH - 1 && wy <= nSurf + trunkH + 1) {
            if (Math.abs(dx) + Math.abs(dz) <= 3) return 'leaves';
          }
        }
      }
    }
  }

  return null;
}

function isBlockSolid(wx, wy, wz) {
  const b = getGeneratedBlock(Math.floor(wx), Math.floor(wy), Math.floor(wz));
  if (!b) return false;
  return !ITEMS[b].liquid;
}

// 6. CHUNK YUKLASH VA RENDER OPTIMIZATSIYASI (Hidden Face Culling)
function buildChunkMesh(cx, cz) {
  const key = `${cx},${cz}`;
  if (game.chunks.has(key)) {
    scene.remove(game.chunks.get(key));
  }

  const group = new THREE.Group();
  const startX = cx * CHUNK_SIZE;
  const startZ = cz * CHUNK_SIZE;

  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let z = 0; z < CHUNK_SIZE; z++) {
      const wx = startX + x;
      const wz = startZ + z;

      for (let wy = 0; wy < WORLD_HEIGHT; wy++) {
        const blockId = getGeneratedBlock(wx, wy, wz);
        if (!blockId) continue;

        // Faqat kamida bitta tomoni ochiq bo'lgan bloklarni chizamiz (FPS optimizatsiyasi)
        const exposed =
          !getGeneratedBlock(wx + 1, wy, wz) ||
          !getGeneratedBlock(wx - 1, wy, wz) ||
          !getGeneratedBlock(wx, wy + 1, wz) ||
          !getGeneratedBlock(wx, wy - 1, wz) ||
          !getGeneratedBlock(wx, wy, wz + 1) ||
          !getGeneratedBlock(wx, wy, wz - 1) ||
          blockId === 'water' || blockId === 'leaves';

        if (!exposed) continue;

        const mesh = new THREE.Mesh(unitBoxGeo, getBlockMaterial(blockId));
        mesh.position.set(wx + 0.5, wy + 0.5, wz + 0.5);
        if (blockId !== 'water') {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
        group.add(mesh);
      }
    }
  }

  scene.add(group);
  game.chunks.set(key, group);
}

function updateChunksAroundPlayer() {
  const pcx = Math.floor(player.pos.x / CHUNK_SIZE);
  const pcz = Math.floor(player.pos.z / CHUNK_SIZE);
  const needed = new Set();

  for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
    for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
      const cx = pcx + dx;
      const cz = pcz + dz;
      const key = `${cx},${cz}`;
      needed.add(key);
      if (!game.chunks.has(key)) {
        buildChunkMesh(cx, cz);
      }
    }
  }

  // Uzoqlashgan chunklarni xotiradan tozalash
  for (const [key, group] of game.chunks.entries()) {
    if (!needed.has(key)) {
      scene.remove(group);
      game.chunks.delete(key);
    }
  }
}

function setWorldBlock(wx, wy, wz, blockId) {
  if (wy < 1 || wy >= WORLD_HEIGHT) return;
  const key = `${wx},${wy},${wz}`;
  game.modifiedBlocks.set(key, blockId);

  const cx = Math.floor(wx / CHUNK_SIZE);
  const cz = Math.floor(wz / CHUNK_SIZE);
  buildChunkMesh(cx, cz);

  // Agar blok chunk chegarasida bo'lsa, qo'shni chunkni ham yangilaymiz
  const lx = ((wx % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
  const lz = ((wz % CHUNK_SIZE) + CHUNK_SIZE) % CHUNK_SIZE;
  if (lx === 0) buildChunkMesh(cx - 1, cz);
  if (lx === CHUNK_SIZE - 1) buildChunkMesh(cx + 1, cz);
  if (lz === 0) buildChunkMesh(cx, cz - 1);
  if (lz === CHUNK_SIZE - 1) buildChunkMesh(cx, cz + 1);
}

// 7. RAYCASTING (Blokni ko'z bilan nishonga olish)
function raycastBlock(maxDist = 5.5) {
  const dir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  const origin = new THREE.Vector3(player.pos.x, player.pos.y + (player.sneaking ? 1.35 : 1.62), player.pos.z);

  let prevX = Math.floor(origin.x);
  let prevY = Math.floor(origin.y);
  let prevZ = Math.floor(origin.z);

  for (let d = 0.1; d <= maxDist; d += 0.06) {
    const p = origin.clone().addScaledVector(dir, d);
    const bx = Math.floor(p.x);
    const by = Math.floor(p.y);
    const bz = Math.floor(p.z);

    const blockId = getGeneratedBlock(bx, by, bz);
    if (blockId && !ITEMS[blockId].liquid) {
      return {
        x: bx, y: by, z: bz,
        blockId,
        placeX: prevX, placeY: prevY, placeZ: prevZ
      };
    }
    prevX = bx;
    prevY = by;
    prevZ = bz;
  }
  return null;
}

// 8. PARTICLE EFFEKTLAR VA YERGA TUSHGAN BUYUMLAR (DROPS)
function spawnBreakParticles(wx, wy, wz, colorHex) {
  const mat = new THREE.MeshBasicMaterial({ color: colorHex });
  const geo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  for (let i = 0; i < 12; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(wx + 0.5 + (Math.random() - 0.5) * 0.6, wy + 0.5 + (Math.random() - 0.5) * 0.6, wz + 0.5 + (Math.random() - 0.5) * 0.6);
    scene.add(m);
    game.particles.push({
      mesh: m,
      vel: new THREE.Vector3((Math.random() - 0.5) * 3.5, Math.random() * 3.5, (Math.random() - 0.5) * 3.5),
      life: 0.55
    });
  }
}

function spawnDrop(x, y, z, itemId, count = 1) {
  const def = ITEMS[itemId];
  if (!def) return;
  const mat = new THREE.MeshLambertMaterial({ color: def.color });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), mat);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  game.drops.push({ mesh, itemId, count, bob: Math.random() * Math.PI * 2 });
}

function addItemToInventory(itemId, count = 1) {
  // Avval bor stacklarga qo'shamiz
  for (let i = 0; i < game.inventory.length; i++) {
    if (game.inventory[i] && game.inventory[i].id === itemId && game.inventory[i].count < 64) {
      const add = Math.min(64 - game.inventory[i].count, count);
      game.inventory[i].count += add;
      count -= add;
      if (count <= 0) {
        updateHUD();
        return true;
      }
    }
  }
  // Bo'sh slotga qo'yamiz
  for (let i = 0; i < game.inventory.length; i++) {
    if (!game.inventory[i]) {
      game.inventory[i] = { id: itemId, count };
      updateHUD();
      return true;
    }
  }
  return false;
}

// 9. MOBLAR (Zombies, Skeletons, Spiders, Creepers, Cows, Pigs, Sheep, Chickens)
const MOB_TYPES = {
  zombie:   { name: 'Zombie',   hostile: true,  hp: 20, speed: 2.3, color: '#3b7a3b', headColor: '#4c994c', h: 1.8, w: 0.6, drop: 'raw_meat' },
  skeleton: { name: 'Skeleton', hostile: true,  hp: 18, speed: 2.5, color: '#d4d4d4', headColor: '#e6e6e6', h: 1.8, w: 0.55, drop: 'stick' },
  spider:   { name: 'Spider',   hostile: true,  hp: 16, speed: 3.1, color: '#2b2222', headColor: '#8a1111', h: 0.7, w: 0.9, drop: 'stick' },
  creeper:  { name: 'Creeper',  hostile: true,  hp: 20, speed: 2.4, color: '#36b536', headColor: '#44d644', h: 1.7, w: 0.6, drop: 'coal', explodes: true },
  cow:      { name: 'Cow',      hostile: false, hp: 10, speed: 1.4, color: '#5c3c24', headColor: '#e0d5c8', h: 1.1, w: 0.8, drop: 'raw_meat' },
  pig:      { name: 'Pig',      hostile: false, hp: 10, speed: 1.5, color: '#f29eb3', headColor: '#ffadc2', h: 0.85,w: 0.75,drop: 'raw_meat' },
  sheep:    { name: 'Sheep',    hostile: false, hp: 8,  speed: 1.4, color: '#f5f5f5', headColor: '#d9c2a3', h: 1.0, w: 0.75,drop: 'raw_meat' },
  chicken:  { name: 'Chicken',  hostile: false, hp: 4,  speed: 1.8, color: '#ffffff', headColor: '#ff4444', h: 0.6, w: 0.45,drop: 'raw_meat' }
};

function spawnMob(typeKey, x, y, z) {
  const def = MOB_TYPES[typeKey];
  if (!def) return;
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshLambertMaterial({ color: def.color });
  const headMat = new THREE.MeshLambertMaterial({ color: def.headColor });

  const body = new THREE.Mesh(new THREE.BoxGeometry(def.w, def.h * 0.6, def.w * 1.1), bodyMat);
  body.position.y = def.h * 0.45;
  body.castShadow = true;

  const head = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.75, def.w * 0.75, def.w * 0.75), headMat);
  head.position.set(0, def.hostile ? def.h * 0.85 : def.h * 0.65, def.hostile ? 0 : def.w * 0.6);
  head.castShadow = true;

  group.add(body, head);
  group.position.set(x, y, z);
  scene.add(group);

  game.mobs.push({
    type: typeKey,
    def,
    mesh: group,
    pos: new THREE.Vector3(x, y, z),
    vel: new THREE.Vector3(0, 0, 0),
    hp: def.hp,
    dirAngle: Math.random() * Math.PI * 2,
    aiTimer: 1 + Math.random() * 2,
    attackCooldown: 0,
    fuseTimer: 0
  });
}

function manageMobs(dt) {
  // O'yinchi atrofida moblar sonini saqlab turish
  if (game.mobs.length < 12 && Math.random() < 0.03) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 12 + Math.random() * 14;
    const mx = Math.floor(player.pos.x + Math.cos(angle) * dist);
    const mz = Math.floor(player.pos.z + Math.sin(angle) * dist);
    const biome = getBiome(mx, mz);
    const my = getTerrainHeight(mx, mz, biome) + 1;

    if (my > WATER_LEVEL) {
      const isNight = game.timeOfDay > 0.76 || game.timeOfDay < 0.22;
      const pool = isNight
        ? ['zombie', 'skeleton', 'spider', 'creeper']
        : ['cow', 'pig', 'sheep', 'chicken'];
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      spawnMob(chosen, mx + 0.5, my, mz + 0.5);
    }
  }

  for (let i = game.mobs.length - 1; i >= 0; i--) {
    const m = game.mobs[i];
    const distToPlayer = m.pos.distanceTo(player.pos);

    // Juda uzoq moblarni o'chirish
    if (distToPlayer > 48) {
      scene.remove(m.mesh);
      game.mobs.splice(i, 1);
      continue;
    }

    m.attackCooldown = Math.max(0, m.attackCooldown - dt);
    m.aiTimer -= dt;

    // AI Harakati
    if (m.def.hostile && game.mode === 'survival' && distToPlayer < 16) {
      const dx = player.pos.x - m.pos.x;
      const dz = player.pos.z - m.pos.z;
      m.dirAngle = Math.atan2(dx, dz);

      // Creeper portlashi
      if (m.def.explodes && distToPlayer < 2.6) {
        m.fuseTimer += dt;
        m.mesh.scale.setScalar(1 + Math.sin(m.fuseTimer * 25) * 0.15);
        if (m.fuseTimer >= 1.4) {
          spawnBreakParticles(m.pos.x, m.pos.y, m.pos.z, '#55ff55');
          damagePlayer(8);
          for (let bx = -1; bx <= 1; bx++) {
            for (let bz = -1; bz <= 1; bz++) {
              setWorldBlock(Math.floor(m.pos.x) + bx, Math.floor(m.pos.y), Math.floor(m.pos.z) + bz, null);
            }
          }
          scene.remove(m.mesh);
          game.mobs.splice(i, 1);
          showToast('Creeper portladi!');
          continue;
        }
      } else {
        m.fuseTimer = 0;
        m.mesh.scale.setScalar(1);
        if (distToPlayer < 1.6 && m.attackCooldown <= 0) {
          damagePlayer(3);
          m.attackCooldown = 1.2;
        }
      }
    } else {
      if (m.aiTimer <= 0) {
        m.dirAngle += (Math.random() - 0.5) * 2.5;
        m.aiTimer = 2 + Math.random() * 3;
      }
    }

    // Mob tezligi va sakrashi
    const moveSpeed = (m.def.hostile && distToPlayer < 16 && game.mode === 'survival') ? m.def.speed : m.def.speed * 0.45;
    const vx = Math.sin(m.dirAngle) * moveSpeed;
    const vz = Math.cos(m.dirAngle) * moveSpeed;

    // Gravitatsiya
    m.vel.y -= 22 * dt;
    m.pos.y += m.vel.y * dt;

    const footY = Math.floor(m.pos.y);
    if (isBlockSolid(m.pos.x, footY, m.pos.z)) {
      m.pos.y = footY + 1;
      m.vel.y = 0;
    }

    // Oldinda to'siq bo'lsa sakraydi
    const nextX = m.pos.x + vx * dt;
    const nextZ = m.pos.z + vz * dt;
    if (isBlockSolid(nextX, Math.floor(m.pos.y + 0.2), nextZ)) {
      if (m.vel.y === 0) m.vel.y = 7.2;
    } else {
      m.pos.x = nextX;
      m.pos.z = nextZ;
    }

    m.mesh.position.copy(m.pos);
    m.mesh.rotation.y = m.dirAngle;
  }
}

// 10. O'YINCHI FIZIKASI VA TO'QNASHUV (COLLISION DETECTION)
function checkPlayerCollision(nx, ny, nz) {
  const r = player.radius;
  const h = player.sneaking ? 1.45 : player.height;
  for (let y = Math.floor(ny); y <= Math.floor(ny + h - 0.05); y++) {
    for (let x = Math.floor(nx - r); x <= Math.floor(nx + r); x++) {
      for (let z = Math.floor(nz - r); z <= Math.floor(nz + r); z++) {
        if (isBlockSolid(x, y, z)) return true;
      }
    }
  }
  return false;
}

function updatePlayerPhysics(dt) {
  player.hurtCooldown = Math.max(0, player.hurtCooldown - dt);
  player.sneaking = !!keys['ShiftLeft'] || !!keys['ShiftRight'];

  // Yo'nalish vektorlari
  const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  const move = new THREE.Vector3();

  if (keys['KeyW']) move.add(forward);
  if (keys['KeyS']) move.sub(forward);
  if (keys['KeyD']) move.add(right);
  if (keys['KeyA']) move.sub(right);
  if (move.lengthSq() > 0) move.normalize();

  const currentBlock = getGeneratedBlock(Math.floor(player.pos.x), Math.floor(player.pos.y + 0.3), Math.floor(player.pos.z));
  player.inWater = currentBlock === 'water';

  if (currentBlock === 'lava' && game.mode === 'survival') {
    damagePlayer(4);
  }

  let speed = player.sneaking ? 2.4 : 5.2;
  if (game.mode === 'creative' && keys['ControlLeft']) speed = 10.5;

  player.vel.x = move.x * speed;
  player.vel.z = move.z * speed;

  // Sakrash va Gravitatsiya
  if (player.inWater) {
    player.vel.y -= 7 * dt;
    if (keys['Space']) player.vel.y = 4.2;
  } else {
    player.vel.y -= 24 * dt;
    if (keys['Space'] && player.onGround) {
      player.vel.y = 8.4;
      player.onGround = false;
    }
  }

  // X o'qi bo'yicha harakat + Sneak chetdan yiqilmaslik himoyasi
  const nextX = player.pos.x + player.vel.x * dt;
  if (!checkPlayerCollision(nextX, player.pos.y, player.pos.z)) {
    if (!player.sneaking || !player.onGround || isBlockSolid(nextX, player.pos.y - 0.2, player.pos.z)) {
      player.pos.x = nextX;
    }
  }

  // Z o'qi bo'yicha harakat
  const nextZ = player.pos.z + player.vel.z * dt;
  if (!checkPlayerCollision(player.pos.x, player.pos.y, nextZ)) {
    if (!player.sneaking || !player.onGround || isBlockSolid(player.pos.x, player.pos.y - 0.2, nextZ)) {
      player.pos.z = nextZ;
    }
  }

  // Y o'qi bo'yicha harakat va yiqilish zarari (Fall Damage)
  const prevVelY = player.vel.y;
  const nextY = player.pos.y + player.vel.y * dt;
  if (!checkPlayerCollision(player.pos.x, nextY, player.pos.z)) {
    player.pos.y = nextY;
    player.onGround = false;
  } else {
    if (prevVelY < -14.5 && game.mode === 'survival' && !player.inWater) {
      const dmg = Math.floor((-prevVelY - 13) * 1.2);
      if (dmg > 0) damagePlayer(dmg);
    }
    if (player.vel.y < 0) player.onGround = true;
    player.vel.y = 0;
  }

  // Ochlik va Jon tiklanishi (Survival)
  if (game.mode === 'survival') {
    player.hungerTimer += dt;
    if (player.hungerTimer >= 16) {
      player.hungerTimer = 0;
      if (player.hunger > 0) {
        player.hunger = Math.max(0, player.hunger - 1);
      } else {
        damagePlayer(1);
      }
      if (player.hunger >= 18 && player.health < player.maxHealth) {
        player.health = Math.min(player.maxHealth, player.health + 1);
      }
      updateHUD();
    }
  }

  // Kamera joylashuvi (1st Person / 3rd Person)
  const eyeHeight = player.sneaking ? 1.35 : 1.62;
  const headPos = new THREE.Vector3(player.pos.x, player.pos.y + eyeHeight, player.pos.z);

  if (game.cameraMode === 'first') {
    playerMesh.visible = false;
    handMesh.visible = true;
    camera.position.copy(headPos);
  } else {
    playerMesh.visible = true;
    handMesh.visible = false;
    playerMesh.position.copy(player.pos);
    playerMesh.rotation.y = player.yaw + Math.PI;
    const camOffset = new THREE.Vector3(0, 0.8, 3.8).applyEuler(new THREE.Euler(player.pitch * 0.5, player.yaw, 0, 'YXZ'));
    camera.position.copy(headPos).add(camOffset);
  }
  camera.rotation.order = 'YXZ';
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch;

  // Qo'l animatsiyasi
  if (player.swingAnim > 0) {
    player.swingAnim = Math.max(0, player.swingAnim - dt * 5);
    handMesh.rotation.x = -Math.sin(player.swingAnim * Math.PI) * 1.1;
  } else {
    handMesh.rotation.x = 0;
  }
}

function damagePlayer(amount) {
  if (game.mode === 'creative' || player.hurtCooldown > 0 || game.dead) return;
  player.health = Math.max(0, player.health - amount);
  player.hurtCooldown = 0.6;
  updateHUD();
  if (player.health <= 0) {
    game.dead = true;
    document.exitPointerLock();
    document.getElementById('death-screen').classList.remove('hidden');
  }
}

// 11. BLOK BUZISH, QO'YISH VA MOBLAR BILAN O'ZARO TA'SIR
function handleLeftClick() {
  if (!game.started || game.paused || game.inventoryOpen || game.dead) return;
  player.swingAnim = 1;

  // 1) Avval mobga urishni tekshiramiz
  const dir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
  const eye = new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z);
  const held = game.inventory[game.selectedSlot];
  const heldDef = held ? ITEMS[held.id] : null;
  const attackDmg = heldDef && heldDef.damage ? heldDef.damage : 2;

  for (let i = game.mobs.length - 1; i >= 0; i--) {
    const m = game.mobs[i];
    const toMob = m.pos.clone().add(new THREE.Vector3(0, m.def.h * 0.5, 0)).sub(eye);
    if (toMob.length() < 3.6 && toMob.normalize().dot(dir) > 0.85) {
      m.hp -= attackDmg;
      m.vel.y = 4.5;
      spawnBreakParticles(m.pos.x, m.pos.y + 0.5, m.pos.z, '#ff3333');
      if (m.hp <= 0) {
        spawnDrop(m.pos.x, m.pos.y + 0.5, m.pos.z, m.def.drop, 1);
        scene.remove(m.mesh);
        game.mobs.splice(i, 1);
        showToast(`${m.def.name} mag'lub etildi!`);
      }
      return;
    }
  }

  // 2) Blok buzishni boshlaymiz
  game.breaking.active = true;
}

function updateBlockBreaking(dt) {
  const hit = raycastBlock();
  if (hit) {
    highlightBox.visible = true;
    highlightBox.position.set(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5);
  } else {
    highlightBox.visible = false;
  }

  if (!game.breaking.active || !hit) {
    game.breaking.progress = 0;
    game.breaking.target = null;
    highlightBox.scale.setScalar(1);
    return;
  }

  const targetKey = `${hit.x},${hit.y},${hit.z}`;
  if (game.breaking.target !== targetKey) {
    game.breaking.target = targetKey;
    game.breaking.progress = 0;
  }

  const blockDef = ITEMS[hit.blockId];
  const held = game.inventory[game.selectedSlot];
  const heldDef = held ? ITEMS[held.id] : null;

  let speedMult = 1.0;
  if (heldDef && heldDef.toolType === blockDef.tool) {
    speedMult = heldDef.speed || 2.5;
  }

  const breakTime = game.mode === 'creative' ? 0.05 : (blockDef.hardness / speedMult);
  game.breaking.progress += dt;
  player.swingAnim = 0.8;

  // Buzilish animatsiyasi (blok kichrayib tebranadi)
  const ratio = Math.min(1, game.breaking.progress / breakTime);
  highlightBox.scale.setScalar(1 - ratio * 0.14);

  if (game.breaking.progress >= breakTime) {
    spawnBreakParticles(hit.x, hit.y, hit.z, blockDef.color);
    setWorldBlock(hit.x, hit.y, hit.z, null);

    if (game.mode === 'survival') {
      if (blockDef.dropChance) {
        if (Math.random() < blockDef.dropChance) spawnDrop(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5, blockDef.drop, 1);
      } else {
        const dropId = blockDef.drop || hit.blockId;
        spawnDrop(hit.x + 0.5, hit.y + 0.5, hit.z + 0.5, dropId, 1);
      }
    }

    game.breaking.progress = 0;
    game.breaking.target = null;
  }
}

function handleRightClick() {
  if (!game.started || game.paused || game.inventoryOpen || game.dead) return;
  player.swingAnim = 1;

  const held = game.inventory[game.selectedSlot];
  const heldDef = held ? ITEMS[held.id] : null;

  // 1) Hayvonlarni ovqatlantirish va ko'paytirish (Breeding)
  if (heldDef && (heldDef.breed || heldDef.id === 'grass')) {
    const dir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(player.pitch, player.yaw, 0, 'YXZ'));
    const eye = new THREE.Vector3(player.pos.x, player.pos.y + 1.5, player.pos.z);
    for (const m of game.mobs) {
      if (!m.def.hostile) {
        const toMob = m.pos.clone().sub(eye);
        if (toMob.length() < 3.6 && toMob.normalize().dot(dir) > 0.85) {
          if (game.mode === 'survival') {
            held.count--;
            if (held.count <= 0) game.inventory[game.selectedSlot] = null;
          }
          spawnBreakParticles(m.pos.x, m.pos.y + 0.8, m.pos.z, '#ff55aa');
          spawnMob(m.type, m.pos.x + 0.6, m.pos.y, m.pos.z + 0.6);
          showToast(`Yangi ${m.def.name} tug'ildi! ❤️`);
          updateHUD();
          return;
        }
      }
    }
  }

  // 2) Ovqatlanish (Food system)
  if (heldDef && heldDef.food && player.hunger < player.maxHunger && game.mode === 'survival') {
    player.hunger = Math.min(player.maxHunger, player.hunger + heldDef.food);
    player.health = Math.min(player.maxHealth, player.health + 2);
    held.count--;
    if (held.count <= 0) game.inventory[game.selectedSlot] = null;
    showToast(`${heldDef.name} yeyildi (+${heldDef.food} ochlik)`);
    updateHUD();
    return;
  }

  // 3) Crafting Table yoki Furnace blokini bosish
  const hit = raycastBlock();
  if (hit && (hit.blockId === 'craft_table' || hit.blockId === 'furnace')) {
    toggleInventory(true);
    return;
  }

  // 4) Blok qo'yish
  if (hit && heldDef && heldDef.block) {
    // O'yinchi turgan joyga blok qo'yib qolmaslik tekshiruvi
    const px = Math.floor(player.pos.x);
    const py1 = Math.floor(player.pos.y);
    const py2 = Math.floor(player.pos.y + 1);
    const pz = Math.floor(player.pos.z);
    if (hit.placeX === px && hit.placeZ === pz && (hit.placeY === py1 || hit.placeY === py2)) {
      return;
    }

    setWorldBlock(hit.placeX, hit.placeY, hit.placeZ, held.id);
    if (game.mode === 'survival') {
      held.count--;
      if (held.count <= 0) game.inventory[game.selectedSlot] = null;
      updateHUD();
    }
  }
}

// 12. KUN/TUN SIKLI VA DINAMIK OB-HAVO
function updateEnvironment(dt) {
  game.timeOfDay = (game.timeOfDay + dt * 0.0045) % 1;
  const sunAngle = game.timeOfDay * Math.PI * 2;
  const dayFactor = Math.max(0.12, Math.sin(sunAngle) * 0.5 + 0.5);

  sunLight.position.set(Math.cos(sunAngle) * 45, Math.sin(sunAngle) * 55, 25);
  sunLight.intensity = dayFactor * 0.9;
  ambientLight.intensity = 0.22 + dayFactor * 0.45;

  const skyColor = new THREE.Color();
  if (game.weather === 'storm') {
    skyColor.set('#2b333d');
  } else if (game.weather === 'rain') {
    skyColor.set('#556b7d');
  } else {
    skyColor.lerpColors(new THREE.Color('#090d1a'), new THREE.Color('#87ceeb'), dayFactor);
  }
  scene.background.copy(skyColor);
  scene.fog.color.copy(skyColor);

  // Yomg'ir / Qor animatsiyasi
  const biome = getBiome(Math.floor(player.pos.x), Math.floor(player.pos.z));
  if (game.weather === 'clear') {
    weatherSystem.visible = false;
  } else {
    weatherSystem.visible = true;
    weatherMat.color.set(biome === 'Snowy Mountains' ? '#ffffff' : '#88bbff');
    weatherMat.size = biome === 'Snowy Mountains' ? 0.24 : 0.16;

    const posArr = weatherGeo.attributes.position.array;
    const fallSpeed = biome === 'Snowy Mountains' ? 4 : 16;
    for (let i = 0; i < posArr.length; i += 3) {
      posArr[i + 1] -= fallSpeed * dt;
      if (posArr[i + 1] < 0) posArr[i + 1] = 24;
    }
    weatherGeo.attributes.position.needsUpdate = true;
    weatherSystem.position.set(player.pos.x, player.pos.y - 4, player.pos.z);

    // Momaqaldiroq chaqnashi (Storm)
    if (game.weather === 'storm' && Math.random() < 0.004) {
      ambientLight.intensity = 2.2;
    }
  }
}

// 13. HUD, INVENTAR VA CRAFTING UI
function showToast(text) {
  const el = document.getElementById('toast-msg');
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 2400);
}

function updateHUD() {
  // Health & Hunger ikonkalari
  const healthBar = document.getElementById('health-bar');
  const hungerBar = document.getElementById('hunger-bar');
  if (game.mode === 'creative') {
    healthBar.innerHTML = '<span style="color:#55ff55">CREATIVE MODE (Cheksiz Jon)</span>';
    hungerBar.innerHTML = '';
  } else {
    const hearts = Math.ceil(player.health / 2);
    const foods = Math.ceil(player.hunger / 2);
    healthBar.textContent = '❤️'.repeat(hearts) + '🖤'.repeat(Math.max(0, 10 - hearts));
    hungerBar.textContent = '🍖'.repeat(foods) + '🦴'.repeat(Math.max(0, 10 - foods));
  }

  // Hotbar
  const hotbar = document.getElementById('hotbar');
  hotbar.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const item = game.inventory[i];
    const def = item ? ITEMS[item.id] : null;
    const slot = document.createElement('div');
    slot.className = 'slot' + (i === game.selectedSlot ? ' selected' : '');
    slot.innerHTML = `
      <span class="slot-key">${i + 1}</span>
      ${def ? `<div class="slot-icon" style="background:${def.color}">${def.icon}</div>` : ''}
      ${item && item.count > 1 ? `<span class="slot-count">${item.count}</span>` : ''}
    `;
    slot.onclick = () => {
      game.selectedSlot = i;
      updateHUD();
    };
    hotbar.appendChild(slot);
  }

  const activeItem = game.inventory[game.selectedSlot];
  document.getElementById('selected-item-name').textContent = activeItem ? ITEMS[activeItem.id].name : '';

  // Qo'ldagi blok rangini yangilash
  if (activeItem) {
    handMesh.material.color.set(ITEMS[activeItem.id].color);
    handMesh.scale.set(1, 1, 1);
  } else {
    handMesh.material.color.set('#e0ac69');
    handMesh.scale.set(0.75, 0.75, 1.4);
  }
}

function renderInventoryModal() {
  const grid = document.getElementById('inventory-grid');
  grid.innerHTML = '';

  for (let i = 0; i < game.inventory.length; i++) {
    const item = game.inventory[i];
    const def = item ? ITEMS[item.id] : null;
    const slot = document.createElement('div');
    slot.className = 'slot' + (i === game.selectedSlot ? ' selected' : '');
    slot.title = def ? `${def.name} (${item.count})` : 'Bo\'sh slot';
    slot.innerHTML = `
      ${def ? `<div class="slot-icon" style="background:${def.color}">${def.icon}</div>` : ''}
      ${item && item.count > 1 ? `<span class="slot-count">${item.count}</span>` : ''}
    `;
    slot.onclick = () => {
      // Bosilgan buyumni aktiv Hotbar sloti bilan almashtirish
      const temp = game.inventory[game.selectedSlot];
      game.inventory[game.selectedSlot] = game.inventory[i];
      game.inventory[i] = temp;
      renderInventoryModal();
      updateHUD();
    };
    grid.appendChild(slot);
  }

  // Crafting retseptlari
  const craftList = document.getElementById('crafting-list');
  craftList.innerHTML = '';

  const counts = {};
  for (const it of game.inventory) {
    if (it) counts[it.id] = (counts[it.id] || 0) + it.count;
  }

  for (const rec of RECIPES) {
    const canCraft = game.mode === 'creative' || Object.entries(rec.req).every(([k, v]) => (counts[k] || 0) >= v);
    const reqText = Object.entries(rec.req).map(([k, v]) => `${ITEMS[k].name} x${v}`).join(', ');

    const row = document.createElement('div');
    row.className = 'craft-item' + (canCraft ? '' : ' disabled');
    row.innerHTML = `
      <div class="craft-info">
        <span class="craft-title">${ITEMS[rec.out].icon} ${rec.label}</span>
        <span class="craft-req">Kerak: ${reqText}</span>
      </div>
      <b>${canCraft ? '[YASASH]' : 'Kam'}</b>
    `;
    row.onclick = () => {
      if (!canCraft) return;
      if (game.mode === 'survival') {
        for (const [k, needed] of Object.entries(rec.req)) {
          let rem = needed;
          for (let i = 0; i < game.inventory.length && rem > 0; i++) {
            if (game.inventory[i] && game.inventory[i].id === k) {
              const take = Math.min(game.inventory[i].count, rem);
              game.inventory[i].count -= take;
              rem -= take;
              if (game.inventory[i].count <= 0) game.inventory[i] = null;
            }
          }
        }
      }
      addItemToInventory(rec.out, rec.count);
      showToast(`${ITEMS[rec.out].name} yasaldi!`);
      renderInventoryModal();
      updateHUD();
    };
    craftList.appendChild(row);
  }
}

function toggleInventory(forceState) {
  game.inventoryOpen = typeof forceState === 'boolean' ? forceState : !game.inventoryOpen;
  const modal = document.getElementById('inventory-modal');
  if (game.inventoryOpen) {
    document.exitPointerLock();
    renderInventoryModal();
    modal.classList.remove('hidden');
  } else {
    modal.classList.add('hidden');
    canvas.requestPointerLock();
  }
}

// 14. DUNYONI SAQLASH VA YUKLASH (SAVE & LOAD)
function saveWorld() {
  const data = {
    seed: game.seed,
    mode: game.mode,
    timeOfDay: game.timeOfDay,
    weather: game.weather,
    player: {
      pos: [player.pos.x, player.pos.y, player.pos.z],
      yaw: player.yaw,
      pitch: player.pitch,
      health: player.health,
      hunger: player.hunger
    },
    inventory: game.inventory,
    modifiedBlocks: Array.from(game.modifiedBlocks.entries())
  };
  localStorage.setItem('voxelcraft_save_v1', JSON.stringify(data));
  document.getElementById('save-status-msg').textContent = 'Dunyo muvaffaqiyatli saqlandi!';
  showToast('Dunyo saqlandi!');
}

function loadSavedWorld() {
  const raw = localStorage.getItem('voxelcraft_save_v1');
  if (!raw) {
    alert('Saqlangan dunyo topilmadi!');
    return;
  }
  const data = JSON.parse(raw);
  startNewWorld(data.seed, data.mode, data);
}

function startNewWorld(customSeed, mode, savedData = null) {
  // Eski chunk va moblarni tozalash
  for (const g of game.chunks.values()) scene.remove(g);
  game.chunks.clear();
  for (const m of game.mobs) scene.remove(m.mesh);
  game.mobs = [];
  for (const d of game.drops) scene.remove(d.mesh);
  game.drops = [];
  game.modifiedBlocks.clear();

  game.mode = mode;
  game.seed = customSeed || Math.floor(Math.random() * 999999);
  game.dead = false;
  game.paused = false;
  game.inventoryOpen = false;

  if (savedData) {
    game.timeOfDay = savedData.timeOfDay;
    game.weather = savedData.weather;
    game.inventory = savedData.inventory;
    game.modifiedBlocks = new Map(savedData.modifiedBlocks);
    player.pos.set(...savedData.player.pos);
    player.yaw = savedData.player.yaw;
    player.pitch = savedData.player.pitch;
    player.health = savedData.player.health;
    player.hunger = savedData.player.hunger;
  } else {
    const startBiome = getBiome(0, 0);
    const spawnY = getTerrainHeight(0, 0, startBiome) + 2;
    player.pos.set(0.5, spawnY, 0.5);
    player.vel.set(0, 0, 0);
    player.health = 20;
    player.hunger = 20;
    game.inventory = new Array(25).fill(null);

    if (mode === 'creative') {
      const creativeItems = ['grass', 'dirt', 'stone', 'wood', 'planks', 'sand', 'water', 'lava', 'diamond_ore'];
      creativeItems.forEach((id, idx) => game.inventory[idx] = { id, count: 64 });
    } else {
      game.inventory[0] = { id: 'wood_pickaxe', count: 1 };
      game.inventory[1] = { id: 'wood_axe', count: 1 };
      game.inventory[2] = { id: 'wood_sword', count: 1 };
      game.inventory[3] = { id: 'apple', count: 5 };
      game.inventory[4] = { id: 'planks', count: 16 };
    }
  }

  document.getElementById('main-menu').classList.add('hidden');
  document.getElementById('pause-menu').classList.add('hidden');
  document.getElementById('death-screen').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');

  game.started = true;
  updateChunksAroundPlayer();
  updateHUD();
  canvas.requestPointerLock();
}

// 15. ASOSIY O'YIN TSIKLI (GAME LOOP)
let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (game.started && !game.paused && !game.inventoryOpen && !game.dead) {
    updatePlayerPhysics(dt);
    updateChunksAroundPlayer();
    updateBlockBreaking(dt);
    manageMobs(dt);
    updateEnvironment(dt);

    // Yerga tushgan buyumlarni yig'ish (Drops)
    for (let i = game.drops.length - 1; i >= 0; i--) {
      const d = game.drops[i];
      d.bob += dt * 4;
      d.mesh.rotation.y += dt * 2;
      d.mesh.position.y += Math.sin(d.bob) * 0.004;

      if (d.mesh.position.distanceTo(player.pos.clone().add(new THREE.Vector3(0, 0.8, 0))) < 1.5) {
        if (addItemToInventory(d.itemId, d.count)) {
          scene.remove(d.mesh);
          game.drops.splice(i, 1);
        }
      }
    }

    // Zarralar (Particles)
    for (let i = game.particles.length - 1; i >= 0; i--) {
      const p = game.particles[i];
      p.life -= dt;
      p.vel.y -= 12 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.life <= 0) {
        scene.remove(p.mesh);
        game.particles.splice(i, 1);
      }
    }

    // HUD matnlarini yangilash
    const px = Math.floor(player.pos.x);
    const py = Math.floor(player.pos.y);
    const pz = Math.floor(player.pos.z);
    const biome = getBiome(px, pz);
    const hours = Math.floor(game.timeOfDay * 24).toString().padStart(2, '0');
    const mins = Math.floor((game.timeOfDay * 24 * 60) % 60).toString().padStart(2, '0');
    const period = (game.timeOfDay > 0.23 && game.timeOfDay < 0.76) ? 'Day' : 'Night';

    document.getElementById('hud-coords').textContent = `XYZ: ${px} / ${py} / ${pz}`;
    document.getElementById('hud-biome').textContent = `Biome: ${biome}`;
    document.getElementById('hud-time').textContent = `Time: ${period} (${hours}:${mins}) | Weather: ${game.weather.toUpperCase()}`;
    document.getElementById('hud-mode').textContent = `Mode: ${game.mode.toUpperCase()} | Camera: ${game.cameraMode === 'first' ? '1st Person' : '3rd Person'}`;
  }

  renderer.render(scene, camera);
}

// 16. TUGMALAR VA SICHQONCHA BOSHQARUVI (EVENT LISTENERS)
let selectedMenuMode = 'survival';

document.getElementById('btn-mode-survival').onclick = (e) => {
  selectedMenuMode = 'survival';
  e.target.classList.add('active');
  document.getElementById('btn-mode-creative').classList.remove('active');
};

document.getElementById('btn-mode-creative').onclick = (e) => {
  selectedMenuMode = 'creative';
  e.target.classList.add('active');
  document.getElementById('btn-mode-survival').classList.remove('active');
};

document.getElementById('btn-play-new').onclick = () => {
  const seedStr = document.getElementById('world-seed-input').value.trim();
  const seedNum = seedStr ? Array.from(seedStr).reduce((a, c) => a + c.charCodeAt(0), 0) : null;
  startNewWorld(seedNum, selectedMenuMode);
};

document.getElementById('btn-load-world').onclick = loadSavedWorld;

document.getElementById('btn-resume').onclick = () => {
  game.paused = false;
  document.getElementById('pause-menu').classList.add('hidden');
  canvas.requestPointerLock();
};

document.getElementById('btn-toggle-weather').onclick = () => {
  const order = ['clear', 'rain', 'storm'];
  game.weather = order[(order.indexOf(game.weather) + 1) % order.length];
  document.getElementById('save-status-msg').textContent = `Ob-havo: ${game.weather.toUpperCase()}`;
};

document.getElementById('btn-toggle-time').onclick = () => {
  game.timeOfDay = (game.timeOfDay > 0.23 && game.timeOfDay < 0.76) ? 0.82 : 0.32;
  document.getElementById('save-status-msg').textContent = `Vaqt o'zgartirildi!`;
};

document.getElementById('btn-save-world').onclick = saveWorld;

document.getElementById('btn-quit-menu').onclick = () => {
  game.started = false;
  document.getElementById('pause-menu').classList.add('hidden');
  document.getElementById('hud').classList.add('hidden');
  document.getElementById('main-menu').classList.remove('hidden');
};

document.getElementById('btn-respawn').onclick = () => {
  game.dead = false;
  player.health = 20;
  player.hunger = 20;
  const spawnY = getTerrainHeight(0, 0, getBiome(0, 0)) + 2;
  player.pos.set(0.5, spawnY, 0.5);
  player.vel.set(0, 0, 0);
  document.getElementById('death-screen').classList.add('hidden');
  updateHUD();
  canvas.requestPointerLock();
};

document.getElementById('btn-close-inv').onclick = () => toggleInventory(false);
document.getElementById('hud-btn-inv').onclick = () => toggleInventory(true);
document.getElementById('hud-btn-cam').onclick = () => {
  game.cameraMode = game.cameraMode === 'first' ? 'third' : 'first';
};
document.getElementById('hud-btn-pause').onclick = () => {
  game.paused = true;
  document.exitPointerLock();
  document.getElementById('pause-menu').classList.remove('hidden');
};

// Klaviatura boshqaruvi
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (!game.started || game.dead) return;

  if (e.code === 'KeyE') {
    toggleInventory();
  } else if (e.code === 'KeyP') {
    if (!game.inventoryOpen) {
      game.paused = !game.paused;
      if (game.paused) {
        document.exitPointerLock();
        document.getElementById('pause-menu').classList.remove('hidden');
      } else {
        document.getElementById('pause-menu').classList.add('hidden');
        canvas.requestPointerLock();
      }
    }
  } else if (e.code === 'KeyV' || e.code === 'F5') {
    e.preventDefault();
    game.cameraMode = game.cameraMode === 'first' ? 'third' : 'first';
  } else if (e.code.startsWith('Digit')) {
    const num = parseInt(e.code.replace('Digit', ''), 10);
    if (num >= 1 && num <= 9) {
      game.selectedSlot = num - 1;
      updateHUD();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Sichqoncha harakati (Pointer Lock)
window.addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === canvas && game.started && !game.paused && !game.inventoryOpen) {
    player.yaw -= e.movementX * 0.0022;
    player.pitch -= e.movementY * 0.0022;
    player.pitch = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, player.pitch));
  }
});

canvas.addEventListener('mousedown', (e) => {
  if (!game.started || game.paused || game.inventoryOpen || game.dead) return;
  if (document.pointerLockElement !== canvas) {
    canvas.requestPointerLock();
    return;
  }
  if (e.button === 0) handleLeftClick();
  if (e.button === 2) handleRightClick();
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) game.breaking.active = false;
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('wheel', (e) => {
  if (!game.started || game.paused || game.inventoryOpen) return;
  game.selectedSlot = (game.selectedSlot + (e.deltaY > 0 ? 1 : 8)) % 9;
  updateHUD();
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// O'yin tsiklini ishga tushirish
requestAnimationFrame(animate);