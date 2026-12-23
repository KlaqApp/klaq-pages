const en = document.documentElement.lang === 'en';
export const L = (pt, inEnglish) => (en ? inEnglish : pt);
export const screenUrl = (name) => `/home/${name}-${en ? 'en' : 'pt-br'}.webp`;
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
