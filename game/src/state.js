// Lentera Terakhir — state.js
// Satu-satunya tempat status permainan disimpan: adegan aktif, posisi Nara,
// inventory, bendera puzzle, dan baris dialog yang sedang tampil.
// Semua modul lain membaca atau mengubah status lewat fungsi di sini.

import {
  CHARACTER_HOME_X,
  CHARACTER_HOME_Y,
  ITEM_FISH,
  ITEM_MATCHES,
} from './config.js';

// Membuat status awal permainan: Nara di pantai membawa ikan asin dan korek api.
export function createInitialState() {
  return {
    scene: 'pantai',
    player: {
      x: CHARACTER_HOME_X,
      y: CHARACTER_HOME_Y,
      targetX: CHARACTER_HOME_X,
      targetY: CHARACTER_HOME_Y,
      walking: false,
      facing: 1,
      stepPhase: 0,
    },
    inventory: [ITEM_FISH, ITEM_MATCHES],
    selectedItem: null,
    flags: {
      catFed: false,
      doorOpen: false,
      keyTaken: false,
      chestOpen: false,
      wickTaken: false,
      wickInstalled: false,
      lanternLit: false,
      talkedToDarma: false,
      talkedToCat: false,
      won: false,
    },
    dialogue: {
      speaker: 'Nara',
      text: 'Badai datang sebelum tengah malam. Lentera harus menyala — desa ini butuh cahayanya.',
    },
    walkMessageIndex: 0,
    pendingAction: null,
  };
}

// Menambah item ke inventory bila belum ada.
export function addItem(state, itemId) {
  if (!state.inventory.includes(itemId)) {
    state.inventory.push(itemId);
  }
}

// Menghapus item dari inventory dan membatalkan pilihan bila item itu dipilih.
export function removeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selectedItem === itemId) {
    state.selectedItem = null;
  }
}

// Mengecek apakah inventory berisi item tertentu.
export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

// Mengganti baris dialog yang tampil di bilah bawah.
export function setDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

// Memindahkan Nara ke adegan lain dan menempatkannya di titik masuk adegan itu.
export function changeScene(state, sceneName, entryX, entryY) {
  state.scene = sceneName;
  state.player.x = entryX;
  state.player.y = entryY;
  state.player.targetX = entryX;
  state.player.targetY = entryY;
  state.player.walking = false;
  state.pendingAction = null;
}

// Mengirim Nara berjalan ke sebuah titik; aksi tertunda dijalankan saat ia tiba.
export function walkTo(state, x, y, pendingAction) {
  state.player.targetX = x;
  state.player.targetY = y;
  state.player.walking = true;
  state.player.facing = x >= state.player.x ? 1 : -1;
  state.pendingAction = pendingAction || null;
}

// Menghentikan gerakan Nara di tempat.
export function stopWalking(state) {
  state.player.walking = false;
  state.pendingAction = null;
}
