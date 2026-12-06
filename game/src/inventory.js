// Lentera Terakhir — inventory.js
// Strip inventory di bilah bawah: menggambar slot dan ikon tiap item,
// serta memilih item (klik) untuk dipakai pada hotspot.

import {
  INVENTORY_HEIGHT,
  INVENTORY_SLOT_BACKGROUND,
  INVENTORY_SLOT_BORDER,
  INVENTORY_Y,
  ITEM_LABELS,
  SELECTED_SLOT_BORDER,
} from './config.js';

export const SLOT_SIZE = 58;
export const SLOT_GAP = 12;
export const STRIP_START_X = 880;

// Menggambar satu ikon item di dalam slot (semua ikon digambar dengan kanvas,
// tanpa gambar luar): ikan asin, korek api, kunci kuningan, sumbu lentera.
export function drawItemIcon(ctx, itemId, cx, cy, scale) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.lineWidth = 2;
  if (itemId === 'ikan-asin') {
    // Ikan asin: badan lonjong, ekor, dan mata.
    ctx.fillStyle = '#d8b25e';
    ctx.strokeStyle = '#8a6a2a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(-30, -9);
    ctx.lineTo(-30, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2b2118';
    ctx.beginPath();
    ctx.arc(11, -2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a2a';
    ctx.beginPath();
    ctx.moveTo(-2, -8);
    ctx.lineTo(-6, 8);
    ctx.moveTo(6, -8);
    ctx.lineTo(2, 8);
    ctx.stroke();
  } else if (itemId === 'korek-api') {
    // Korek api: kotak merah dengan batang korek menyala kecil.
    ctx.fillStyle = '#b03a2e';
    ctx.strokeStyle = '#5e1f16';
    ctx.fillRect(-14, -8, 28, 16);
    ctx.strokeRect(-14, -8, 28, 16);
    ctx.fillStyle = '#f5edd8';
    ctx.fillRect(-10, -4, 20, 8);
    ctx.fillStyle = '#2b2118';
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('API', 0, -1);
    ctx.strokeStyle = '#e8b64c';
    ctx.beginPath();
    ctx.moveTo(18, 6);
    ctx.lineTo(26, -6);
    ctx.stroke();
    ctx.fillStyle = '#ffcf6e';
    ctx.beginPath();
    ctx.arc(27, -8, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'kunci-kuningan') {
    // Kunci kuningan: cincin, batang, dan gerigi.
    ctx.strokeStyle = '#d8a93c';
    ctx.fillStyle = '#d8a93c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-10, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-1, 0);
    ctx.lineTo(24, 0);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(16, 9);
    ctx.moveTo(23, 0);
    ctx.lineTo(23, 9);
    ctx.stroke();
  } else if (itemId === 'sumbu-lentera') {
    // Sumbu lentera: gulungan tali putih kekuningan dengan ujung terurai.
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, -10);
    ctx.quadraticCurveTo(24, -16, 28, -4);
    ctx.stroke();
  }
  ctx.restore();
}

// Menggambar strip inventory: label, slot-slot berisi ikon, dan penanda pilihan.
export function drawInventoryStrip(ctx, state) {
  const y = INVENTORY_Y;
  ctx.fillStyle = '#241d3d';
  ctx.fillRect(0, y, ctx.canvas.width, INVENTORY_HEIGHT);
  ctx.fillStyle = '#8a6fb8';
  ctx.fillRect(0, y, ctx.canvas.width, 2);

  ctx.fillStyle = '#cbb8ea';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TAS NARA', 24, y + 22);
  ctx.font = '12px sans-serif';
  ctx.fillStyle = '#9d8cc4';
  ctx.fillText('Klik benda untuk memilih, lalu klik tempat memakainya.', 24, y + 52);

  state.inventory.forEach((itemId, index) => {
    const slotX = STRIP_START_X + index * (SLOT_SIZE + SLOT_GAP);
    const slotY = y + 11;
    const selected = state.selectedItem === itemId;
    ctx.fillStyle = INVENTORY_SLOT_BACKGROUND;
    ctx.fillRect(slotX, slotY, SLOT_SIZE, SLOT_SIZE);
    ctx.strokeStyle = selected ? SELECTED_SLOT_BORDER : INVENTORY_SLOT_BORDER;
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeRect(slotX, slotY, SLOT_SIZE, SLOT_SIZE);
    drawItemIcon(ctx, itemId, slotX + SLOT_SIZE / 2, slotY + SLOT_SIZE / 2 - 6, 0.85);
    ctx.fillStyle = selected ? '#ffd76e' : '#e8dff5';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEM_LABELS[itemId] || itemId, slotX + SLOT_SIZE / 2, slotY + SLOT_SIZE - 8);
  });

  if (state.selectedItem) {
    ctx.fillStyle = '#ffd76e';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Memakai: ${ITEM_LABELS[state.selectedItem] || state.selectedItem}`, 620, y + 40);
  }
}

// Mengembalikan id item pada titik klik di strip inventory, atau null.
export function inventoryItemAt(state, x, y) {
  if (y < INVENTORY_Y || y > INVENTORY_Y + INVENTORY_HEIGHT) return null;
  for (let i = 0; i < state.inventory.length; i += 1) {
    const slotX = STRIP_START_X + i * (SLOT_SIZE + SLOT_GAP);
    if (x >= slotX && x <= slotX + SLOT_SIZE && y >= INVENTORY_Y + 11 && y <= INVENTORY_Y + 11 + SLOT_SIZE) {
      return state.inventory[i];
    }
  }
  return null;
}

// Memilih atau membatalkan pilihan sebuah item inventory.
export function toggleSelectedItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
}
