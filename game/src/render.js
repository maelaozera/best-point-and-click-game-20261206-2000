// Lentera Terakhir — render.js
// Semua lukisan kanvas 2D tinggal di sini: langit senja, laut, mercusuar, gubuk,
// gudang, karakter Nara, Si Belang, Pak Darma, penanda hotspot, bilah dialog,
// strip inventory, dan spanduk kemenangan. Tanpa gambar luar — semua digambar.

import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  DIALOGUE_HEIGHT,
  DIALOGUE_TEXT,
  DIALOGUE_Y,
  GAME_SUBTITLE,
  GAME_TITLE,
  GRASS,
  HOTSPOT_LABEL_BACKGROUND,
  HOTSPOT_LABEL_TEXT,
  OBJECTIVE_TEXT,
  PANEL_BACKGROUND,
  PANEL_BORDER,
  SAND,
  SCENE_HEIGHT,
  SEA_DEEP,
  SEA_SHALLOW,
  SKY_HORIZON,
  SKY_MID,
  SKY_TOP,
  SPEAKER_TEXT,
} from './config.js';
import { visibleHotspots } from './world.js';
import { drawInventoryStrip } from './inventory.js';

// Membungkus teks ke beberapa baris agar muat dalam lebar tertentu.
export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current ? `${current} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = trial;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// --- Langit, laut, dan tanah ---

function drawSky(ctx, time, lit) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, SKY_TOP);
  gradient.addColorStop(0.55, SKY_MID);
  gradient.addColorStop(1, SKY_HORIZON);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 400);

  // Matahari senja yang tenggelam di cakrawala.
  ctx.fillStyle = '#ff9e57';
  ctx.beginPath();
  ctx.arc(240, 350, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 158, 87, 0.35)';
  ctx.beginPath();
  ctx.arc(240, 350, 62, 0, Math.PI * 2);
  ctx.fill();

  // Awan badai gelap mengumpul di kanan, awan senja tipis di kiri.
  drawCloud(ctx, 950 + Math.sin(time * 0.05) * 8, 90, 190, '#3a2f56');
  drawCloud(ctx, 1150, 150, 150, '#453a63');
  drawCloud(ctx, 120, 120, 150, '#c97a8a');
  drawCloud(ctx, 480, 80, 120, '#b96a80');

  // Burung-burung pulang sebelum badai.
  ctx.strokeStyle = '#2b2350';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const bx = 520 + i * 55 + Math.sin(time * 0.3 + i) * 6;
    const by = 150 + i * 22;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.quadraticCurveTo(bx - 3, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 7, bx + 9, by);
    ctx.stroke();
  }

  // Kilat jauh di awan badai (berkedip pelan).
  if (Math.sin(time * 0.7) > 0.86) {
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(1080, 120);
    ctx.lineTo(1065, 165);
    ctx.lineTo(1080, 175);
    ctx.lineTo(1062, 225);
    ctx.stroke();
  }
  void lit;
}

function drawCloud(ctx, x, y, width, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, width / 2, 26, 0, 0, Math.PI * 2);
  ctx.ellipse(x - width / 4, y + 10, width / 3, 20, 0, 0, Math.PI * 2);
  ctx.ellipse(x + width / 4, y + 10, width / 3, 20, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, time) {
  const gradient = ctx.createLinearGradient(0, 380, 0, 480);
  gradient.addColorStop(0, SEA_SHALLOW);
  gradient.addColorStop(1, SEA_DEEP);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 380, CANVAS_WIDTH, 100);

  // Ombak: garis-garis putih bergelombang.
  ctx.strokeStyle = 'rgba(220, 240, 245, 0.55)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = 398 + row * 20;
    ctx.beginPath();
    for (let x = 0; x <= CANVAS_WIDTH; x += 16) {
      const wave = Math.sin(x * 0.02 + time * 1.4 + row * 1.7) * 4;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  // Perahu nelayan kecil di kejauhan.
  ctx.fillStyle = '#5e3a28';
  ctx.beginPath();
  ctx.moveTo(700, 430);
  ctx.lineTo(760, 430);
  ctx.lineTo(745, 444);
  ctx.lineTo(715, 444);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f5edd8';
  ctx.beginPath();
  ctx.moveTo(730, 428);
  ctx.lineTo(730, 398);
  ctx.lineTo(756, 428);
  ctx.closePath();
  ctx.fill();
}

function drawGround(ctx) {
  // Bukit hijau di kejauhan kiri.
  ctx.fillStyle = '#47603a';
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.quadraticCurveTo(180, 400, 380, 478);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fill();

  // Tanah berumput lalu pasir pantai.
  ctx.fillStyle = GRASS;
  ctx.fillRect(0, 478, CANVAS_WIDTH, 60);
  ctx.fillStyle = SAND;
  ctx.fillRect(0, 530, CANVAS_WIDTH, SCENE_HEIGHT - 530);

  // Jalan setapak dari gubuk ke gudang dan mercusuar.
  ctx.fillStyle = '#b99a62';
  ctx.beginPath();
  ctx.moveTo(180, 628);
  ctx.lineTo(260, 560);
  ctx.lineTo(1050, 560);
  ctx.lineTo(1120, 628);
  ctx.lineTo(180, 628);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a8874f';
  for (let i = 0; i < 9; i += 1) {
    ctx.beginPath();
    ctx.ellipse(300 + i * 90, 592 - (i % 2) * 4, 16, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rumpun rumput dan bunga liar.
  ctx.strokeStyle = '#4a6b35';
  ctx.lineWidth = 2;
  for (const [gx, gy] of [[60, 560], [350, 545], [620, 610], [980, 610], [1240, 555]]) {
    for (let b = -1; b <= 1; b += 1) {
      ctx.beginPath();
      ctx.moveTo(gx + b * 6, gy);
      ctx.quadraticCurveTo(gx + b * 9, gy - 14, gx + b * 12, gy - 20);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#e87a9a';
  ctx.beginPath();
  ctx.arc(355, 528, 4, 0, Math.PI * 2);
  ctx.arc(985, 596, 4, 0, Math.PI * 2);
  ctx.fill();
}

// --- Bangunan ---

function drawHut(ctx) {
  // Gubuk kayu Pak Darma dengan atap jerami.
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(70, 440, 190, 120);
  ctx.strokeStyle = '#5e3a20';
  ctx.lineWidth = 2;
  for (let x = 90; x < 260; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 440);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  ctx.fillStyle = '#c9a35a';
  ctx.beginPath();
  ctx.moveTo(50, 445);
  ctx.lineTo(165, 385);
  ctx.lineTo(280, 445);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a2a';
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    ctx.moveTo(70 + i * 44, 432);
    ctx.lineTo(120 + i * 22, 400);
    ctx.stroke();
  }
  // Jendela hangat.
  ctx.fillStyle = '#ffcf6e';
  ctx.fillRect(95, 470, 40, 40);
  ctx.strokeStyle = '#5e3a20';
  ctx.strokeRect(95, 470, 40, 40);
  ctx.beginPath();
  ctx.moveTo(115, 470);
  ctx.lineTo(115, 510);
  ctx.moveTo(95, 490);
  ctx.lineTo(135, 490);
  ctx.stroke();
  // Pintu gubuk.
  ctx.fillStyle = '#4e3018';
  ctx.fillRect(190, 480, 46, 80);
  ctx.fillStyle = '#d8a93c';
  ctx.beginPath();
  ctx.arc(228, 522, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawGudang(ctx, state) {
  // Gudang kayu di tengah adegan.
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(720, 350, 200, 210);
  ctx.strokeStyle = '#4e3018';
  ctx.lineWidth = 2;
  for (let x = 745; x < 920; x += 25) {
    ctx.beginPath();
    ctx.moveTo(x, 350);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a5a34';
  ctx.beginPath();
  ctx.moveTo(700, 355);
  ctx.lineTo(820, 300);
  ctx.lineTo(940, 355);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GUDANG', 820, 330);

  if (state.flags.doorOpen) {
    // Pintu terbuka: interior gelap, peti dan kunci terlihat.
    ctx.fillStyle = '#17101f';
    ctx.fillRect(748, 362, 144, 198);
    ctx.fillStyle = '#5e3a20';
    ctx.fillRect(748, 362, 12, 198);
    // Peti besi di dalam.
    ctx.fillStyle = '#4a4a58';
    ctx.fillRect(778, 480, 110, 62);
    ctx.fillStyle = '#33333f';
    ctx.fillRect(778, 480, 110, 18);
    ctx.strokeStyle = '#d8a93c';
    ctx.lineWidth = 3;
    ctx.strokeRect(826, 500, 16, 20);
    if (state.flags.chestOpen) {
      ctx.fillStyle = '#7a6a9e';
      ctx.fillRect(782, 462, 102, 18);
    }
    // Kunci kuningan di gantungan dinding.
    if (!state.flags.keyTaken) {
      ctx.fillStyle = '#d8a93c';
      ctx.beginPath();
      ctx.arc(838, 400, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(838, 409);
      ctx.lineTo(838, 432);
      ctx.moveTo(838, 424);
      ctx.lineTo(848, 424);
      ctx.stroke();
    }
  } else {
    // Pintu tertutup dengan gembok.
    ctx.fillStyle = '#4e3018';
    ctx.fillRect(748, 362, 144, 198);
    ctx.strokeStyle = '#2e1c0e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(820, 362);
    ctx.lineTo(820, 560);
    ctx.stroke();
    ctx.fillStyle = '#8a8a96';
    ctx.fillRect(810, 450, 22, 26);
    ctx.strokeStyle = '#8a8a96';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(821, 450, 9, Math.PI, 0);
    ctx.stroke();
  }
}

function drawBarrel(ctx) {
  ctx.fillStyle = '#7a5230';
  ctx.beginPath();
  ctx.ellipse(455, 495, 38, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(417, 495, 76, 78);
  ctx.beginPath();
  ctx.ellipse(455, 573, 38, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(417, 515);
  ctx.lineTo(493, 515);
  ctx.moveTo(417, 552);
  ctx.lineTo(493, 552);
  ctx.stroke();
  // Ikan asin menyembul dari tong.
  ctx.fillStyle = '#d8b25e';
  ctx.beginPath();
  ctx.ellipse(448, 488, 16, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(432, 486);
  ctx.lineTo(424, 480);
  ctx.lineTo(424, 492);
  ctx.closePath();
  ctx.fill();
}

function drawLighthouse(ctx, state, time) {
  // Menara bergaris merah-putih.
  const bands = ['#f5edd8', '#c0392b', '#f5edd8', '#c0392b', '#f5edd8'];
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = bands[i];
    ctx.fillRect(1075 + i * 2, 150 + i * 78, 118 - i * 4, 78);
  }
  ctx.strokeStyle = '#7a3a30';
  ctx.lineWidth = 2;
  ctx.strokeRect(1075, 150, 118, 392);
  // Balkon dan ruang kaca lentera.
  ctx.fillStyle = '#3a3a48';
  ctx.fillRect(1062, 128, 144, 24);
  ctx.fillStyle = state.flags.lanternLit ? '#ffe9a8' : '#8a97a8';
  ctx.fillRect(1082, 62, 104, 66);
  ctx.strokeStyle = '#2b2b36';
  ctx.lineWidth = 4;
  ctx.strokeRect(1082, 62, 104, 66);
  ctx.beginPath();
  ctx.moveTo(1134, 62);
  ctx.lineTo(1134, 128);
  ctx.moveTo(1082, 95);
  ctx.lineTo(1186, 95);
  ctx.stroke();
  // Atap kerucut ruang lentera.
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(1072, 62);
  ctx.lineTo(1134, 22);
  ctx.lineTo(1196, 62);
  ctx.closePath();
  ctx.fill();

  // Tangga batu menuju pintu mercusuar.
  ctx.fillStyle = '#8a8a96';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(1030 - i * 8, 545 - i * 9, 120 + i * 8, 9);
  }
  ctx.fillStyle = '#4e3018';
  ctx.fillRect(1108, 470, 52, 72);

  // Sorot cahaya berputar saat lentera menyala.
  if (state.flags.lanternLit) {
    const angle = -0.5 + Math.sin(time * 0.6) * 0.55;
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(1134, 95);
    const reach = 1150;
    const spread = 0.16;
    ctx.lineTo(1134 + Math.cos(angle - spread) * reach, 95 + Math.sin(angle - spread) * reach);
    ctx.lineTo(1134 + Math.cos(angle + spread) * reach, 95 + Math.sin(angle + spread) * reach);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 233, 168, 0.5)';
    ctx.beginPath();
    ctx.arc(1134, 95, 26, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --- Tokoh ---

function drawPakDarma(ctx, state) {
  const x = 205;
  const y = 545;
  // Jubah dan sarung.
  ctx.fillStyle = '#3f6b4f';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x - 18, y - 78);
  ctx.lineTo(x + 18, y - 78);
  ctx.lineTo(x + 26, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a35a';
  ctx.fillRect(x - 26, y - 12, 52, 12);
  // Kepala, janggut putih, dan peci.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 96, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f5f5f5';
  ctx.beginPath();
  ctx.arc(x, y - 84, 13, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(x, y - 108, 16, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 16, y - 110, 32, 6);
  // Tangan memegang tongkat.
  ctx.strokeStyle = '#5e3a20';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 24, y - 60);
  ctx.lineTo(x + 30, y);
  ctx.stroke();
  void state;
}

function drawCat(ctx, state, time) {
  const fed = state.flags.catFed;
  const x = fed ? 640 : 745;
  const y = fed ? 585 : 568;
  const purr = fed ? Math.sin(time * 6) * 2 : 0;
  ctx.fillStyle = '#d88a3c';
  // Badan.
  ctx.beginPath();
  ctx.ellipse(x, y, 42, fed ? 16 : 24, 0, 0, Math.PI * 2);
  ctx.fill();
  // Kepala dan telinga.
  ctx.beginPath();
  ctx.arc(x + 38, y - 22 + purr, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 26, y - 34 + purr);
  ctx.lineTo(x + 30, y - 48 + purr);
  ctx.lineTo(x + 38, y - 36 + purr);
  ctx.closePath();
  ctx.moveTo(x + 42, y - 36 + purr);
  ctx.lineTo(x + 48, y - 48 + purr);
  ctx.lineTo(x + 52, y - 34 + purr);
  ctx.closePath();
  ctx.fill();
  // Ekor melengkung.
  ctx.strokeStyle = '#d88a3c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x - 40, y);
  ctx.quadraticCurveTo(x - 58, y - 8, x - 52, y - 30 + Math.sin(time * 2) * 4);
  ctx.stroke();
  // Belang dan mata.
  ctx.strokeStyle = '#8a5a20';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 14, y - 20);
  ctx.lineTo(x - 10, y - 6);
  ctx.moveTo(x + 2, y - 22);
  ctx.lineTo(x + 6, y - 8);
  ctx.stroke();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(x + 43, y - 24 + purr, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (fed) {
    // Kumis puas dan hati kecil saat sudah diberi makan.
    ctx.fillStyle = '#e87a9a';
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('♥', x + 38, y - 56 + purr);
  }
}

function drawCharacter(ctx, state) {
  const p = state.player;
  const bob = p.walking ? Math.abs(Math.sin(p.stepPhase)) * 4 : 0;
  const x = p.x;
  const y = p.y - bob;
  const dir = p.facing;

  // Kaki: melangkah bergantian saat berjalan.
  const swing = p.walking ? Math.sin(p.stepPhase) * 12 : 0;
  ctx.strokeStyle = '#2b2b36';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, y - 42);
  ctx.lineTo(x - 6 + swing, y);
  ctx.moveTo(x, y - 42);
  ctx.lineTo(x + 6 - swing, y);
  ctx.stroke();

  // Baju batik biru dan lengan.
  ctx.fillStyle = '#2e5f8a';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 42);
  ctx.lineTo(x - 13, y - 86);
  ctx.lineTo(x + 13, y - 86);
  ctx.lineTo(x + 16, y - 42);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffcf6e';
  ctx.beginPath();
  ctx.arc(x - 4, y - 66, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 5, y - 56, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e5f8a';
  ctx.lineWidth = 6;
  const armSwing = p.walking ? Math.sin(p.stepPhase) * 8 : 0;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 82);
  ctx.lineTo(x - 20, y - 52 + armSwing);
  ctx.moveTo(x + 12, y - 82);
  ctx.lineTo(x + 20, y - 52 - armSwing);
  ctx.stroke();

  // Kepala, rambut, dan topi caping.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 100, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d1d24';
  ctx.beginPath();
  ctx.arc(x, y - 106, 14, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#c9a35a';
  ctx.beginPath();
  ctx.ellipse(x, y - 112, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2118';
  ctx.beginPath();
  ctx.arc(x + dir * 6, y - 100, 2, 0, Math.PI * 2);
  ctx.fill();
}

// --- Penanda hotspot, hujan, dan bilah antarmuka ---

function drawHotspotMarkers(ctx, state, time) {
  const spots = visibleHotspots(state);
  const pulse = 0.55 + Math.sin(time * 3) * 0.25;
  for (const spot of spots) {
    ctx.save();
    ctx.strokeStyle = `rgba(255, 215, 110, ${pulse})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.strokeRect(spot.x, spot.y, spot.w, spot.h);
    ctx.setLineDash([]);
    // Berlian kecil berdenyut di atas hotspot.
    const mx = spot.x + spot.w / 2;
    const my = spot.y - 12;
    ctx.fillStyle = `rgba(255, 215, 110, ${0.7 + Math.sin(time * 3) * 0.3})`;
    ctx.beginPath();
    ctx.moveTo(mx, my - 8);
    ctx.lineTo(mx + 7, my);
    ctx.lineTo(mx, my + 8);
    ctx.lineTo(mx - 7, my);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawHoverLabel(ctx, hover) {
  if (!hover) return;
  const text = `${hover.verb}: ${hover.label}`;
  ctx.font = 'bold 15px sans-serif';
  const width = ctx.measureText(text).width + 24;
  const x = Math.min(Math.max(hover.mouseX + 16, 8), CANVAS_WIDTH - width - 8);
  const y = Math.min(Math.max(hover.mouseY - 34, 8), SCENE_HEIGHT - 34);
  ctx.fillStyle = HOTSPOT_LABEL_BACKGROUND;
  ctx.beginPath();
  ctx.roundRect(x, y, width, 28, 6);
  ctx.fill();
  ctx.fillStyle = HOTSPOT_LABEL_TEXT;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 12, y + 15);
}

function drawRain(ctx, time) {
  ctx.strokeStyle = 'rgba(200, 215, 235, 0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 60; i += 1) {
    const rx = (i * 97 + time * 160) % (CANVAS_WIDTH + 40) - 20;
    const ry = (i * 53 + time * 320) % SCENE_HEIGHT;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 16);
    ctx.stroke();
  }
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = PANEL_BACKGROUND;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 44);
  ctx.fillStyle = PANEL_BORDER;
  ctx.fillRect(0, 44, CANVAS_WIDTH, 2);
  ctx.fillStyle = '#ffd76e';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(GAME_TITLE, 16, 23);
  ctx.fillStyle = '#cbb8ea';
  ctx.font = '14px sans-serif';
  ctx.fillText(GAME_SUBTITLE, 260, 23);
  ctx.fillStyle = '#f5edd8';
  ctx.textAlign = 'right';
  ctx.fillText(OBJECTIVE_TEXT, CANVAS_WIDTH - 16, 23);
  void state;
}

function drawDialogueBar(ctx, state) {
  const y = DIALOGUE_Y;
  ctx.fillStyle = PANEL_BACKGROUND;
  ctx.fillRect(0, y, CANVAS_WIDTH, DIALOGUE_HEIGHT);
  ctx.fillStyle = PANEL_BORDER;
  ctx.fillRect(0, y, CANVAS_WIDTH, 2);
  ctx.fillStyle = SPEAKER_TEXT;
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(state.dialogue.speaker, 24, y + 12);
  ctx.fillStyle = DIALOGUE_TEXT;
  ctx.font = '17px sans-serif';
  const lines = wrapText(ctx, state.dialogue.text, CANVAS_WIDTH - 48);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 24, y + 36 + i * 24);
  });
}

function drawVictoryBanner(ctx, state, time) {
  if (!state.flags.won) return;
  // Spanduk di pita atas adegan agar lentera yang menyala di tengah tetap terlihat.
  const glow = 0.75 + Math.sin(time * 2) * 0.15;
  const bannerX = (CANVAS_WIDTH - 900) / 2;
  ctx.save();
  ctx.globalAlpha = glow;
  ctx.fillStyle = 'rgba(20, 14, 40, 0.85)';
  ctx.fillRect(bannerX, 52, 900, 118);
  ctx.strokeStyle = '#ffd76e';
  ctx.lineWidth = 3;
  ctx.strokeRect(bannerX + 6, 58, 888, 106);
  ctx.fillStyle = '#ffd76e';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LENTERA MENYALA!', CANVAS_WIDTH / 2, 100);
  ctx.fillStyle = '#f5edd8';
  ctx.font = '18px sans-serif';
  ctx.fillText('Cahaya Teluk Senja kembali menyapu laut — desa aman malam ini.', CANVAS_WIDTH / 2, 134);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = '#cbb8ea';
  ctx.fillText('Klik di mana saja untuk bermain lagi.', CANVAS_WIDTH / 2, 158);
  ctx.restore();
}

// --- Adegan ruang lentera ---

function drawLenteraRoom(ctx, state, time) {
  // Dinding batu melingkar dan lantai kayu.
  const gradient = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  gradient.addColorStop(0, '#3a3348');
  gradient.addColorStop(1, '#241d33');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);
  ctx.strokeStyle = '#17101f';
  ctx.lineWidth = 2;
  for (let y = 90; y < 480; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#5e4630';
  ctx.fillRect(0, 500, CANVAS_WIDTH, SCENE_HEIGHT - 500);
  ctx.fillStyle = '#4e3826';
  for (let x = 0; x < CANVAS_WIDTH; x += 90) {
    ctx.fillRect(x, 500, 3, SCENE_HEIGHT - 500);
  }

  // Jendela besar: badai di luar.
  ctx.fillStyle = '#101826';
  ctx.fillRect(130, 140, 200, 220);
  const storm = ctx.createLinearGradient(130, 140, 130, 360);
  storm.addColorStop(0, '#2b2350');
  storm.addColorStop(1, '#274b63');
  ctx.fillStyle = storm;
  ctx.fillRect(142, 152, 176, 196);
  ctx.strokeStyle = 'rgba(220, 240, 245, 0.6)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    const wy = 300 + row * 22;
    ctx.beginPath();
    for (let x = 142; x <= 318; x += 12) {
      const wave = Math.sin(x * 0.08 + time * 2 + row) * 4;
      if (x === 142) ctx.moveTo(x, wy + wave);
      else ctx.lineTo(x, wy + wave);
    }
    ctx.stroke();
  }
  if (Math.sin(time * 0.7) > 0.86) {
    ctx.strokeStyle = 'rgba(255, 240, 180, 0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(230, 160);
    ctx.lineTo(218, 200);
    ctx.lineTo(232, 208);
    ctx.lineTo(216, 250);
    ctx.stroke();
  }
  ctx.strokeStyle = '#8a6a42';
  ctx.lineWidth = 8;
  ctx.strokeRect(130, 140, 200, 220);
  ctx.beginPath();
  ctx.moveTo(230, 140);
  ctx.lineTo(230, 360);
  ctx.moveTo(130, 250);
  ctx.lineTo(330, 250);
  ctx.stroke();

  // Lentera besar di tengah: kuningan, kaca, dan api.
  ctx.fillStyle = '#6b5636';
  ctx.fillRect(600, 430, 70, 40);
  ctx.fillStyle = '#d8a93c';
  ctx.fillRect(585, 410, 100, 24);
  ctx.fillStyle = state.flags.lanternLit ? 'rgba(255, 233, 168, 0.95)' : 'rgba(160, 175, 190, 0.75)';
  ctx.beginPath();
  ctx.moveTo(575, 410);
  ctx.lineTo(595, 240);
  ctx.lineTo(675, 240);
  ctx.lineTo(695, 410);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a42';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(595, 240);
  ctx.lineTo(575, 410);
  ctx.moveTo(675, 240);
  ctx.lineTo(695, 410);
  ctx.moveTo(635, 240);
  ctx.lineTo(635, 410);
  ctx.stroke();
  ctx.fillStyle = '#8a2a20';
  ctx.beginPath();
  ctx.moveTo(580, 240);
  ctx.lineTo(635, 195);
  ctx.lineTo(690, 240);
  ctx.closePath();
  ctx.fill();
  if (state.flags.wickInstalled || state.flags.lanternLit) {
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(635, 410);
    ctx.lineTo(635, 330);
    ctx.stroke();
  }
  if (state.flags.lanternLit) {
    // Api dan sorot cahaya keluar jendela.
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.ellipse(635, 315, 16, 26 + Math.sin(time * 9) * 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.ellipse(635, 322, 8, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(635, 320, 90 + Math.sin(time * 3) * 10, 0, Math.PI * 2);
    ctx.fill();
    // Sorot cahaya miring keluar lewat jendela badai.
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.moveTo(620, 300);
    ctx.lineTo(150, 170);
    ctx.lineTo(150, 340);
    ctx.lineTo(620, 340);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Meja dengan buku catatan dan tangga turun.
  ctx.fillStyle = '#5e3a20';
  ctx.fillRect(930, 480, 140, 14);
  ctx.fillRect(945, 494, 12, 66);
  ctx.fillRect(1043, 494, 12, 66);
  ctx.fillStyle = '#7a2a2a';
  ctx.fillRect(965, 452, 70, 30);
  ctx.fillStyle = '#f5edd8';
  ctx.fillRect(970, 456, 60, 22);
  ctx.strokeStyle = '#2b2118';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(976, 462 + i * 6);
    ctx.lineTo(1024, 462 + i * 6);
    ctx.stroke();
  }
  ctx.fillStyle = '#8a8a96';
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(1150 + i * 6, 560 - i * 12, 110 - i * 6, 12);
  }
  ctx.fillStyle = '#cbb8ea';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RUANG LENTERA', CANVAS_WIDTH / 2, 80);
}

// --- Gambar satu frame penuh ---

export function renderFrame(ctx, state, hover, time) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  if (state.scene === 'lentera') {
    drawLenteraRoom(ctx, state, time);
  } else {
    drawSky(ctx, time, state.flags.lanternLit);
    drawSea(ctx, time);
    drawGround(ctx);
    drawHut(ctx);
    drawGudang(ctx, state);
    drawBarrel(ctx);
    drawLighthouse(ctx, state, time);
    drawPakDarma(ctx, state);
    drawCat(ctx, state, time);
    drawCharacter(ctx, state);
    drawRain(ctx, time);
  }
  if (state.scene === 'lentera') {
    drawCharacter(ctx, state);
  }
  drawHotspotMarkers(ctx, state, time);
  drawTopBar(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state);
  drawHoverLabel(ctx, hover);
  drawVictoryBanner(ctx, state, time);
}
