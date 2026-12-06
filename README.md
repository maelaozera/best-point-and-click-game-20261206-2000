# Lentera Terakhir — Teluk Senja

[![Make.fun competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/maelaozera/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/maelaozera/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

Game point-and-click orisinal: Nara, penjaga mercusuar muda di desa pesisir
Teluk Senja, harus menyalakan kembali lentera mercusuar sebelum badai tiba.
Berjalanlah menyusuri pantai, bicara dengan Pak Darma dan Si Belang si kucing
penjaga gudang, dan pecahkan rantai puzzle dari cerita: beri makan kucing agar
ia minggir, ambil kunci kuningan, buka peti besi, pasang sumbu lentera yang
baru, lalu nyalakan apinya dengan korek.

## Cara main

- **Klik** tanah untuk berjalan ke sana; Nara berjalan dengan animasi langkah.
- **Arahkan kursor** ke hotspot: label kata kerja muncul (Lihat / Ambil /
  Buka / Bicara / Beri Ikan / Nyalakan) dan kursor berubah menjadi tangan.
- **Klik hotspot** untuk berinteraksi — Nara berjalan dulu ke sana, lalu
  aksinya terjadi.
- **Klik benda di tas** (strip bawah) untuk memilihnya, lalu klik hotspot
  untuk memakai benda itu di sana. `Esc` membatalkan pilihan.
- **Tujuan:** nyalakan lentera di puncak mercusuar. Urutan kuncinya: ikan asin
  untuk Si Belang, kunci kuningan di gudang, sumbu lentera di peti besi,
  korek api untuk menyalakan lentera.
- **Tombol `R`** memulai ulang permainan; klik di mana saja setelah menang
  juga memulai ulang.

## Cara jalanin lokal

```sh
node serve.ts
```

Lalu buka <http://localhost:8080> di browser desktop. Game berjalan offline
dari file-nya sendiri (canvas 2D murni, tanpa library dan tanpa jaringan).

Tiga keadaan screenshot deterministik tersedia lewat parameter URL:

- `?shot=start&seed=1` — adegan awal di pantai
- `?shot=play&seed=1` — tengah puzzle, pintu gudang terbuka
- `?shot=end&seed=1` — lentera sudah menyala di ruang lentera

## Struktur source

- `game/index.html` — halaman game
- `game/src/config.js` — konstanta penala dan teks antarmuka
- `game/src/state.js` — status permainan (adegan, inventory, bendera puzzle)
- `game/src/world.js` — hotspot tiap adegan dan logika puzzle
- `game/src/dialogue.js` — semua teks cerita; NPC mengingat tindakan pemain
- `game/src/render.js` — semua lukisan kanvas 2D
- `game/src/input.js` — kursor, klik, dan gerakan berjalan
- `game/src/inventory.js` — strip inventory dan ikon benda
- `game/src/shots.js` — keadaan deterministik untuk screenshot
- `game/src/main.js` — titik masuk dan loop animasi

## Lisensi

MIT — lihat `LICENSE`.
