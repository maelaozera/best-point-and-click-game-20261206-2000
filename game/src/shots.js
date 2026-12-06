// Lentera Terakhir — shots.js
// Keadaan deterministik untuk screenshot: ?shot=start|play|end&seed=1
// mengatur status permainan ke momen yang sama setiap kali, supaya tiap
// screenshot menampilkan adegan lengkap (tokoh, hotspot, dialog, inventory).

import { ITEM_KEY, ITEM_MATCHES } from './config.js';
import { addItem, removeItem, setDialogue } from './state.js';

// Membaca parameter ?shot= dan ?seed= dari URL.
export function readShotParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    shot: params.get('shot') || 'start',
    seed: Number(params.get('seed') || '1'),
  };
}

// Menerapkan keadaan awal untuk screenshot "start": adegan pantai, kucing
// menghalangi pintu, inventory berisi ikan asin dan korek api.
export function applyStartShot(state) {
  setDialogue(
    state,
    'Nara',
    'Badai datang sebelum tengah malam. Lentera harus menyala — desa ini butuh cahayanya.',
  );
}

// Menerapkan keadaan tengah puzzle untuk screenshot "play": kucing sudah
// diberi makan dan minggir, pintu gudang terbuka, kunci sudah diambil.
export function applyPlayShot(state) {
  state.flags.catFed = true;
  state.flags.talkedToDarma = true;
  state.flags.doorOpen = true;
  state.flags.keyTaken = true;
  removeItem(state, 'ikan-asin');
  addItem(state, ITEM_KEY);
  state.player.x = 560;
  state.player.y = 570;
  state.player.targetX = 560;
  state.player.targetY = 570;
  setDialogue(
    state,
    'Nara',
    'Pintu gudang terbuka! Kunci kuningan sudah di tangan — peti besi itu pasti menyimpan sumbu lentera.',
  );
}

// Menerapkan keadaan akhir untuk screenshot "end": lentera sudah menyala,
// Nara berdiri di ruang lentera di bawah cahaya yang berputar.
export function applyEndShot(state) {
  state.flags.catFed = true;
  state.flags.doorOpen = true;
  state.flags.keyTaken = true;
  state.flags.chestOpen = true;
  state.flags.wickTaken = true;
  state.flags.wickInstalled = true;
  state.flags.lanternLit = true;
  state.flags.won = true;
  removeItem(state, 'ikan-asin');
  removeItem(state, 'sumbu-lentera');
  addItem(state, ITEM_KEY);
  state.scene = 'lentera';
  // Nara berdiri di kiri lentera agar lampu yang menyala terlihat utuh.
  state.player.x = 470;
  state.player.y = 560;
  state.player.targetX = 470;
  state.player.targetY = 560;
  setDialogue(
    state,
    'Nara',
    'Lentera menyala! Cahayanya menembus gelap dan menyapu laut — Teluk Senja aman malam ini.',
  );
}

// Menerapkan preset shot berdasarkan nama; nama tak dikenal kembali ke start.
export function applyShot(state, shotName) {
  if (shotName === 'play') {
    applyPlayShot(state);
  } else if (shotName === 'end') {
    applyEndShot(state);
  } else {
    applyStartShot(state);
  }
}

// Generator angka acak kecil berbasis seed (mulberry32) untuk detail lukisan
// yang deterministik: posisi ombak dan awan sama di setiap muat dengan seed sama.
export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
