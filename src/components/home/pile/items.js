// Fitas, livros e cartuchos. As capas são originais: em vez de título, cada uma traz um registro.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { L } from './locale.js';

const F = (px, w = 700, s = 112) => `${w} ${px}px "Archivo Variable"`;
const TAPES = [
  ['#64d2ff', 'Vi num domingo de chuva', 'Watched on a rainy Sunday'], ['#eafaff', 'Revi três vezes', 'Rewatched three times'], ['#2f9fd0', 'A temporada inteira numa noite', 'The whole season in one night'],
  ['#ff9f7a', 'Dormi na metade', 'Fell asleep halfway'], ['#bdeeff', 'Chorei no final', 'Cried at the end'], ['#1d6d94', 'Quero assistir', 'Want to watch'],
];
const BOOKS = [
  ['#c9562f', '#ffe2b8', 'Li em duas noites', 'Read in two nights', 0], ['#f0b46a', '#5b2413', 'Parei na página 100', 'Stopped at page 100', 1], ['#f6ead6', '#a4472f', 'Emprestei e não voltou', 'Lent it, never saw it again', 2],
  ['#5b2b20', '#f0b46a', 'Reli dez anos depois', 'Reread ten years later', 3], ['#e38f3d', '#3a1a10', 'Estou lendo', 'Reading', 4], ['#7d3a24', '#ffd9a0', 'Larguei no capítulo 3', 'Dropped at chapter 3', 5], ['#d9a05a', '#fff6e6', 'Quero ler', 'Want to read', 6],
];
const CARTS = [
  ['#a99bff', '#1a1545', 'Zerei', 'Beat it', 0], ['#ece8ff', '#5b49c9', 'Pausei em março', 'Paused in March', 1], ['#6a57dd', '#e2dcff', 'Larguei no chefão', 'Dropped at the boss', 2],
  ['#c8f0c0', '#24504a', 'Só mais uma fase', 'One more level', 3], ['#3b2f8f', '#c9c0ff', 'Quero jogar', 'Want to play', 4], ['#ffb39a', '#4a1d3a', 'Joguei em dupla', 'Played in co-op', 5],
];

function cnv(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
function wrap(x, str, a, b, maxW, lh, align = 'left') {
  x.textAlign = align; const words = str.split(' '); let line = ''; const lines = [];
  for (const w of words) { const n = line ? `${line} ${w}` : w; if (x.measureText(n).width > maxW && line) { lines.push(line); line = w; } else line = n; }
  lines.push(line); lines.forEach((l, i) => x.fillText(l, a, b + i * lh)); return lines.length;
}
function fit(x, str, max, size, w = 700) { do { x.font = F(size, w); size -= 2; } while (x.measureText(str).width > max && size > 10); }

function tapeFront(col, str) {
  return cnv(768, 428, (x, w, h) => {
    x.fillStyle = '#17171b'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#212127'; x.beginPath(); x.roundRect(18, 18, w - 36, h - 36, 14); x.fill();
    x.fillStyle = col; x.beginPath(); x.roundRect(46, 40, w - 92, 150, 10); x.fill();
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(46, 160, w - 92, 6);
    x.fillStyle = '#04202e'; if (col === '#1d6d94') x.fillStyle = '#fff'; fit(x, str, w - 150, 62); x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillText(str, 72, 104);
    x.fillStyle = '#0a0a0c'; x.beginPath(); x.roundRect(110, 226, w - 220, 156, 18); x.fill();
    for (const a of [220, w - 220]) {
      x.fillStyle = '#3a2a24'; x.beginPath(); x.arc(a, 304, a < 300 ? 72 : 54, 0, 7); x.fill();
      x.fillStyle = '#e9e9ee'; x.beginPath(); x.arc(a, 304, 34, 0, 7); x.fill(); x.fillStyle = '#17171b'; x.beginPath(); x.arc(a, 304, 20, 0, 7); x.fill();
      x.fillStyle = '#e9e9ee'; for (let i = 0; i < 6; i++) { x.save(); x.translate(a, 304); x.rotate(i * 1.047); x.fillRect(-4, 12, 8, 12); x.restore(); }
    }
    x.fillStyle = 'rgba(180,230,255,.07)'; x.beginPath(); x.moveTo(300, 226); x.lineTo(420, 226); x.lineTo(320, 382); x.lineTo(200, 382); x.fill();
  });
}
function tapeSpine(col, str) { return cnv(768, 108, (x, w, h) => { x.fillStyle = '#17171b'; x.fillRect(0, 0, w, h); x.fillStyle = col; x.fillRect(60, 18, w - 120, h - 36); x.fillStyle = col === '#1d6d94' ? '#fff' : '#04202e'; fit(x, str, w - 180, 46); x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(str, w / 2, h / 2 + 2); }); }

const ART = [
  (x, w, h, c) => { x.fillStyle = c; for (let i = 0; i < 2; i++) { x.beginPath(); x.arc(w * (0.36 + i * 0.28), h * 0.66, w * 0.24, 0, 7); x.globalAlpha = i ? 0.55 : 1; x.fill(); } x.globalAlpha = 1; },
  (x, w, h, c) => { x.fillStyle = c; for (let i = 0; i < 7; i++) x.fillRect(w * 0.1, h * (0.5 + i * 0.06), w * (i === 3 ? 0.42 : 0.8), h * 0.028); },
  (x, w, h, c) => { x.strokeStyle = c; x.lineWidth = 9; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(w / 2, h * 0.92, w * (0.1 + i * 0.075), Math.PI, 0); x.stroke(); } },
  (x, w, h, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(w * 0.1, h * 0.9); x.lineTo(w * 0.42, h * 0.48); x.lineTo(w * 0.62, h * 0.72); x.lineTo(w * 0.72, h * 0.6); x.lineTo(w * 0.9, h * 0.9); x.fill(); x.beginPath(); x.arc(w * 0.74, h * 0.46, w * 0.07, 0, 7); x.fill(); },
  (x, w, h, c) => { x.fillStyle = c; for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(w * (0.16 + i * 0.136), h * (0.54 + j * 0.085), w * (0.02 + ((i + j) % 4) * 0.012), 0, 7); x.fill(); } },
  (x, w, h, c) => { x.fillStyle = c; x.save(); x.translate(w / 2, h * 0.7); x.rotate(0.35); x.fillRect(-w * 0.3, -w * 0.05, w * 0.6, w * 0.1); x.rotate(-0.7); x.fillRect(-w * 0.3, -w * 0.05, w * 0.6, w * 0.1); x.restore(); },
  (x, w, h, c) => { x.fillStyle = c; x.beginPath(); x.arc(w / 2, h * 0.7, w * 0.27, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; x.globalCompositeOperation = 'source-over'; },
];
function bookCover(bg, fg, str, k, w = 480, h = 700) {
  return cnv(w, h, (x) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); ART[k](x, w, h, fg); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(22, 0, 7, h); x.fillStyle = fg; x.font = F(68); x.textBaseline = 'alphabetic'; wrap(x, str, 54, 110, w - 90, 68); });
}
function bookSpine(bg, fg, str, w, h) { return cnv(w, h, (x) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.fillRect(0, 34, w, 10); x.fillRect(0, h - 44, w, 10); x.translate(w / 2, h / 2); x.rotate(Math.PI / 2); fit(x, str, h - 150, Math.min(64, w * 0.52)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(str, 0, 3); }); }
const pages = (bg, vertical) => cnv(64, 256, (x, w, h) => { x.fillStyle = '#f7ecd8'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,80,40,.22)'; for (let i = 6; i < w; i += 5) x.fillRect(i, 0, 1.4, h); x.fillStyle = bg; x.fillRect(0, 0, 6, h); x.fillRect(w - 6, 0, 6, h); if (vertical) return; });
const pagesH = (bg) => cnv(256, 64, (x, w, h) => { x.fillStyle = '#f7ecd8'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,80,40,.22)'; for (let i = 6; i < h; i += 5) x.fillRect(0, i, w, 1.4); x.fillStyle = bg; x.fillRect(0, 0, w, 6); x.fillRect(0, h - 6, w, 6); x.fillRect(0, 0, 8, h); });

function cartFront(bg, fg, str, k) {
  return cnv(560, 624, (x, w, h) => {
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(0,0,0,.16)'; for (let i = 0; i < 7; i++) { x.fillRect(0, 26 + i * 18, 58, 9); x.fillRect(w - 58, 26 + i * 18, 58, 9); }
    x.fillStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.roundRect(82, 22, w - 164, 84, 42); x.fill();
    x.fillStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.roundRect(60, 134, w - 120, 424, 22); x.fill();
    x.fillStyle = fg; x.beginPath(); x.roundRect(68, 142, w - 136, 408, 16); x.fill();
    x.save(); x.beginPath(); x.roundRect(68, 142, w - 136, 408, 16); x.clip(); x.fillStyle = bg;
    const u = 30, S = [['.##..##.', '########', '########', '.######.', '..####..', '...##...'], ['##..##', '##..##', '##..##', '##..##', '##..##'], ['..####..', '.######.', '##.##.##', '########', '.######.', '.#.##.#.'], ['...##...', '...##...', '########', '########', '...##...', '...##...'], ['#.......', '###.....', '#####...', '######..', '#####...', '###.....', '#.......'], ['.##.', '####', '####', '.##.', '####', '####', '####']][k];
    const ox = w / 2 - (S[0].length * u) / 2, oy = 548 - S.length * u - 26; S.forEach((r, j) => [...r].forEach((c, i) => c === '#' && x.fillRect(ox + i * u, oy + j * u, u + 0.5, u + 0.5))); x.restore();
    x.fillStyle = bg; x.font = F(48); x.textBaseline = 'alphabetic'; wrap(x, str, w / 2, 204, w - 176, 48, 'center');
    x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.moveTo(w / 2 - 22, h - 46); x.lineTo(w / 2 + 22, h - 46); x.lineTo(w / 2, h - 18); x.fill();
  });
}

export function createItems(per, aniso) {
  const groups = [], redraw = [];
  const live = (make) => { const t = new THREE.CanvasTexture(make()); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; redraw.push(() => { const c = make(); t.image = c; t.needsUpdate = true; }); return t; };
  const M = (o) => new THREE.MeshStandardMaterial({ envMapIntensity: 0.7, ...o });
  const push = (kind, size, r, mats, v) => {
    const geo = new RoundedBoxGeometry(...size, 3, r); const mesh = new THREE.InstancedMesh(geo, mats, per[kind][v]);
    mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; groups.push({ kind, size, mesh, v });
  };
  TAPES.forEach(([c, pt, en], v) => { const dark = M({ color: '#1a1a1e', roughness: 0.42 }), front = M({ map: live(() => tapeFront(c, L(pt, en))), roughness: 0.42 }), sp = M({ map: live(() => tapeSpine(c, L(pt, en))), roughness: 0.5 }); push('screen', [2.3, 1.28, 0.34], 0.05, [dark, dark, sp, sp, front, front], v); });
  BOOKS.forEach(([bg, fg, pt, en, k], v) => {
    const d = 0.3 + (v % 4) * 0.07, h = 1.8 + ((v * 3) % 5) * 0.07, w = 1.28 + (v % 3) * 0.05; const cover = M({ map: live(() => bookCover(bg, fg, L(pt, en), k)), roughness: 0.78 }), back = M({ color: bg, roughness: 0.8 });
    const pv = M({ map: live(() => pages(bg, true)), roughness: 0.95 }), ph = M({ map: live(() => pagesH(bg)), roughness: 0.95 });
    push('books', [w, h, d], 0.022, [pv, M({ map: live(() => bookSpine(bg, fg, L(pt, en), Math.round(d * 330), 700)), roughness: 0.78 }), ph, ph, cover, back], v);
  });
  CARTS.forEach(([bg, fg, pt, en, k], v) => { const s = M({ color: bg, roughness: 0.5 }); push('games', [1.3, 1.45, 0.28], 0.07, [s, s, s, s, M({ map: live(() => cartFront(bg, fg, L(pt, en), k)), roughness: 0.48 }), s], v); });
  return groups;
}
export const VARIANTS = { screen: TAPES.length, books: BOOKS.length, games: CARTS.length };
