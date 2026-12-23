import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { L, reducedMotion } from './locale.js';
import { stacked, createStory, clamp, mix, smooth, damp, keyed, rng } from './story.js';
import { createPhone } from './phone.js';
import { createMotion } from './motion.js';
import { createItems, VARIANTS } from './items.js';

let stage, sections, story, renderer;

// Chamada uma vez, depois que o texto da página já apareceu.
export async function startPile() {
  stage = document.getElementById('stage');
  sections = [...document.querySelectorAll('.scene')];
  story = createStory(sections);
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch {}
  if (!renderer) { document.documentElement.classList.add('sem-3d'); return; }
  await Promise.all([RAPIER.init(), document.fonts.load('700 40px "Archivo Variable"')]);
  start();
}

function start() {
  const mobile0 = innerWidth <= 820;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile0 ? 1.75 : 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.NeutralToneMapping;
  stage.append(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42;
  const key = new THREE.DirectionalLight(0xffffff, 3.1); key.position.set(-5, 13, 9); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -13, right: 13, top: 11, bottom: -9, near: 1, far: 40 }); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.03; key.shadow.radius = 4;
  const rim = new THREE.DirectionalLight(0x64d2ff, 1.6); rim.position.set(9, 5, -9); scene.add(key, key.target, rim);
  // sombra no chão, com borda que some
  const gc = document.createElement('canvas'); gc.width = gc.height = 256; { const x = gc.getContext('2d'), g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  const floorMat = new THREE.MeshStandardMaterial({ color: '#2a2a2f', map: new THREE.CanvasTexture(gc), transparent: true, roughness: 0.6, envMapIntensity: 0.3 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 18).rotateX(-Math.PI / 2), floorMat); floor.receiveShadow = true; scene.add(floor);

  /* objetos */
  const total = mobile0 ? { screen: 16, books: 20, games: 16 } : { screen: 38, books: 42, games: 36 };
  const per = {}; for (const k in total) per[k] = Array.from({ length: VARIANTS[k] }, (_, v) => Math.floor(total[k] / VARIANTS[k]) + (v < total[k] % VARIANTS[k] ? 1 : 0));
  const groups = createItems(per, renderer.capabilities.getMaxAnisotropy());
  const root = new THREE.Group(); scene.add(root); const items = [], r = rng(20);
  const seq = { screen: 0, books: 0, games: 0 }, most = Math.max(...groups.map((g) => g.mesh.count));
  for (let i = 0; i < most; i++) for (const g of groups) if (i < g.mesh.count) items.push({ g, mesh: g.mesh, i, kind: g.kind, size: g.size, n: seq[g.kind]++, id: items.length, delay: r(), rnd: [r(), r(), r(), r()], hover: 0, p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 1 });
  groups.forEach((g) => { root.add(g.mesh); g.mesh.userData.items = items.filter((o) => o.mesh === g.mesh).sort((a, b) => a.i - b.i); });
  const byKind = { screen: items.filter((o) => o.kind === 'screen'), books: items.filter((o) => o.kind === 'books'), games: items.filter((o) => o.kind === 'games') };

  /* física */
  const world = new RAPIER.World({ x: 0, y: -16, z: 0 });
  let walls = [], vw, vh, mobile, viewH = 12.6, heroD = 23.5, pileW = 14;
  const addWall = (hx, hy, hz, x, y, z) => walls.push(world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z).setFriction(lid ? 0.25 : 0.8)));
  let lid = false; // teto, para nada sair pela parte de cima quando o celular vira
  const layout = () => {
    vw = stage.clientWidth; vh = stage.clientHeight; mobile = stacked(); renderer.setSize(vw, vh, false); camera.aspect = vw / vh; camera.updateProjectionMatrix();
    heroD = mobile ? 30 : 23.5; viewH = 2 * heroD * Math.tan(Math.PI / 12);
    pileW = Math.max(4.6, viewH * (vw / vh) * 0.94); walls.forEach((w) => world.removeCollider(w, true)); walls = [];
    const h = pileW / 2; addWall(30, 1, 30, 0, -1, 0); addWall(1, 30, 8, -h - 1, 29, 0); addWall(1, 30, 8, h + 1, 29, 0); addWall(30, 30, 1, 0, 29, -2.9); addWall(30, 30, 1, 0, 29, 3.1); if (lid) addWall(30, 1, 30, 0, viewH + 1, 0);
  };
  layout();
  items.forEach((o, k) => {
    const [a, b, c] = o.rnd, y = 9 + k * (mobile0 ? 0.62 : 0.3) + a;
    const e = new THREE.Quaternion().setFromEuler(new THREE.Euler(a * 6, b * 6, c * 6));
    o.body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(mix(mobile0 ? -0.5 : -0.36, 0.5, b) * (pileW - 2.6), y, (c - 0.5) * 2.6).setRotation(e).setAngvel({ x: a * 4 - 2, y: 0, z: c * 4 - 2 }).setLinearDamping(0.12).setAngularDamping(0.4).setCcdEnabled(true));
    o.half = o.size.map((n) => n / 2); world.createCollider(RAPIER.ColliderDesc.roundCuboid(...o.half.map((n) => n - 0.03), 0.03).setFriction(0.62).setRestitution(0.14).setDensity(1), o.body);
  });
  let resizeT; addEventListener('resize', () => { clearTimeout(resizeT); resizeT = setTimeout(() => { layout(); items.forEach((o) => { const p = o.body.translation(); o.body.setTranslation({ x: clamp(p.x, -pileW / 2 + 1, pileW / 2 - 1), y: p.y + 0.02, z: p.z }, true); }); }, 120); });
  if (reducedMotion) for (let i = 0; i < 700; i++) world.step();
  const readBodies = () => items.forEach((o) => { const p = o.body.translation(), q = o.body.rotation(); if (p.y < -6 || Math.abs(p.x) > 40 || (lid && p.y > viewH + 3)) { o.body.setTranslation({ x: 0, y: 9, z: 0 }, true); o.body.setLinvel({ x: 0, y: 0, z: 0 }, true); } o.p.set(p.x, p.y, p.z); o.q.set(q.x, q.y, q.z, q.w); });
  readBodies();
  const shake = () => { items.forEach((o) => { o.body.applyImpulse({ x: (Math.random() - 0.5) * 9, y: 3 + Math.random() * 6.5, z: (Math.random() - 0.5) * 3 }, true); o.body.applyTorqueImpulse({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 }, true); }); };
  /* o movimento do celular vira a gravidade da pilha */
  const shakeBtn = document.getElementById('shake'), motion = createMotion(() => { shakeBtn.textContent = shakeBtn.dataset.motion; }), felt = { x: 0, y: -16 }; let joltAt = 0;
  const feel = () => {
    if (!motion.on) return;
    if (!lid && items.every((o) => o.p.y < viewH - 1)) { lid = true; layout(); items.forEach((o) => o.body.collider(0).setFriction(0.3)); } // solta a pilha para escorregar
    if (!lid) return; world.gravity = { x: motion.x, y: motion.y, z: 0 };
    const j = motion.jolt, now = performance.now();
    if (j && now - joltAt > 150) { // balançar joga os objetos no sentido do tranco, cada um do seu jeito
      joltAt = now; motion.jolt = null; const k = Math.min(1.5, j.force / 16);
      items.forEach((o) => { const m = o.body.mass(); o.body.applyImpulse({ x: (j.x * 7 + (Math.random() - 0.5) * 7) * k * m, y: (j.y * 5 + Math.random() * 7) * k * m, z: (Math.random() - 0.5) * 3 * k * m }, true); o.body.applyTorqueImpulse({ x: (Math.random() - 0.5) * k * m, y: (Math.random() - 0.5) * k * m, z: (Math.random() - 0.5) * k * m }, true); });
    }
    if (Math.hypot(motion.x - felt.x, motion.y - felt.y) > 0.7) { felt.x = motion.x; felt.y = motion.y; items.forEach((o) => o.body.wakeUp()); }
  };
  shakeBtn.addEventListener('click', () => { shake(); motion.enable(true); });
  motion.enable(); // Android começa sozinho; o iPhone pergunta só no toque do botão

  /* arrumações: cada cena devolve posição, giro e escala de um objeto */
  const eul = new THREE.Euler(), tmpQ = new THREE.Quaternion(), out = { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 1 };
  const set = (o, x, y, z, rx, ry, rz, s = 1) => { o.p.set(x, y, z); o.q.setFromEuler(eul.set(rx, ry, rz)); o.s = s; return o; };
  let time = 0, local = { 1: 0, 2: 0 };
  const waiting = (o, w) => { return set(w, (mobile ? -8 : -5.5) + o.rnd[0] * 17 + Math.sin(time * 0.2 + o.id) * 0.5, (mobile ? 3 : -3) + o.rnd[2] * 13, -14 - o.rnd[3] * 10, o.rnd[1] * 6 + time * 0.12, o.rnd[2] * 6 + time * 0.09, 0, 0.64); };
  // prateleiras: três fileiras, com a largura real de cada livro
  const SH = mobile0 ? 3.35 : 6.3, shelfY = [5.42, 2.92, 0.42]; { let row = 0, x = 0; byKind.books.forEach((o) => { if (x + o.size[2] > SH - (row === 1 && !mobile0 ? 1.4 : 0.1) && row < 2) { row++; x = 0; } o.row = row; o.sx = -SH / 2 + 0.1 + x + o.size[2] / 2; x += o.size[2] + 0.025; o.off = x > SH; }); }
  const state = byKind.games.map((o, i) => [0, 3, 1, 3, 2, 4, 3, 0, 4, 2, 3, 0][i % 12]); byKind.games.forEach((o, i) => { o.col = state[i]; });
  const reflow = () => { const n = [0, 0, 0, 0, 0]; byKind.games.forEach((o) => { o.slot = n[o.col]++; }); }; reflow();
  const cal = { cols: mobile0 ? 13 : 26, rows: 7, u: 0.68 }; const cellIds = Array.from({ length: cal.cols * cal.rows }, (_, i) => i); { const q = rng(55); cellIds.sort((a, b) => (q() * 1.6 + (cal.cols - Math.floor(a / 7)) / cal.cols) - (q() * 1.6 + (cal.cols - Math.floor(b / 7)) / cal.cols)); }
  const calPos = (i, v) => { const c = Math.floor(i / 7), w = i % 7, a = -0.92; const x = (c - (cal.cols - 1) / 2) * cal.u, y = ((cal.rows - 1) / 2 - w) * cal.u; return v.set(x, 2.45 + y * Math.cos(a), 1.2 + y * Math.sin(a)); };
  const forms = [
    (o, w) => { w.p.copy(o.p); w.q.copy(o.q); w.s = 1; return w; },
    (o, w) => {
      if (o.kind !== 'screen') return waiting(o, w);
      const v = local[1] * 6, q = o.n - (Math.floor(v) + smooth((v % 1 - 0.55) / 0.45)), f = Math.max(0, -q);
      const up = q < 0 ? smooth(f) * 7 : 0;
      return set(w, (mobile ? -0.7 : -1.55) + Math.max(q, 0) * 0.47 + f * 2.2, 1.15 + up + o.hover * 0.75 + Math.sin(time * 1.4 - o.n * 0.42) * 0.03, 4.2 - Math.max(q, 0) * 0.86 + f * 1.4, -0.03 - f * 0.7, 0.34 + o.hover * 0.1, -f * 0.5, 1.2);
    },
    (o, w) => {
      if (o.kind !== 'books') return waiting(o, w);
      const h = o.hover, y = shelfY[o.row] + o.size[1] / 2;
      return set(w, o.sx, y + h * 0.1, 1.2 + h * 2.1, 0, Math.PI / 2 - h * 1.35, 0, o.off ? 0.001 : 1);
    },
    (o, w) => { if (o.kind !== 'games') return waiting(o, w); return set(w, (o.col - 2) * 1.56, 6.15 - o.slot * 0.47 + o.hover * 0.16, 0.4 + o.slot * 0.22 + o.hover * 0.25, -0.13, Math.sin(time * 0.8 + o.n) * 0.02, 0, 1); },
    (o, w) => { const id = cellIds[o.id]; if (id == null) return set(w, 0, -6, 0, 0, 0, 0, 0.001); calPos(id, w.p); w.p.z += 0.12 + o.hover * 0.5; w.p.y += 0.1 + o.hover * 0.4; w.q.setFromEuler(eul.set(-0.92 + o.hover * 0.6, 0, 0)); w.s = (0.58 / Math.max(o.size[0], o.size[1])) * (1 + o.hover * 1.3); return w; },
    (o, w) => { const ring = o.id % 3, a = (o.id / items.length) * Math.PI * 2 * 3 + time * (0.16 + ring * 0.03), d = 3.7 + ring * 0.7 + o.rnd[1] * 0.3; w.p.set(Math.cos(a) * d, 3.7 - Math.sin(a) * d * (vw < 700 ? 0.36 : 0.62) + (o.rnd[2] - 0.5) * 0.5, Math.sin(a) * d * 0.95); w.q.setFromEuler(eul.set(o.rnd[0] * 6 + time * 0.3, a + time * 0.2, o.rnd[3] * 6)); w.s = 0.27; return w; },
  ];

  /* peças de apoio */
  const boards = shelfY.map((y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(SH + 0.4, 0.09, 1.5), new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: 0.7 })); m.position.set(0, y - 0.05, 1.1); m.castShadow = m.receiveShadow = true; scene.add(m); return m; });
  const NAMES = () => [L('Quero jogar', 'Want to play'), L('Jogando', 'Playing'), L('Pausado', 'Paused'), L('Zerado', 'Beaten'), L('Largado', 'Dropped')];
  const SHN = () => [L('Quero ler', 'Want to read'), L('Lendo', 'Reading'), L('Lido', 'Read')];
  const label = (get, x, y, z, w, col, align) => { const c = document.createElement('canvas'); c.width = 512; c.height = 96; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const d = () => { const k = c.getContext('2d'); k.clearRect(0, 0, 512, 96); k.font = '600 60px "Archivo Variable"'; k.fillStyle = col; k.textBaseline = 'middle'; k.textAlign = align; k.fillText(get(), align === 'left' ? 4 : 256, 50); t.needsUpdate = true; }; d(); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 96 / 512), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); m.position.set(x, y, z); scene.add(m); return m; };
  const gLabels = [0, 1, 2, 3, 4].map((i) => label(() => NAMES()[i], (i - 2) * 1.56, 7.25, 0.4, 1.95, '#cfc7ff', 'center'));
  const bLabels = [0, 1, 2].map((i) => label(() => SHN()[i], -SH / 2 + 1.0, shelfY[i] - 0.32, 1.88, 2.2, '#ffdcae', 'left'));
  const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.6, 0.05), new THREE.MeshStandardMaterial({ color: '#26262c', roughness: 0.8 }), cellIds.length); tiles.receiveShadow = true; tiles.frustumCulled = false; scene.add(tiles);
  const phone = createPhone({ screen: 'ano', renderer, height: 5.4, body: 0x6b6b74 }); scene.add(phone);

  /* ponteiro */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9), plane = new THREE.Plane(), hitP = new THREE.Vector3(), dir = new THREE.Vector3();
  const ptr = { x: 0, y: 0, inside: false, vx: 0, vy: 0 }; let grab = null, down = null, hover = null, t = story.read().t, active = -1;
  const aim = (e) => { const b = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); ray.setFromCamera(ndc, camera); };
  const pick = () => { groups.forEach((g) => g.mesh.computeBoundingSphere()); const h = ray.intersectObjects(groups.map((g) => g.mesh))[0]; return h ? { o: h.object.userData.items[h.instanceId], point: h.point } : null; };
  addEventListener('pointermove', (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1, ny = (e.clientY / innerHeight) * 2 - 1; ptr.vx = nx - ptr.x; ptr.vy = ny - ptr.y; ptr.x = nx; ptr.y = ny; ptr.inside = !!e.target.closest?.('.stage'); aim(e);
    if (grab && ray.ray.intersectPlane(plane, hitP)) grab.goal.copy(hitP).sub(grab.off);
    if (down) down.m = Math.max(down.m, Math.hypot(e.clientX - down.x, e.clientY - down.y));
    // mexe na pilha ao passar por cima
    if (!grab && t < 0.05 && ptr.inside && e.pointerType === 'mouse' && !reducedMotion) {
      const sp = Math.min(0.09, Math.hypot(ptr.vx, ptr.vy)); if (sp > 0.004) items.forEach((o) => { const d = ray.ray.distanceToPoint(o.p); if (d < 0.95) { const f = (0.95 - d) * sp * 55; o.body.applyImpulse({ x: ptr.vx * f * 9, y: -ptr.vy * f * 7 + f * 0.25, z: -f * 0.1 }, true); } });
    }
  });
  let wait = null, hold = 0;
  stage.addEventListener('pointerdown', (e) => {
    aim(e); down = { x: e.clientX, y: e.clientY, m: 0, touch: e.pointerType !== 'mouse' }; const h = pick();
    if (t < 0.05 && h) { camera.getWorldDirection(dir); plane.setFromNormalAndCoplanarPoint(dir, h.point); const take = () => { clearTimeout(hold); wait = null; grab = { o: h.o, off: h.point.clone().sub(h.o.p), goal: h.o.p.clone() }; stage.setPointerCapture(e.pointerId); stage.classList.add('grabbing'); }; if (down.touch) { wait = { x: e.clientX, y: e.clientY, take }; clearTimeout(hold); hold = setTimeout(take, 220); } else take(); }
    if (down.touch && h) hover = h.o;
  });
  // no toque, deslizar sempre rola a página; segurar um instante ou puxar para o lado pega o objeto
  addEventListener('pointermove', (e) => { if (!wait) return; const dx = Math.abs(e.clientX - wait.x), dy = Math.abs(e.clientY - wait.y); if (dx > 8 && dx > dy * 1.3) wait.take(); else if (dy > 8) { clearTimeout(hold); wait = null; } });
  stage.addEventListener('touchmove', (e) => { if (grab && e.cancelable) e.preventDefault(); }, { passive: false });
  const up = (e) => {
    clearTimeout(hold); wait = null;
    stage.classList.remove('grabbing'); const tap = down && down.m < 8 && e.type === 'pointerup'; grab = null; const wasTouch = down?.touch; down = null;
    if (tap && active === 3) { const h = pick(); if (h?.o.kind === 'games') { h.o.col = (h.o.col + 1) % 5; h.o.hover = 1; reflow(); } }
    if (wasTouch) setTimeout(() => { hover = null; }, 900);
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);

  /* quadro */
  const A = { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 1 }, B = { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: 1 }, m4 = new THREE.Matrix4(), sc = new THREE.Vector3(), v3 = new THREE.Vector3();
  const RIM = ['#64d2ff', '#64d2ff', '#f0b46a', '#a99bff', '#64d2ff', '#64d2ff'].map((c) => new THREE.Color(c));
  const camAt = new THREE.Vector3(); let last = performance.now(), px = 0, py = 0, acc = 0, n = 0, turn = 0;
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; n++;
    const s = story.read(); stage.style.transform = s.past > 0 ? `translateY(${-s.past * innerHeight}px)` : ''; if (s.past > 1.05) return; if (!reducedMotion) time += dt;
    const goal = reducedMotion ? s.index : s.t; t = reducedMotion ? goal : damp(t, goal, 6, dt); if (Math.abs(t - goal) < 0.0004) t = goal;
    const idx = Math.round(t), near = Math.abs(t - idx) < 0.3 ? idx : -1; if (near !== active) { active = near; story.paint(active); hover = null; if (active >= 0) document.documentElement.dataset.context = sections[active].dataset.ctx; }
    for (const k of [1, 2]) local[k] = damp(local[k], s.t > k ? 1 : s.t < k ? 0 : s.local, 6, dt);
    px = damp(px, reducedMotion ? 0 : motion.on ? motion.tilt : ptr.x, 4, dt); py = damp(py, reducedMotion ? 0 : ptr.y, 4, dt);

    if (t < 0.05) {
      if (grab) { const p = grab.o.body.translation(), k = 14; grab.o.body.setLinvel({ x: (grab.goal.x - p.x) * k, y: (grab.goal.y - p.y) * k, z: (grab.goal.z - p.z) * k }, true); const w = grab.o.body.angvel(); grab.o.body.setAngvel({ x: w.x * 0.9, y: w.y * 0.9, z: w.z * 0.9 }, true); }
      acc = Math.min(acc + dt, 0.05); feel(); while (acc >= 1 / 60) { world.step(); acc -= 1 / 60; } readBodies();
    } else grab = null;

    if (n % 3 === 0 && ptr.inside && active > 0 && !down) { ray.setFromCamera(ndc, camera); const h = pick(); hover = h && (active >= 4 || h.o.kind === ['', 'screen', 'books', 'games'][active]) ? h.o : null; stage.classList.toggle('over', !!hover && active === 3); }
    // sem cursor em cima, a rolagem puxa um livro de cada vez
    let auto = null; if (active === 2 && !hover) { const row = byKind.books.filter((o) => o.row === 1); auto = row[Math.min(row.length - 1, Math.floor(local[2] * row.length))]; }

    const i = clamp(Math.floor(t), 0, 4), f = t - i;
    for (const o of items) {
      o.hover = damp(o.hover, (o === hover && active !== 5) || o === auto ? 1 : 0, 9, dt);
      const k = smooth(clamp(f * 1.55 - o.delay * 0.55)); forms[i](o, A);
      if (k > 0) {
        forms[i + 1](o, B); A.p.lerp(B.p, k); A.q.slerp(B.q, k); A.s = mix(A.s, B.s, k);
        const arc = Math.sin(k * Math.PI); A.p.y += arc * (0.6 + o.rnd[1] * 1.6); A.p.z += arc * (o.rnd[2] - 0.35) * 3.4; tmpQ.setFromEuler(eul.set(arc * (o.rnd[0] - 0.5) * 2.4, arc * (o.rnd[3] - 0.5) * 2.4, 0)); A.q.multiply(tmpQ);
      }
      if (i === 3 && k === 0 || i === 2 && k === 1) { // troca de coluna desliza em vez de saltar
        if (o.kind === 'games') { o.sm ??= A.p.clone(); o.sm.lerp(A.p, 1 - Math.exp(-11 * dt)); A.p.copy(o.sm); }
      } else o.sm = null;
      m4.compose(A.p, A.q, sc.setScalar(A.s)); o.mesh.setMatrixAt(o.i, m4);
    }
    groups.forEach((g) => { g.mesh.instanceMatrix.needsUpdate = true; });

    const sh = clamp(1 - Math.abs(t - 2) * 2.2); boards.forEach((b, k) => { b.visible = sh > 0.01; b.scale.x = smooth(sh * 1.5 - k * 0.15) || 0.001; }); bLabels.forEach((l) => { l.material.opacity = sh * sh; l.visible = sh > 0.01; });
    const gm = clamp(1 - Math.abs(t - 3) * 2.6); gLabels.forEach((l) => { l.material.opacity = gm; l.visible = gm > 0.01; });
    const cl = clamp(1 - Math.abs(t - 4) * 1.7); tiles.visible = cl > 0.01;
    if (tiles.visible) { cellIds.forEach((_, k) => { calPos(k, v3); const d = smooth(clamp(cl * 2.2 - Math.floor(k / 7) / cal.cols)); tmpQ.setFromEuler(eul.set(-0.92, 0, 0)); m4.compose(v3, tmpQ, sc.setScalar(Math.max(0.001, d))); tiles.setMatrixAt(k, m4); }); tiles.instanceMatrix.needsUpdate = true; }
    const ph = smooth(clamp((t - 4.35) / 0.65)); phone.visible = ph > 0.002; phone.scale.setScalar(Math.max(0.001, ph)); turn = damp(turn, active === 5 ? 0 : 1, 3, dt); phone.position.set(0, 3.6 + (reducedMotion ? 0 : Math.sin(time * 0.9) * 0.06), 0); phone.rotation.set(py * 0.14, -0.28 + px * 0.42 + (1 - ph) * 3, 0.02);
    floorMat.opacity = clamp(1 - Math.min(t, Math.max(0, 1 - Math.abs(t - 1) * 0)) * 0.55) * clamp(1.6 - Math.max(0, t - 1) * 1.6); floor.visible = floorMat.opacity > 0.01;
    rim.color.copy(RIM[i]).lerp(RIM[i + 1], smooth(f)); rim.intensity = keyed([1.6, 2.2, 1.4, 2, 1.6, 2.4], t);

    const asp = vw / vh, need = mobile ? [heroD / 17, 1.4, 1.72, 2.05, 1.75, 1.5] : [heroD / 17, 0.98, 1.14, 1.2, Math.max(1, 1.95 / asp), 1.05], dist = 17 * keyed(need, t) * (mobile || asp > 1.35 ? 1 : mix(1, 1.35 / asp, clamp(t)));
    const ax = px * keyed([0.35, 1.1, 0.9, 0.9, 1.2, 1], t), cy = keyed([viewH / 2 + 0.2, 4.6, 3.9, 3.9, 4.2, 3.9], t), ly = keyed([viewH / 2 - 0.75, 2.4, 3.65, 3.85, 3.1, 3.6], t);
    camera.position.set(ax, cy - py * 0.4 * clamp(t), dist); camera.lookAt(camAt.set(ax * 0.15, ly, 0));
    const sx = mobile ? 0 : keyed([0, 0.15, 0.17, 0.17, 0, 0.17], t), sy = mobile ? keyed([0, 0.17, 0.14, 0.13, 0.2, 0.19], t) : keyed([0, 0, 0, 0, -0.13, 0], t);
    camera.setViewOffset(vw, vh, -sx * vw, sy * vh, vw, vh); camera.updateMatrixWorld(); renderer.render(scene, camera);
  }
  requestAnimationFrame(frame); document.documentElement.dataset.pile = 'ready';
}
