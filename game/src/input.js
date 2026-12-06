// Lentera Terakhir — input.js
// Semua masukan pemain: posisi kursor, hotspot yang disentuh, klik tanah untuk
// berjalan, klik inventory untuk memilih benda, dan tombol keyboard.

import { CANVAS_HEIGHT, CANVAS_WIDTH, EMPTY_GROUND_LINES, SCENE_HEIGHT } from './config.js';
import { activateHotspot, hotspotAt } from './world.js';
import { inventoryItemAt, toggleSelectedItem } from './inventory.js';
import { setDialogue, stopWalking, walkTo } from './state.js';
import { speak } from './dialogue.js';

// Mengubah koordinat klik layar menjadi koordinat kanvas (kanvas diskalakan CSS).
export function toCanvasCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

// Mengembalikan info hover untuk titik kursor: hotspot beserta kata kerjanya,
// atau null bila kursor tidak menyentuh apa pun.
export function hoverAt(state, x, y) {
  if (y >= SCENE_HEIGHT) return null;
  const spot = hotspotAt(state, x, y);
  if (!spot) return null;
  return { ...spot, mouseX: x, mouseY: y };
}

// Menangani klik: menang bila spanduk kemenangan tampil, lalu inventory,
// lalu hotspot, lalu tanah kosong untuk berjalan.
export function handleClick(state, x, y) {
  if (state.flags.won) {
    return 'restart';
  }
  const item = inventoryItemAt(state, x, y);
  if (item) {
    toggleSelectedItem(state, item);
    return 'inventory';
  }
  if (y < SCENE_HEIGHT) {
    const spot = hotspotAt(state, x, y);
    if (spot) {
      activateHotspot(state, spot);
      return 'hotspot';
    }
    // Klik tanah kosong: berjalan ke sana dan mengucapkan baris suasana.
    const groundY = Math.min(Math.max(y, 520), 600);
    const line = EMPTY_GROUND_LINES[state.walkMessageIndex % EMPTY_GROUND_LINES.length];
    state.walkMessageIndex += 1;
    walkTo(state, x, groundY, null);
    setDialogue(state, 'Nara', line);
    return 'walk';
  }
  return 'none';
}

// Memperbarui posisi Nara tiap frame: bergerak menuju target, lalu menjalankan
// aksi tertunda (mis. membuka pintu) saat tiba.
export function updatePlayer(state, deltaSeconds) {
  const p = state.player;
  if (!p.walking) return;
  const dx = p.targetX - p.x;
  const dy = p.targetY - p.y;
  const distance = Math.hypot(dx, dy);
  if (distance <= 6) {
    p.x = p.targetX;
    p.y = p.targetY;
    p.walking = false;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action) action();
    return;
  }
  const speed = 190;
  const step = Math.min(speed * deltaSeconds, distance);
  p.x += (dx / distance) * step;
  p.y += (dy / distance) * step;
  p.facing = dx >= 0 ? 1 : -1;
  p.stepPhase += deltaSeconds * 9;
}

// Memasang semua pendengar masukan pada kanvas dan mengembalikan status hover kini.
export function attachInput(canvas, state, getHover, setHover) {
  canvas.addEventListener('mousemove', (event) => {
    const pos = toCanvasCoords(canvas, event.clientX, event.clientY);
    setHover(hoverAt(state, pos.x, pos.y));
    canvas.style.cursor = getHover() ? 'pointer' : 'default';
  });
  canvas.addEventListener('mouseleave', () => {
    setHover(null);
    canvas.style.cursor = 'default';
  });
  canvas.addEventListener('click', (event) => {
    const pos = toCanvasCoords(canvas, event.clientX, event.clientY);
    const result = handleClick(state, pos.x, pos.y);
    if (result === 'restart') {
      window.dispatchEvent(new CustomEvent('lentera-restart'));
    }
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selectedItem = null;
      stopWalking(state);
    }
    if (event.key.toLowerCase() === 'r') {
      window.dispatchEvent(new CustomEvent('lentera-restart'));
    }
    if (event.key === ' ') {
      event.preventDefault();
      speak(state, 'intro');
    }
  });
}
