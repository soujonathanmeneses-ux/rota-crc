import { caminhanteSVG } from './avatar.js'

// Fundo do app: trilha de montanha com o caminhante (a câmera acompanha a caminhada)
// Mesmo fim de tarde nos dois temas, nas cores escuras ou claras do app.
export const PAL = {
  escuro: { s1: '#090c12', s2: '#1a2033', s3: '#5b3f2a', sun: '#ffb547', far: '#1c2235', far2: '#232a3f', mid: '#141a28', tree: '#0f1420', ground: '#10151f', trail: '#4a3d2b', trailEdge: '#5e4d35', grass: '#2b3b27', rock: '#2a2f3b', walker: '#e8ebf1', pack: '#ffc53d', wood: '#7a5a37', woodDark: '#5a4128', text: '#ffd277', bird: '#c9cfda' },
  claro: { s1: '#f6f5f2', s2: '#f8ead0', s3: '#f6c98a', sun: '#ffd27a', far: '#e7d7bb', far2: '#dccaa8', mid: '#cdb98f', tree: '#8f9a6a', ground: '#eadcc0', trail: '#cdb184', trailEdge: '#b9996a', grass: '#97a66c', rock: '#c8bba3', walker: '#1c1f28', pack: '#ffc53d', wood: '#8a6236', woodDark: '#6b4a26', text: '#fff3d6', bird: '#6d6a63' },
}

const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
const dup = (inner) => `${inner}<g transform="translate(780 0)">${inner}</g>`

export function cenaTrilha(p, id, faltam, wx = 300, { avatar, completa = true } = {}) {
  const r = rnd(4)
  // montanhas distantes
  const far = `<path d="M0 230 L60 170 L110 200 L170 120 L230 190 L300 150 L360 205 L430 135 L500 185 L560 140 L640 200 L700 160 L780 230 L780 400 L0 400Z" fill="${p.far}"/>
    <path d="M0 250 L80 205 L150 235 L230 195 L320 240 L400 200 L470 238 L560 205 L650 245 L720 215 L780 250 L780 400 L0 400Z" fill="${p.far2}"/>`
  // colinas com pinheiros
  let pines = ''
  for (let i = 0; i < 26; i++) { const x = (i / 26) * 780 + r() * 20, y = 262 + Math.sin(x / 70) * 10, h = 18 + r() * 22; pines += `<path d="M${x} ${y - h} L${x - h * .32} ${y} L${x + h * .32} ${y}Z" fill="${p.tree}"/><path d="M${x} ${y - h * 1.35} L${x - h * .24} ${y - h * .45} L${x + h * .24} ${y - h * .45}Z" fill="${p.tree}"/>` }
  const mid = `<path d="M0 270 C 90 245, 160 285, 260 262 C 360 240, 430 280, 530 258 C 620 240, 700 275, 780 270 L780 400 L0 400Z" fill="${p.mid}"/>${pines}`
  // chão da trilha, pedras, capim e placas
  let det = ''
  for (let i = 0; i < 18; i++) { const x = r() * 780, y = 330 + r() * 60; det += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path d="M0 0 L-4 -9 M0 0 L-1 -12 M0 0 L3 -10 M0 0 L6 -6" stroke="${p.grass}" stroke-width="1.6" stroke-linecap="round"/></g>` }
  for (let i = 0; i < 6; i++) { const x = r() * 780, y = 345 + r() * 45, s = .6 + r() * .8; det += `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})" d="M-10 0 C -9 -8, 3 -11, 10 -4 C 13 0, 8 2, 0 2Z" fill="${p.rock}"/>` }
  const placa = (x, km) => `<g transform="translate(${x} 318)"><rect x="-2" y="-34" width="4" height="36" fill="${p.woodDark}"/><path d="M-38 -40 L38 -40 L46 -31 L38 -22 L-38 -22Z" fill="${p.wood}"/><text x="2" y="-27" text-anchor="middle" font-size="9" font-weight="700" fill="${p.text}" font-family="Instrument Sans,Arial,sans-serif">${km}</text></g>`
  const near = `<path d="M0 312 C 130 300, 260 322, 390 310 C 520 298, 650 320, 780 312 L780 400 L0 400Z" fill="${p.ground}"/>
    <path d="M0 330 C 130 318, 260 340, 390 328 C 520 316, 650 338, 780 330 L780 346 C 650 354, 520 332, 390 344 C 260 356, 130 334, 0 346Z" fill="${p.trail}"/>
    <path d="M0 330 C 130 318, 260 340, 390 328 C 520 316, 650 338, 780 330" fill="none" stroke="${p.trailEdge}" stroke-width="1.2"/>
    ${det}${placa(120, faltam > 0 ? `CRC · ${faltam} lições` : 'CRC ✓')}${placa(560, faltam > 1 ? `CRC · ${faltam - 1} lições` : 'CRC ✓')}`
  let front = ''
  for (let i = 0; i < 26; i++) { const x = i * 30 + r() * 12, h = 10 + r() * 14; front += `<path d="M${x} 400 Q ${x + 3} ${400 - h} ${x + 7} ${400 - h - 4}" stroke="${p.grass}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` }
  const walker = completa ? caminhanteSVG(avatar, { x: wx, y: 334, s: 0.92 }) : ''
  const birds = [0, -9].map((d) => `<g class="bird" style="animation-delay:${d}s"><g transform="translate(0 ${120 + d * 3})"><path class="wing" d="M0 0 Q 5 -5 10 0 Q 15 -5 20 0" stroke="${p.bird}" stroke-width="1.5" fill="none"/></g></g>`).join('')
  return `<svg viewBox="0 0 780 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="ceu-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.s1}"/><stop offset=".55" stop-color="${p.s2}"/><stop offset="1" stop-color="${p.s3}"/></linearGradient>
    <radialGradient id="sol-${id}"><stop offset="0" stop-color="${p.sun}" stop-opacity=".9"/><stop offset=".25" stop-color="${p.sun}" stop-opacity=".35"/><stop offset="1" stop-color="${p.sun}" stop-opacity="0"/></radialGradient></defs>
    <rect width="780" height="400" fill="url(#ceu-${id})"/>
    <circle cx="560" cy="200" r="170" fill="url(#sol-${id})"/><circle cx="560" cy="200" r="20" fill="${p.sun}"/>
    ${birds}
    <g class="loop far">${dup(far)}</g>
    <g class="loop mid">${dup(mid)}</g>
    ${completa ? `<g class="loop near">${dup(near)}</g>${walker}<g class="loop front">${dup(front)}</g>` : ''}
  </svg>`
}

