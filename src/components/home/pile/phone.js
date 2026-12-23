import * as THREE from 'three';
import { screenUrl } from './locale.js';

const loader = new THREE.TextureLoader();

export function roundedShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  s.lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

// ShapeGeometry com UV de 0 a 1 no retângulo inteiro.
export function roundedPlane(w, h, r, seg = 16) {
  const g = new THREE.ShapeGeometry(roundedShape(w, h, r), seg);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

export function screenTexture(name, renderer) {
  const load = (tex) => loader.load(screenUrl(tex.userData.name), (t) => {
    tex.image = t.image;
    tex.needsUpdate = true;
  });
  const c = document.createElement('canvas');
  c.width = 2; c.height = 4;
  const tex = new THREE.Texture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer?.capabilities.getMaxAnisotropy() ?? 4;
  tex.userData.name = name;
  load(tex);
  return tex;
}

export function createPhone({ screen, renderer, height = 3, body = 0x1b1b1f }) {
  const h = height, w = h * (780 / 1691) + h * 0.03, d = h * 0.052, r = w * 0.17;
  const group = new THREE.Group();
  const bevel = d * 0.28;
  const geo = new THREE.ExtrudeGeometry(roundedShape(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 5, curveSegments: 20,
  });
  geo.translate(0, 0, -(d - bevel * 2) / 2);
  const shell = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: body, metalness: 0.75, roughness: 0.32 }));
  shell.castShadow = true;
  const m = h * 0.013;
  const glass = new THREE.Mesh(roundedPlane(w - m, h - m, r - m / 2), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  glass.position.z = d / 2 + 0.001;
  const map = screenTexture(screen, renderer);
  const face = new THREE.Mesh(roundedPlane(w - m * 3, h - m * 3, r - m * 1.5), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  face.position.z = d / 2 + 0.004;
  group.add(shell, glass, face);
  group.userData = { face, map, w, h };
  return group;
}
