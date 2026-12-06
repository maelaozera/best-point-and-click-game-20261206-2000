// Lentera Terakhir — dialogue.js
// Semua teks cerita tinggal di sini: tiap kunci memetakan ke satu baris dialog,
// atau ke fungsi yang memilih baris sesuai kemajuan permainan (NPC mengingat
// tindakan pemain). speak() menyelesaikan kunci itu dan menampilkannya.

import { setDialogue } from './state.js';

// Tabel baris: string berarti baris tetap; fungsi menerima state dan mengembalikan
// { speaker, text } sesuai bendera puzzle yang sudah tercapai.
export const LINE_TABLE = {
  intro: {
    speaker: 'Nara',
    text: 'Badai datang sebelum tengah malam. Lentera harus menyala — desa ini butuh cahayanya.',
  },

  darmaFirst: {
    speaker: 'Pak Darma',
    text: 'Nara! Sumbu lentera sudah hangus. Yang baru ada di peti dalam gudang — tapi Si Belang menjaga pintunya.',
  },
  darmaHintFish: {
    speaker: 'Pak Darma',
    text: 'Kucing itu tidak akan minggir kalau perutnya kosong. Kau masih membawa bekal ikan asin, kan?',
  },
  darmaAfterCat: {
    speaker: 'Pak Darma',
    text: 'Bagus, Si Belang sudah minggir! Kunci peti tergantung di dalam gudang. Cepat, langit makin gelap.',
  },
  darmaAfterKey: {
    speaker: 'Pak Darma',
    text: 'Kunci kuningan itu membuka peti besi. Sumbu lentera ada di dalamnya, dibungkus kain biru.',
  },
  darmaAfterWick: {
    speaker: 'Pak Darma',
    text: 'Sumbu sudah di tanganmu. Naik ke ruang lentera, pasang sumbunya, lalu nyalakan dengan korek apimu.',
  },
  darmaVictory: {
    speaker: 'Pak Darma',
    text: 'Cahayanya kembali! Kapal-kapal akan melihat Teluk Senja malam ini. Kau penjaga mercusuar sejati, Nara.',
  },

  catBlocked: {
    speaker: 'Si Belang',
    text: 'Miauw! Si Belang duduk tepat di depan pintu gudang dan menatapmu tajam. Ia tidak mau minggir.',
  },
  catHungry: {
    speaker: 'Si Belang',
    text: 'Miauw... Perut Si Belang berbunyi. Ia melirik bekal ikan asin di tanganmu penuh harap.',
  },
  catFed: {
    speaker: 'Si Belang',
    text: 'Krrrk... Si Belang melahap ikan asin itu, lalu menggeser ke samping sambil mendengkur puas. Pintu gudang terbuka!',
  },
  catHappy: {
    speaker: 'Si Belang',
    text: 'Purrr... Si Belang menggosokkan kepalanya ke kakimu. Ia tidak akan menghalangi jalanmu lagi.',
  },

  doorLockedByCat: {
    speaker: 'Nara',
    text: 'Pintu gudang tertutup kucing itu. Si Belang tidak akan minggir begitu saja.',
  },
  doorOpens: {
    speaker: 'Nara',
    text: 'Krek... Pintu gudang terbuka. Di dalam gelap: sebuah peti besi, dan kunci kuningan tergantung di dinding.',
  },
  doorInside: {
    speaker: 'Nara',
    text: 'Di dalam gudang: peti besi berdebu dan kunci kuningan di gantungan dinding.',
  },

  keyTaken: {
    speaker: 'Nara',
    text: 'Kunci kuningan! Berat dan dingin. Pasti ini kunci peti besi itu.',
  },

  chestLocked: {
    speaker: 'Nara',
    text: 'Peti besi ini terkunci. Gemboknya berkarat — butuh kunci kuningan yang tergantung di dinding gudang.',
  },
  chestOpens: {
    speaker: 'Nara',
    text: 'Klik! Peti terbuka. Di dalamnya, terbungkus kain biru: sumbu lentera yang baru.',
  },
  chestEmpty: {
    speaker: 'Nara',
    text: 'Peti itu kini kosong. Sumbu lentera sudah ada di tanganmu.',
  },

  barrelLook: {
    speaker: 'Nara',
    text: 'Tong kayu berisi ikan asin untuk bekal. Nelayan desa menitipkannya pagi tadi.',
  },
  barrelEmpty: {
    speaker: 'Nara',
    text: 'Tong kayu itu kini kosong. Ikan asinnya sudah dimakan Si Belang.',
  },

  lampRoomLook: {
    speaker: 'Nara',
    text: 'Lentera di puncak mercusuar masih padam. Dari sini terlihat gelap dan dingin.',
  },

  lanternNoWick: {
    speaker: 'Nara',
    text: 'Sumbu lama lentera sudah hangus jadi arang. Tanpa sumbu baru, api tidak akan menyala.',
  },
  lanternInstallWick: {
    speaker: 'Nara',
    text: 'Sumbu baru terpasang rapi di dalam lentera. Sekarang tinggal menyalakannya.',
  },
  lanternNeedFire: {
    speaker: 'Nara',
    text: 'Sumbu sudah terpasang, tapi lentera butuh api. Korek apiku ada di saku.',
  },
  lanternLights: {
    speaker: 'Nara',
    text: 'Srekk! Api menjalar di sumbu... dan LENTERA MENYALA! Cahayanya menembus gelap, memutar menyapu laut.',
  },

  windowStorm: {
    speaker: 'Nara',
    text: 'Dari jendela terlihat badai: ombak menghantam karang dan langit berkilat-kilat.',
  },
  windowLit: {
    speaker: 'Nara',
    text: 'Dari jendela, cahaya lentera menyapu laut yang bergelora. Kapal-kapal kini bisa melihat Teluk Senja.',
  },

  logbookRead: {
    speaker: 'Buku Catatan',
    text: '"...sumbu cadangan disimpan di peti besi gudang. Kunci peti tergantung di dinding gudang. — Darma, 1987."',
  },

  stairsUp: {
    speaker: 'Nara',
    text: 'Nara menaiki tangga batu mercusuar yang berputar, menuju ruang lentera.',
  },
  stairsDown: {
    speaker: 'Nara',
    text: 'Nara menuruni tangga kembali ke pantai.',
  },

  wrongItemOnCat: {
    speaker: 'Nara',
    text: 'Si Belang mengendus benda itu lalu berpaling. Bukan itu yang ia mau — ia mau ikan.',
  },
  wrongItemOnChest: {
    speaker: 'Nara',
    text: 'Benda itu tidak membuka peti. Gemboknya hanya mau kunci kuningan.',
  },
  wrongItemOnLantern: {
    speaker: 'Nara',
    text: 'Benda itu tidak berguna di lentera. Yang dibutuhkan: sumbu baru, lalu api.',
  },
  noItemSelected: {
    speaker: 'Nara',
    text: 'Tidak ada yang terjadi. Mungkin benda lain yang dibutuhkan di sini.',
  },

  victory: {
    speaker: 'Nara',
    text: 'Lentera menyala! Teluk Senja aman malam ini. Klik untuk bermain lagi.',
  },
};

// Menampilkan baris dialog untuk sebuah kunci; baris fungsi dipilih dari status permainan.
export function speak(state, key) {
  const entry = LINE_TABLE[key];
  if (!entry) return;
  if (typeof entry === 'function') {
    const resolved = entry(state);
    setDialogue(state, resolved.speaker, resolved.text);
  } else {
    setDialogue(state, entry.speaker, entry.text);
  }
}

// Memilih baris Pak Darma sesuai kemajuan: ia mengingat apa yang sudah terjadi.
export function speakToDarma(state) {
  if (state.flags.lanternLit) {
    speak(state, 'darmaVictory');
  } else if (state.flags.wickTaken) {
    speak(state, 'darmaAfterWick');
  } else if (state.flags.keyTaken) {
    speak(state, 'darmaAfterKey');
  } else if (state.flags.catFed) {
    speak(state, 'darmaAfterCat');
  } else if (state.flags.talkedToDarma) {
    speak(state, 'darmaHintFish');
  } else {
    state.flags.talkedToDarma = true;
    speak(state, 'darmaFirst');
  }
}

// Memilih baris Si Belang sesuai kemajuan: ia mengingat sudah diberi makan atau belum.
export function speakToCat(state) {
  if (state.flags.catFed) {
    speak(state, 'catHappy');
  } else if (state.flags.talkedToCat) {
    speak(state, 'catHungry');
  } else {
    state.flags.talkedToCat = true;
    speak(state, 'catBlocked');
  }
}
