import { reducedMotion } from './locale.js';

const root = document.documentElement;
const ios = root.classList.contains('ios');
const phone = ios || root.classList.contains('android');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Gravidade que os objetos sentem, no plano da tela (x para a direita, y para cima), a partir do
 * acelerômetro. Como a leitura já inclui o tranco da mão, inclinar e balançar saem da mesma conta.
 * No iPhone a permissão só pode ser pedida num toque: enable(true) é chamado pelo botão da pilha.
 */
export function createMotion(onStart) {
  const M = { on: false, x: 0, y: -16, tilt: 0, jolt: null };
  let slow = null, listening = false;
  const read = (e) => {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x == null || a.y == null) return;
    const s = ios ? 1 : -1; // o iPhone informa a gravidade; o Android, a reação a ela
    const t = ((screen.orientation?.angle ?? window.orientation ?? 0) * Math.PI) / 180, c = Math.cos(t), n = Math.sin(t);
    const gx = s * (a.x * c - a.y * n), gy = s * (a.x * n + a.y * c);
    if (!slow) slow = { x: gx, y: gy };
    slow.x += (gx - slow.x) * 0.12; slow.y += (gy - slow.y) * 0.12;
    // deitado na mesa não há "para baixo" na tela: a pilha volta à gravidade normal
    const up = clamp(Math.hypot(slow.x, slow.y) / 4.5 - 0.35, 0, 1);
    const dx = gx - slow.x, dy = gy - slow.y, force = Math.hypot(dx, dy);
    if (force > 9 && (!M.jolt || force > M.jolt.force)) M.jolt = { x: dx / force, y: dy / force, force }; // tranco
    M.x = clamp(slow.x * 2.6 * up + dx * 2, -60, 60);
    M.y = clamp(-16 * (1 - up) + clamp(slow.y * 2.1, -18, 18) * up + dy * 2, -60, 60);
    M.tilt = clamp(slow.x / 6, -1, 1);
    if (!M.on) { M.on = true; onStart(); }
  };
  const listen = () => { if (!listening) { listening = true; addEventListener('devicemotion', read); } };
  M.enable = async (tapped) => {
    if (listening || !phone || reducedMotion || typeof DeviceMotionEvent === 'undefined') return;
    if (!ios) { listen(); return; } // no Android não há pergunta, mesmo quando requestPermission existe
    if (!tapped) return;
    if (typeof DeviceMotionEvent.requestPermission !== 'function') { listen(); return; }
    try { if ((await DeviceMotionEvent.requestPermission()) === 'granted') listen(); } catch {} // recusado: a pilha segue como está
  };
  return M;
}
