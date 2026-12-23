// Transforma a rolagem num número contínuo: t = 0 na primeira cena, 1 na segunda…
// Cada cena fica parada enquanto está fixada na tela e a troca acontece entre elas.
export function createStory(sections) {
  let marks = [];
  const measure = () => {
    const vh = innerHeight;
    marks = sections.map((s) => {
      const top = s.offsetTop;
      return { start: top, end: Math.max(top, top + s.offsetHeight - vh) };
    });
  };
  measure();
  addEventListener('resize', measure);
  document.fonts?.ready.then(measure);

  const read = () => {
    const y = scrollY;
    let t = 0, local = 0;
    for (let i = 0; i < marks.length; i++) {
      const m = marks[i];
      if (y < m.start) {
        const p = marks[i - 1];
        t = p ? i - 1 + (y - p.end) / Math.max(1, m.start - p.end) : 0;
        local = 0;
        return { t, local, index: Math.round(t) };
      }
      if (y <= m.end) return { t: i, local: (y - m.start) / Math.max(1, m.end - m.start), index: i };
    }
    const lastMark = marks.at(-1);
    return { t: marks.length - 1, local: 1, index: marks.length - 1, past: (y - lastMark.end) / innerHeight };
  };

  // Inverso de read(): posição de rolagem para um t.
  const scrollFor = (t) => {
    const i = Math.max(0, Math.min(marks.length - 1, Math.floor(t)));
    const f = t - i;
    if (f <= 0 || i >= marks.length - 1) return (marks[i].start + marks[i].end) / 2;
    return marks[i].end + (marks[i + 1].start - marks[i].end) * f;
  };

  const paint = (index) => sections.forEach((s, i) => s.classList.toggle('on', i === index));
  return { read, scrollFor, measure, paint, count: sections.length };
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const damp = (a, b, lambda, dt) => mix(a, b, 1 - Math.exp(-lambda * dt));
export function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// Interpola um valor por cena: keyed([0, 1, 5], 1.5) = 3
export function keyed(values, t) {
  const i = clamp(Math.floor(t), 0, values.length - 1);
  const j = Math.min(i + 1, values.length - 1);
  return mix(values[i], values[j], smooth(t - i));
}

// Texto embaixo e cena em cima: celular, tablet em pé e janelas quase quadradas. Igual à media query das páginas.
export const stacked = () => matchMedia('(max-width: 820px), (max-aspect-ratio: 23/20)').matches;
