// Lentera Terakhir — world.js
// Definisi dunia: hotspot tiap adegan (posisi, label, kata kerja, kapan terlihat)
// dan apa yang terjadi saat Nara sampai di hotspot itu. Logika puzzle tinggal di sini.

import {
  ITEM_FISH,
  ITEM_KEY,
  ITEM_MATCHES,
  ITEM_WICK,
} from './config.js';
import {
  addItem,
  changeScene,
  hasItem,
  removeItem,
  walkTo,
} from './state.js';
import { speak, speakToCat, speakToDarma } from './dialogue.js';

// Satu hotspot: area klik, kata kerja yang tampil saat kursor menyentuhnya,
// titik tempat Nara berjalan, kapan ia terlihat, dan aksinya.
function hotspot(id, label, verb, x, y, w, h, walkX, walkY, visible, interact) {
  return { id, label, verb, x, y, w, h, walkX, walkY, visible, interact };
}

const alwaysVisible = () => true;

// --- Adegan pantai: desa Teluk Senja di kaki mercusuar ---

function pantaiHotspots() {
  return [
    hotspot(
      'pakDarma', 'Pak Darma', 'Bicara', 150, 420, 110, 170, 265, 560,
      alwaysVisible,
      (state) => speakToDarma(state),
    ),
    hotspot(
      'pintuGudang', 'Pintu Gudang', 'Buka', 745, 360, 150, 220, 700, 585,
      alwaysVisible,
      (state) => {
        if (!state.flags.catFed) {
          speak(state, 'doorLockedByCat');
        } else if (!state.flags.doorOpen) {
          state.flags.doorOpen = true;
          speak(state, 'doorOpens');
        } else {
          speak(state, 'doorInside');
        }
      },
    ),
    // Si Belang didaftar setelah pintu agar klik di area tumpang tindih
    // (kucing duduk di depan pintu) mengenai kucing, bukan pintu.
    hotspot(
      'siBelang', 'Si Belang (kucing)', 'Beri Ikan', 690, 520, 120, 70, 640, 585,
      alwaysVisible,
      (state) => {
        if (state.selectedItem === ITEM_FISH) {
          removeItem(state, ITEM_FISH);
          state.flags.catFed = true;
          speak(state, 'catFed');
        } else if (state.selectedItem) {
          speak(state, 'wrongItemOnCat');
        } else {
          speakToCat(state);
        }
      },
    ),
    hotspot(
      'kunciKuningan', 'Kunci Kuningan', 'Ambil', 800, 395, 60, 60, 780, 585,
      (state) => state.flags.doorOpen && !state.flags.keyTaken,
      (state) => {
        state.flags.keyTaken = true;
        addItem(state, ITEM_KEY);
        speak(state, 'keyTaken');
      },
    ),
    hotspot(
      'peti', 'Peti Besi', 'Buka', 775, 470, 120, 80, 770, 585,
      (state) => state.flags.doorOpen,
      (state) => {
        if (state.flags.chestOpen) {
          speak(state, 'chestEmpty');
        } else if (hasItem(state, ITEM_KEY)) {
          state.flags.chestOpen = true;
          state.flags.wickTaken = true;
          addItem(state, ITEM_WICK);
          speak(state, 'chestOpens');
        } else if (state.selectedItem) {
          speak(state, 'wrongItemOnChest');
        } else {
          speak(state, 'chestLocked');
        }
      },
    ),
    hotspot(
      'tongIkan', 'Tong Ikan Asin', 'Lihat', 415, 490, 80, 95, 470, 580,
      alwaysVisible,
      (state) => {
        if (state.flags.catFed) speak(state, 'barrelEmpty');
        else speak(state, 'barrelLook');
      },
    ),
    hotspot(
      'tanggaLentera', 'Tangga Mercusuar', 'Naik', 1060, 380, 100, 210, 1040, 585,
      alwaysVisible,
      (state) => {
        speak(state, 'stairsUp');
        changeScene(state, 'lentera', 640, 560);
      },
    ),
    hotspot(
      'lenteraAtas', 'Lentera di Puncak', 'Lihat', 1075, 55, 120, 95, 1040, 585,
      alwaysVisible,
      (state) => speak(state, 'lampRoomLook'),
    ),
  ];
}

// --- Adegan ruang lentera: puncak mercusuar ---

function lenteraHotspots() {
  return [
    hotspot(
      'lentera', 'Lentera', 'Nyalakan', 545, 165, 190, 260, 640, 560,
      alwaysVisible,
      (state) => {
        if (state.flags.lanternLit) {
          speak(state, 'victory');
        } else if (!state.flags.wickInstalled) {
          if (hasItem(state, ITEM_WICK)) {
            removeItem(state, ITEM_WICK);
            state.flags.wickInstalled = true;
            speak(state, 'lanternInstallWick');
          } else {
            speak(state, 'lanternNoWick');
          }
        } else if (hasItem(state, ITEM_MATCHES)) {
          state.flags.lanternLit = true;
          state.flags.won = true;
          speak(state, 'lanternLights');
        } else {
          speak(state, 'lanternNeedFire');
        }
      },
    ),
    hotspot(
      'jendela', 'Jendela Badai', 'Lihat', 130, 140, 200, 220, 300, 560,
      alwaysVisible,
      (state) => {
        if (state.flags.lanternLit) speak(state, 'windowLit');
        else speak(state, 'windowStorm');
      },
    ),
    hotspot(
      'bukuCatatan', 'Buku Catatan', 'Baca', 940, 440, 120, 90, 960, 560,
      alwaysVisible,
      (state) => speak(state, 'logbookRead'),
    ),
    hotspot(
      'tanggaTurun', 'Tangga Turun', 'Turun', 1150, 470, 100, 150, 1150, 560,
      alwaysVisible,
      (state) => {
        speak(state, 'stairsDown');
        changeScene(state, 'pantai', 1040, 560);
      },
    ),
  ];
}

// Mengembalikan hotspot yang sedang terlihat di adegan aktif.
export function visibleHotspots(state) {
  const all = state.scene === 'lentera' ? lenteraHotspots() : pantaiHotspots();
  return all.filter((spot) => spot.visible(state));
}

// Mencari hotspot yang mengandung titik (x, y) di adegan aktif.
export function hotspotAt(state, x, y) {
  const spots = visibleHotspots(state);
  for (let i = spots.length - 1; i >= 0; i -= 1) {
    const spot = spots[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) {
      return spot;
    }
  }
  return null;
}

// Menjalankan aksi hotspot setelah Nara berjalan ke titiknya.
export function activateHotspot(state, spot) {
  walkTo(state, spot.walkX, spot.walkY, () => spot.interact(state));
}
