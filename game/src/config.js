// Lentera Terakhir — config.js
// Semua konstanta penala game: ukuran kanvas, warna, kecepatan, dan teks antarmuka.
// Satu-satunya tempat angka-angka tampilan dan gerak didefinisikan.

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 800;

// Area adegan (lukisan) di atas, bilah dialog di tengah bawah, strip inventory paling bawah.
export const SCENE_HEIGHT = 628;
export const DIALOGUE_Y = 628;
export const DIALOGUE_HEIGHT = 92;
export const INVENTORY_Y = 720;
export const INVENTORY_HEIGHT = 80;

// Gerakan karakter.
export const WALK_SPEED_PIXELS_PER_SECOND = 190;
export const WALK_ARRIVE_DISTANCE = 6;
export const CHARACTER_HOME_X = 300;
export const CHARACTER_HOME_Y = 545;

// Warna langit senja Teluk Senja.
export const SKY_TOP = '#2b2350';
export const SKY_MID = '#7a4a7d';
export const SKY_HORIZON = '#e8865a';
export const SEA_DEEP = '#274b63';
export const SEA_SHALLOW = '#4d8296';
export const SAND = '#c9a86a';
export const GRASS = '#5d7d43';

// Warna antarmuka.
export const PANEL_BACKGROUND = '#1d1830';
export const PANEL_BORDER = '#8a6fb8';
export const DIALOGUE_TEXT = '#f5edd8';
export const SPEAKER_TEXT = '#ffcf6e';
export const HOTSPOT_LABEL_BACKGROUND = 'rgba(20, 14, 40, 0.88)';
export const HOTSPOT_LABEL_TEXT = '#ffe9a8';
export const INVENTORY_SLOT_BACKGROUND = '#2a2144';
export const INVENTORY_SLOT_BORDER = '#6f5a9e';
export const SELECTED_SLOT_BORDER = '#ffd76e';

// Judul dan tujuan yang tampil di bilah atas.
export const GAME_TITLE = 'LENTERA TERAKHIR';
export const GAME_SUBTITLE = 'Teluk Senja — badai datang sebelum tengah malam';
export const OBJECTIVE_TEXT = 'Tujuan: nyalakan lentera sebelum badai tiba.';

// Nama-nama item inventory.
export const ITEM_FISH = 'ikan-asin';
export const ITEM_MATCHES = 'korek-api';
export const ITEM_KEY = 'kunci-kuningan';
export const ITEM_WICK = 'sumbu-lentera';

// Label Indonesia untuk tiap item di strip inventory.
export const ITEM_LABELS = {
  [ITEM_FISH]: 'Ikan Asin',
  [ITEM_MATCHES]: 'Korek Api',
  [ITEM_KEY]: 'Kunci Kuningan',
  [ITEM_WICK]: 'Sumbu Lentera',
};

// Pesan bantuan singkat yang muncul saat pemain mengklik tanah kosong.
export const EMPTY_GROUND_LINES = [
  'Nara berjalan menyusuri pasir pantai.',
  'Angin laut makin kencang. Badai sudah dekat.',
  'Nara menatap langit yang menggelap.',
];
