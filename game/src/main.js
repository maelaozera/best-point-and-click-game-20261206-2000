// Lentera Terakhir — main.js
// Titik masuk game: menyiapkan kanvas, status awal, preset screenshot,
// loop animasi, dan restart permainan.

import { CANVAS_HEIGHT, CANVAS_WIDTH, ITEM_MATCHES } from './config.js';
import { createInitialState } from './state.js';
import { renderFrame } from './render.js';
import { attachInput, updatePlayer } from './input.js';
import { applyShot, readShotParams } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_WIDTH;
canvas.height = CANVAS_HEIGHT;

let state = createInitialState();
let hover = null;
let lastTimestamp = performance.now();

// Memulai ulang permainan dari keadaan awal (dipakai spanduk kemenangan dan tombol R).
function restartGame() {
  state = createInitialState();
  hover = null;
}

// Memasang ulang preset screenshot setelah restart bila URL memintanya.
function applyShotIfRequested() {
  const { shot } = readShotParams();
  if (shot) {
    applyShot(state, shot);
  }
}

applyShotIfRequested();
attachInput(canvas, state, () => hover, (next) => {
  hover = next;
});
window.addEventListener('lentera-restart', () => {
  restartGame();
  applyShotIfRequested();
});

// Loop animasi: gerakkan Nara, lalu gambar satu frame penuh.
function frame(timestamp) {
  const deltaSeconds = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
  lastTimestamp = timestamp;
  updatePlayer(state, deltaSeconds);
  renderFrame(ctx, state, hover, timestamp / 1000);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);

// Mengekspos status untuk play-test otomatis dari konsol (tanpa mengubah permainan).
window.lentera = {
  getState: () => state,
  restart: restartGame,
  hasMatches: () => state.inventory.includes(ITEM_MATCHES),
};
