// Personagem do Rota CRC: o caminhante da trilha, editável pelo aluno.
// Gera só SVG (string), leve o bastante para animar no celular.

export const PELES = [
  { id: 'p1', nome: 'Clara', c: '#f1c9a5', d: '#d6a985' },
  { id: 'p2', nome: 'Média clara', c: '#d9a27a', d: '#bb835c' },
  { id: 'p3', nome: 'Média', c: '#b97a50', d: '#995e38' },
  { id: 'p4', nome: 'Morena', c: '#8a5534', d: '#6b3f24' },
  { id: 'p5', nome: 'Escura', c: '#5b3520', d: '#3f2413' },
  { id: 'p6', nome: 'Retinta', c: '#3b2214', d: '#28160c' },
]
export const CABELOS = [
  { id: 'dreads', nome: 'Dreads' },
  { id: 'curto', nome: 'Curto' },
  { id: 'black', nome: 'Black power' },
  { id: 'cacheado', nome: 'Cacheado' },
  { id: 'rabo', nome: 'Rabo de cavalo' },
  { id: 'coque', nome: 'Coque' },
  { id: 'longo', nome: 'Liso longo' },
  { id: 'trancas', nome: 'Tranças' },
]
export const CORES_CABELO = [
  { id: 'preto', nome: 'Preto', c: '#17100b', l: '#2c1f15' },
  { id: 'castanho', nome: 'Castanho', c: '#4a2c18', l: '#6b4328' },
  { id: 'ruivo', nome: 'Ruivo', c: '#8a3b1a', l: '#a9542c' },
  { id: 'loiro', nome: 'Loiro', c: '#c99a4a', l: '#e0b868' },
  { id: 'grisalho', nome: 'Grisalho', c: '#8d8d8d', l: '#b3b3b3' },
]
export const CHAPEUS = [
  { id: 'bone', nome: 'Boné' },
  { id: 'gorro', nome: 'Gorro' },
  { id: 'nenhum', nome: 'Sem chapéu' },
]
export const JAQUETAS = [
  { id: 'petroleo', nome: 'Petróleo', c: '#2f5d62', d: '#244a4e', l: '#3b7177' },
  { id: 'vinho', nome: 'Vinho', c: '#7a2f3b', d: '#5e232d', l: '#924150' },
  { id: 'azul', nome: 'Azul', c: '#2f4f86', d: '#243d69', l: '#3d63a3' },
  { id: 'oliva', nome: 'Oliva', c: '#55603a', d: '#424b2c', l: '#6a774a' },
  { id: 'grafite', nome: 'Grafite', c: '#3a3f4b', d: '#2b2f38', l: '#4b5160' },
  { id: 'terracota', nome: 'Terracota', c: '#a4532f', d: '#843f22', l: '#bd6a43' },
]
export const GENEROS = [
  { id: 'masc', nome: 'Masculino' },
  { id: 'fem', nome: 'Feminino' },
]

export const AVATAR_PADRAO = { pele: 'p5', cabelo: 'dreads', corCabelo: 'preto', chapeu: 'bone', jaqueta: 'petroleo', genero: 'masc' }

const ach = (lista, id) => lista.find((x) => x.id === id) || lista[0]

// cabelo atrás da cabeça (desenhado antes do rosto); balança com o passo quando é solto
function cabeloTras(tipo, h) {
  const balanca = (inner, ang = 4) => `<g>${inner}<animateTransform attributeName="transform" type="rotate" values="0 -4 -86;${ang} -4 -86;0 -4 -86" dur=".5s" repeatCount="indefinite"/></g>`
  const fio = (x, dx, y, w, cor) => `<path d="M${x} -86 C ${x - 1.5} -82, ${x - 2 + dx} -78, ${x - 1.5 + dx} ${y}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`
  switch (tipo) {
    case 'dreads':
      return balanca([[-1.5, -1, -74, 2.6], [-3, -2, -71, 2.8], [-4.5, -3, -68, 2.8], [-6, -4, -70, 2.7], [-7, -6, -73, 2.5]].map(([x, dx, y, w]) => fio(x, dx, y, w, h.c)).join('') + fio(-3, -2, -69, .8, h.l) + fio(-6, -4, -68, .8, h.l))
    case 'trancas':
      return balanca([[-2, -1, -66, 2], [-4, -2, -64, 2], [-6, -3, -65, 2], [-7.5, -5, -67, 1.9]].map(([x, dx, y, w]) => fio(x, dx, y, w, h.c)).join('') + [-66, -64].map((y, i) => `<circle cx="${-3.5 - i * 2.5}" cy="${y}" r="1.4" fill="#ffc53d"/>`).join(''))
    case 'black': // atrás do boné/gorro: o volume aparece em volta
      return `<path d="${nuvem(-3, -87, 11, -60, -250, 9, 'L -1 -80')}" fill="${h.c}"/>`
    case 'cacheado': // cachos descendo até os ombros, balançando
      return balanca(`<path d="${nuvem(-3.5, -80, 9.5, -80, -260, 10, 'L 0 -78')}" fill="${h.c}"/>${[[-9.5, -77, 3.3], [-7, -72, 3.1], [-3, -73, 2.8], [-9, -68, 2.7], [-5, -67, 2.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${h.c}"/>`).join('')}${textura([[-8, -80, 1.6], [-5, -73, 1.4]], h.l)}`, 3)
    case 'rabo':
      return `<path d="M-6 -88 C -2 -92, 6 -92, 7 -87 L -6 -83Z" fill="${h.c}"/>` + balanca(`<path d="M-6 -86 C -12 -85, -15 -80, -14 -72 C -12 -76, -10 -80, -5 -82Z" fill="${h.c}"/>`, 8)
    case 'coque':
      return `<circle cx="-6" cy="-92" r="4.2" fill="${h.c}"/><path d="M-6 -88 C -2 -92, 6 -92, 7 -87 L -6 -83Z" fill="${h.c}"/>`
    case 'longo':
      return balanca(`<path d="M-6 -89 C -1 -93, 7 -92, 7.5 -87 L 4 -84 C 1 -86, -2 -84, -3 -80 C -3.5 -76, -4 -72, -3 -68 L -9 -68 C -10 -74, -9 -84, -6 -89Z" fill="${h.c}"/>`, 3)
    default: // curto
      return `<path d="M-6.2 -86 C -6.6 -82, -5.4 -78.6, -3 -77.6 C -3.6 -81.4, -3 -84.6, -1.4 -86Z" fill="${h.c}"/>`
  }
}

// contorno fofo (black power / cachos): arco de bolinhas em volta da cabeça, deixando o rosto livre
function nuvem(cx, cy, r, a0, a1, n, fecho) {
  const pt = (a, rr = r) => [cx + Math.cos((a * Math.PI) / 180) * rr, cy + Math.sin((a * Math.PI) / 180) * rr]
  let [x, y] = pt(a0)
  let d = `M${x.toFixed(1)} ${y.toFixed(1)}`
  for (let i = 1; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n, am = a0 + ((a1 - a0) * (i - 0.5)) / n
    const [qx, qy] = pt(am, r * 1.17), [px, py] = pt(a)
    d += ` Q${qx.toFixed(1)} ${qy.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}`
  }
  return d + ' ' + fecho + 'Z'
}
const textura = (pts, cor) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}" opacity=".28"/>`).join('')

// topo do cabelo quando não há chapéu
function cabeloTopo(tipo, h) {
  if (tipo === 'black') return `<path d="${nuvem(-2.6, -90.5, 12, 3, -250, 14, 'L -3 -80 L -0.6 -86.4 C 2.6 -88.6, 6 -89, 9.2 -89.4')}" fill="${h.c}"/>${textura([[-6, -95, 2.4], [1, -97, 2.2], [-10, -87, 2], [-7, -81, 1.8]], h.l)}`
  if (tipo === 'cacheado') return `<path d="${nuvem(-0.8, -88.6, 8.2, -14, -200, 10, 'L -4.6 -84 L -0.6 -86.2 C 2 -88, 5 -88.6, 7.8 -89.4')}" fill="${h.c}"/>${textura([[-4, -93, 1.8], [2, -94.5, 1.6], [-7, -85, 1.6]], h.l)}`
  return `<path d="M-6.4 -83.5 C -7.4 -93, -1 -95.6, 3 -95 C 6.6 -94.4, 8.4 -91.6, 8.1 -88.4 C 6.4 -90.2, 3.4 -90.6, 0.6 -89.8 C -1.6 -89, -2.6 -87.4, -3 -85.4 C -4.2 -84.6, -5.4 -84, -6.4 -83.5Z" fill="${h.c}"/>`
}

function chapeu(tipo) {
  if (tipo === 'gorro') return `<path d="M-7 -85 C -7.5 -96, 8 -97, 8.5 -86Z" fill="#c0392b"/><rect x="-7.5" y="-87.5" width="16.5" height="3.6" rx="1.6" fill="#962d22"/><circle cx="0.5" cy="-96.5" r="2.4" fill="#e8e1d5"/>`
  if (tipo === 'bone') return `<path d="M-6.5 -86 C -6.5 -94, 7 -95, 7.5 -86.5 L 13 -86 C 13.5 -85, 12 -84.6, 10 -84.8 L -6.5 -85Z" fill="#ffc53d"/><path d="M-6.5 -86 L 7.5 -86.5 L 7.5 -85.2 L -6.5 -84.8Z" fill="#d4960f"/>`
  return ''
}

// rosto de perfil (olhando para +x): testa, nariz, boca, queixo e mandíbula de verdade
function rosto(fem, pele, h, a) {
  const escura = ['p4', 'p5', 'p6'].includes(a.pele)
  const pescoco = fem ? 'M-1.4 -76 L 3 -76.4 L 3.4 -69 L -1.8 -69Z' : 'M-2.2 -76 L 3.6 -76.6 L 4 -69 L -2.6 -69Z'
  const cabeca = fem
    ? 'M-1.6 -75.4 C -4.6 -77.2, -5.6 -80.6, -5.4 -85 C -5.2 -91, -1.4 -93.6, 2.4 -93.4 C 5.8 -93, 7.4 -90.6, 7.4 -87.8 L 7.2 -86.6 C 8 -85.4, 9 -83.9, 9.6 -82.9 C 9.7 -82.4, 9.2 -82.1, 8.3 -82 L 8.5 -81.1 C 9.3 -80.8, 9.4 -80.1, 8.7 -79.7 C 9.3 -79.2, 9.1 -78.5, 8.3 -78.2 C 8.5 -77.4, 8.2 -76.4, 7.2 -75.8 C 5.8 -75, 4 -75.4, 2.8 -75.6 C 1.4 -75.2, -0.2 -75, -1.6 -75.4Z'
    : 'M-2.2 -75.2 C -5.2 -77, -6.1 -80.6, -5.9 -85.2 C -5.7 -91.2, -1.6 -94, 2.6 -93.8 C 6.2 -93.4, 7.9 -90.8, 7.8 -87.8 L 7.5 -86.4 C 8.5 -85.1, 9.7 -83.7, 10.5 -82.6 C 10.6 -82, 9.8 -81.6, 8.6 -81.5 L 8.8 -80.4 C 8.6 -79.9, 8.4 -79.6, 8.6 -79.2 C 9 -78.9, 8.9 -78.4, 8.4 -78.1 C 8.9 -77.3, 9 -76, 8.1 -75.1 C 6.6 -74, 4.2 -74.4, 3 -74.6 C 1.6 -74.4, -0.4 -74.6, -2.2 -75.2Z'
  const orelha = `<ellipse cx="-0.8" cy="-83" rx="${fem ? 1.4 : 1.6}" ry="${fem ? 2 : 2.3}" fill="${pele.d}"/><path d="M-0.4 -84.4 C -1.4 -84, -1.4 -82, -0.4 -81.6" stroke="${pele.c}" stroke-width=".5" fill="none"/>`
  const olho = `<ellipse cx="5.8" cy="-85.3" rx=".95" ry="${fem ? 1.15 : 1}" fill="#17100b"/><circle cx="6.1" cy="-85.7" r=".3" fill="#fff" opacity=".8"/>`
  const sombraQueixo = `<path d="M2.8 -75.6 C 4.6 -75.2, 6.6 -75.2, 7.6 -76.2" stroke="${pele.d}" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".7"/>`
  const narina = `<path d="M8.3 -82.6 C 8.8 -82.4, 9 -82.1, 8.8 -81.8" stroke="${pele.d}" stroke-width=".55" fill="none" stroke-linecap="round"/>`
  const detalhes = fem
    ? `<path d="M4.2 -88 Q 5.9 -89.2 7.5 -88.2" stroke="${h.c}" stroke-width=".8" stroke-linecap="round" fill="none"/>
      <path d="M6.5 -85.9 L 7.9 -86.9 M6.8 -85.3 L 8.3 -85.9" stroke="#17100b" stroke-width=".5" stroke-linecap="round"/>
      <path d="M7.9 -80.9 C 8.9 -81, 9.4 -80.4, 8.7 -79.7 C 9.3 -79.2, 9.1 -78.5, 8.3 -78.2 C 7.8 -78.5, 7.7 -79.4, 7.9 -80.9Z" fill="${escura ? '#6e2e2e' : '#b85656'}"/>
      <circle cx="4.6" cy="-81.4" r="1.8" fill="#e07a7a" opacity="${escura ? .18 : .28}"/>
      <circle cx="-0.8" cy="-79.4" r="1.7" fill="none" stroke="#ffc53d" stroke-width=".75"/>`
    : `<path d="M4.1 -88 L 7.6 -88.3" stroke="${h.c}" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M8.6 -79.3 L 7.3 -79" stroke="${pele.d}" stroke-width=".6" stroke-linecap="round"/>`
  return `<path d="${pescoco}" fill="${pele.d}"/><path d="${cabeca}" fill="${pele.c}"/>${sombraQueixo}${narina}${olho}${orelha}${detalhes}`
}

// x, y: posição dos pés; s: escala; animar: false deixa parado (prévia estática)
export function caminhanteSVG(av = AVATAR_PADRAO, { x = 0, y = 0, s = 1, animar = true } = {}) {
  const a = { ...AVATAR_PADRAO, ...av }
  const fem = a.genero === 'fem' || (!av?.genero && av?.corpo === 'curvas')
  const pele = ach(PELES, a.pele), h = ach(CORES_CABELO, a.corCabelo), j = ach(JAQUETAS, a.jaqueta)
  const C = { pants: '#3a3d48', pantsD: '#2b2e37', boot: '#5b3a20', bootL: '#7a5130', pack: '#ffc53d', packD: '#d4960f', roll: '#6f7d5a', pole: '#9aa3b2' }
  const rot = (vals, begin = 0) => (animar ? `<animateTransform attributeName="transform" type="rotate" additive="sum" values="${vals}" keyTimes="0;.5;.75;1" dur="1s" begin="${begin}s" repeatCount="indefinite" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1"/>` : '')
  // ela: legging mais justa, coxa que afina até o joelho
  const coxa = fem ? 'M-4.4 0 L4.4 0 C 4.2 7, 3.4 13, 2.9 19 L-2.6 19 C -3.4 12, -4.2 6, -4.4 0Z' : 'M-4.2 0 L4.2 0 L3.6 19 L-3.2 19Z'
  const canela = fem ? 'M-2.7 0 L2.9 0 C 3 6, 2.4 12, 2.3 17 L-2 17 C -2.4 11, -2.8 6, -2.7 0Z' : 'M-3.2 0 L3.4 0 L2.8 17 L-2.6 17Z'
  const perna = (tom, begin, fixo) => `<g transform="translate(0 -38) rotate(${animar ? 0 : fixo})">${rot('-26;22;0;-26', begin)}
      <path d="${coxa}" fill="${tom}"/>
      <g transform="translate(0.2 18) rotate(${animar ? 0 : 6})">${rot('4;12;48;4', begin)}
        <path d="${canela}" fill="${C.pantsD}"/>
        <path d="M-3.4 15.5 L3.4 15.5 C 6 15.5, 9.5 17, 9.5 20 L -3.6 20Z" fill="${C.boot}"/>
        <path d="M-3.6 19 L9.5 19 L9.5 20.4 L-3.6 20.4Z" fill="${C.bootL}"/>
      </g></g>`
  const braco = (tom, begin, bastao, fixo) => `<g transform="translate(1 -62) rotate(${animar ? 0 : fixo})">${rot('18;-22;0;18', begin)}
      <rect x="${fem ? -2.4 : -2.8}" y="0" width="${fem ? 4.8 : 5.6}" height="15" rx="2.5" fill="${tom}"/>
      <g transform="translate(0 13.5)"><g transform="rotate(-28)"><rect x="${fem ? -2 : -2.4}" y="0" width="${fem ? 4 : 4.8}" height="13" rx="2.1" fill="${tom}"/><circle cx="0" cy="13.5" r="2.6" fill="${pele.c}"/>
        ${bastao ? `<line x1="0" y1="10" x2="0" y2="40" stroke="${C.pole}" stroke-width="1.6" stroke-linecap="round" transform="rotate(28 0 13)"/>` : ''}</g></g></g>`
  const tronco = fem
    ? `M-5.6 -70 C -1 -72.6, 5.2 -72, 7.2 -67.4 C 9.6 -63.4, 9.8 -58.8, 7.4 -55.6 C 6 -52.6, 5.8 -49.6, 7 -46 C 8.8 -42.4, 9.6 -39, 9 -36 L -8.2 -35.6 C -8.8 -39.4, -7.6 -43.4, -5.2 -48.2 C -5.8 -56, -6.2 -63, -5.6 -70Z`
    : `M-7 -70 C -1 -73, 7 -72, 9 -66 C 11 -58, 10 -46, 8 -37 L -7 -36 C -8 -48, -8 -60, -7 -70Z`
  const balanco = animar ? `<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0;0 -2;0 0" dur="1s" repeatCount="indefinite"/>` : ''
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="2" cy="1" rx="17" ry="2.8" fill="#000" opacity=".22"/>
    <g>${balanco}
      ${braco(j.d, -0.5, false, -16)}
      ${perna(C.pantsD, -0.5, 18)}
      <path d="M-19 -70 C -20 -58, -20 -46, -17 -36 L -6 -36 L -5 -70Z" fill="${C.pack}"/>
      <path d="M-19 -70 C -20 -58, -20 -46, -17 -36 L -14 -36 C -16 -48, -16 -60, -15 -70Z" fill="${C.packD}"/>
      <rect x="-17" y="-55" width="11" height="2.2" rx="1" fill="${C.packD}"/>
      <rect x="-21" y="-78" width="15" height="8" rx="4" fill="${C.roll}"/>
      ${perna(C.pants, 0, -20)}
      <path d="${tronco}" fill="${j.c}"/>
      ${fem
        ? `<path d="M2 -70 C 6.4 -70, 9 -65.6, 8.6 -59.4 L 6.2 -58.6 C 6 -63.6, 5 -67.4, 2 -70Z" fill="${j.l}"/>
      <path d="M-5.3 -49 L 6.4 -48.4 L 6.3 -45.8 L -5.8 -46.4Z" fill="${j.d}"/><rect x="0" y="-49.2" width="3" height="3.8" rx=".6" fill="none" stroke="#d4960f" stroke-width=".8"/>
      <path d="M-8.2 -38.4 L 9.2 -38.2 L 9 -36 L -8.2 -35.6Z" fill="${j.d}"/>
      <path d="M-5 -68 L -2.6 -66 L -2.6 -50 L -5 -50Z" fill="${C.packD}"/>`
        : `<path d="M2 -70 C 7 -70, 10 -64, 9 -54 L 6 -54 C 6 -62, 5 -67, 2 -70Z" fill="${j.l}"/>
      <path d="M-7 -40 L 8 -40 L 8 -37 L -7 -36Z" fill="${j.d}"/>
      <path d="M-6 -68 L -3 -66 L -3 -44 L -6 -44Z" fill="${C.packD}"/>`}
      <g transform="translate(0.4 2.2)">${cabeloTras(a.cabelo, h)}
      ${rosto(fem, pele, h, a)}
      ${a.cabelo === 'curto' || a.cabelo === 'rabo' || a.cabelo === 'coque' ? cabeloTras('curto', h) : ''}
      ${a.chapeu === 'nenhum' ? cabeloTopo(a.cabelo, h) : chapeu(a.chapeu)}</g>
      ${braco(j.c, 0, true, 14)}
    </g></g>`
}

// visto de cima, para o mapa da Trilha (cabeça, ombros e mochila)
// cabeça vista de cima sem chapéu: o cabelo cobre quase tudo, só a testa aparece na frente (+x)
function cabecaCima(cabelo, c, pele) {
  const testa = `<ellipse cx="2.2" rx="4.4" ry="4.2" fill="${pele}"/>`
  if (cabelo === 'black') return `${testa}<circle cx="-1" r="6.6" fill="${c}"/>${[[-4, -3], [-3.5, 3], [1.5, -4.5], [1.5, 4.5], [-6, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#000" opacity=".12"/>`).join('')}`
  if (cabelo === 'cacheado') return `${testa}<circle cx="-1.4" r="5.8" fill="${c}"/><circle cx="-6" cy="-3" r="2.6" fill="${c}"/><circle cx="-6" cy="3" r="2.6" fill="${c}"/>${[[-3, -3.6], [-3, 3.6], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5" fill="#000" opacity=".13"/>`).join('')}`
  if (cabelo === 'coque') return `${testa}<circle cx="-0.6" r="5" fill="${c}"/><circle cx="-4.6" r="2.8" fill="${c}"/><circle cx="-4.6" r="2.8" fill="#000" opacity=".15"/>`
  if (cabelo === 'curto') return `${testa}<circle cx="-0.4" r="4.9" fill="${c}"/><path d="M-4 -2 L2 -2 M-4 1 L2 1" stroke="#000" stroke-opacity=".15" stroke-width=".8"/>`
  // dreads, tranças, rabo e longo: base cheia, os fios saem por trás
  return `${testa}<circle cx="-0.6" r="5.1" fill="${c}"/><path d="M-4.5 -2.5 C -1 -1.5, 1 -1.5, 3.5 -2.6 M-4.5 2.5 C -1 1.5, 1 1.5, 3.5 2.6" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".8"/>`
}

export function caminhanteCimaSVG(av = AVATAR_PADRAO, { x = 0, y = 0, ang = 0, s = 1 } = {}) {
  const a = { ...AVATAR_PADRAO, ...av }
  const pele = ach(PELES, a.pele), h = ach(CORES_CABELO, a.corCabelo), j = ach(JAQUETAS, a.jaqueta)
  const topo = a.chapeu === 'bone' ? `<circle r="5" fill="#ffc53d"/><path d="M3.5 -3.6 C 8 -2.5, 8 2.5, 3.5 3.6Z" fill="#d4960f"/>`
    : a.chapeu === 'gorro' ? `<circle r="5" fill="#c0392b"/><circle r="1.8" fill="#e8e1d5"/>`
    : cabecaCima(a.cabelo, h.c, pele.c)
  const solto = a.cabelo === 'dreads' || a.cabelo === 'trancas' ? [-2, 0, 2].map((dy) => `<path d="M-3 ${dy} L -9 ${dy * 1.6}" stroke="${h.c}" stroke-width="1.8" stroke-linecap="round"/>`).join('')
    : a.cabelo === 'rabo' || a.cabelo === 'longo' ? `<path d="M-3 0 C -7 -1, -10 1, -11 3" stroke="${h.c}" stroke-width="2.6" stroke-linecap="round" fill="none"/>` : ''
  // ciclo de passada: pé e perna vão à frente, o braço do mesmo lado vai para trás, o tronco gira um pouco
  const fem = a.genero === 'fem'
  const T = '.9s', K = 'keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"'
  const an = (attr, vals) => `<animate attributeName="${attr}" values="${vals}" dur="${T}" ${K} repeatCount="indefinite"/>`
  const lado = (dy, frente) => {
    const pv = frente ? '-4;8;-4' : '8;-4;8'
    return `<line x1="0" y1="${dy * 0.8}" x2="2" y2="${dy}" stroke="#2b2e37" stroke-width="${fem ? 2.8 : 3.2}" stroke-linecap="round">${an('x2', pv)}</line>
      <ellipse cx="2" cy="${dy}" rx="3.2" ry="1.9" fill="#5b3a20">${an('cx', pv)}${an('rx', '3.2;3.8;3.2')}</ellipse>`
  }
  const braco = (dy, frente) => {
    const hv = frente ? '6;-4;6' : '-4;6;-4'
    const ox = fem ? 5.8 : 7.6
    return `<line x1="0.5" y1="${dy * ox}" x2="1" y2="${dy * (ox + 1.6)}" stroke="${j.d}" stroke-width="${fem ? 2.6 : 3}" stroke-linecap="round">${an('x2', hv)}</line>
      <circle cx="1" cy="${dy * (ox + 1.6)}" r="1.6" fill="${pele.c}">${an('cx', hv)}</circle>`
  }
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">
    <ellipse cx="1" cy="1.5" rx="12" ry="9" fill="#000" opacity=".18"/>
    <g>
      <animateTransform attributeName="transform" type="scale" values="1;1.035;1;1.035;1" dur="1.8s" repeatCount="indefinite"/>
      ${lado(-3.4, true)}${lado(3.4, false)}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="-7;7;-7" dur="${T}" ${K} repeatCount="indefinite"/>
        ${braco(-1, false)}${braco(1, true)}
        <ellipse cx="0" cy="0" rx="${fem ? 5.4 : 6}" ry="${fem ? 7.4 : 8.8}" fill="${j.c}"/>
        <ellipse cx="1.6" cy="0" rx="2.4" ry="${fem ? 5.6 : 6.6}" fill="${j.l}" opacity=".55"/>
        <rect x="-11" y="-6.5" width="7" height="13" rx="2.5" fill="#ffc53d"/><rect x="-12.5" y="-6" width="3" height="12" rx="1.5" fill="#6f7d5a"/>
      </g>
      <g><animateTransform attributeName="transform" type="rotate" values="-9 -3 0;9 -3 0;-9 -3 0" dur="${T}" ${K} repeatCount="indefinite"/>${solto}</g>
      <g transform="translate(1.5 0)">${topo}</g>
    </g>
  </g>`
}
