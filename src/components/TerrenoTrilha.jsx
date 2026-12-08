import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { caminhanteCimaSVG } from './avatar.js'

// Mapa visto de cima: cada unidade é um trecho da mesma trilha, colado no anterior.
// Quanto mais avançada a unidade, mais íngreme o terreno:
// mata → campo seco → pedras → neve, com curvas de nível cada vez mais juntas.
// Vivo: copas balançando, sombra de nuvem passando, pássaros, tracejado andando
// e o seu personagem caminhando até a lição atual.

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})` }
const faixa = (cores, t) => { t = Math.max(0, Math.min(1, t)); const n = cores.length - 1, k = Math.min(n - 1, Math.floor(t * n)); return mix(cores[k], cores[k + 1], t * n - k) }

const PAL = {
  claro: { chao: ['#d5dfb4', '#e3d3a6', '#d2c8b6', '#eef1f4'], arvore: '#7f9a5c', arvoreD: '#5f7a43', pedra: '#b6ab98', pedraL: '#cfc5b2', neve: '#ffffff', terra: '#c9a46c', terraL: '#e6cd9c', feito: '#e0a43a', curva: 'rgba(80,60,20,.14)', nuvem: 'rgba(60,50,30,.10)', ave: '#5d5a52' },
  escuro: { chao: ['#16231a', '#231f17', '#1e2027', '#2a303c'], arvore: '#2a4230', arvoreD: '#1c2e21', pedra: '#353844', pedraL: '#444857', neve: '#5a6478', terra: '#4a3d2b', terraL: '#7a6544', feito: '#a77a2c', curva: 'rgba(255,255,255,.07)', nuvem: 'rgba(0,0,0,.28)', ave: '#c9cfda' },
}

const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
const temaAtual = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'claro' : 'escuro')
const semMovimento = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// curva suave passando pelos pontos
const curva = (ext) => {
  let d = `M ${ext[0].x} ${ext[0].y}`
  for (let i = 1; i < ext.length; i++) { const a = ext[i - 1], b = ext[i], my = (a.y + b.y) / 2; d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}` }
  return d
}

export default function TerrenoTrilha({ indice, total, avatar, atualId, estado = 'futuro' }) {
  const ref = useRef(null)
  const [geo, setGeo] = useState(null)
  const [tema, setTema] = useState(temaAtual)

  useEffect(() => {
    const obs = new MutationObserver(() => setTema(temaAtual()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  useLayoutEffect(() => {
    const pai = ref.current?.parentElement
    if (!pai) return
    const medir = () => {
      const caixa = pai.getBoundingClientRect()
      const rel = (r) => ({ x: r.left - caixa.left + r.width / 2, y: r.top - caixa.top + r.height / 2 })
      const pts = [...pai.querySelectorAll('.node')].map((n) => ({ ...rel(n.getBoundingClientRect()), id: n.dataset.id }))
      const eixo = pai.querySelector('.trilho-eixo')
      const ex = eixo ? rel(eixo.getBoundingClientRect()).x : caixa.width / 2
      const rots = [...pai.querySelectorAll('.node-label, .trecho-placa')].map((n) => {
        const r = n.getBoundingClientRect()
        return { x0: r.left - caixa.left - 16, y0: r.top - caixa.top - 14, x1: r.right - caixa.left + 16, y1: r.bottom - caixa.top + 14 }
      })
      setGeo({ w: Math.round(caixa.width), h: Math.round(caixa.height), pts, rots, ex })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(pai)
    return () => ro.disconnect()
  }, [])

  let svg = ''
  if (geo && geo.pts.length) {
    const { w, h, pts, rots, ex } = geo
    const t = total > 1 ? indice / (total - 1) : 0
    const t0 = indice / total, t1 = (indice + 1) / total
    const p = PAL[tema]
    const anima = !semMovimento()
    const r = rnd(97 + indice * 13)
    const gid = `tg-${indice}-${tema}`

    // curvas de nível: mais numerosas e juntas conforme a subida fica íngreme
    const nCurvas = Math.round((h / 900) * (5 + t * 16))
    let curvas = ''
    for (let i = 0; i < nCurvas; i++) {
      const y0 = (i + 0.5) * (h / nCurvas), a = 6 + t * 16, fase = r() * 6
      let d = `M -10 ${y0.toFixed(1)}`
      for (let x = 0; x <= w + 20; x += 30) d += ` L ${x} ${(y0 + Math.sin(x / 70 + fase) * a).toFixed(1)}`
      curvas += `<path d="${d}" fill="none" stroke="${p.curva}" stroke-width="1.2"/>`
    }

    // árvores no começo, pedras no meio, neve no fim, sempre longe da trilha e dos textos
    const longe = (x, y) => y > 18 && y < h - 18 && pts.every((q) => Math.hypot(q.x - x, q.y - y) > 60) && Math.abs(x - ex) > 64
      && rots.every((b) => x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1)
    const area = (w * h) / 100000
    let deco = ''
    const nArv = Math.round((1 - t) * 9 * area), nPed = Math.round(t * 7 * area), nNeve = t > 0.65 ? Math.round((t - 0.65) * 14 * area) : 0
    for (let i = 0, tent = 0; i < nArv && tent < 900; tent++) {
      const x = r() * w, y = r() * h
      if (!longe(x, y)) continue
      const s = 0.7 + r() * 0.8; i++
      deco += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><circle cx="3" cy="4" r="11" fill="#000" opacity=".14"/><g class="copa" style="animation-delay:-${(r() * 4).toFixed(1)}s"><circle r="10" fill="${p.arvoreD}"/><circle cx="-2" cy="-2" r="7" fill="${p.arvore}"/></g></g>`
    }
    for (let i = 0, tent = 0; i < nPed && tent < 900; tent++) {
      const x = r() * w, y = r() * h
      if (!longe(x, y)) continue
      const s = 0.6 + r() * 1.1; i++
      deco += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)}) rotate(${(r() * 360) | 0})"><path d="M-10 2 L-6 -7 L5 -8 L11 0 L6 8 L-5 8Z" fill="${p.pedra}"/><path d="M-6 -7 L5 -8 L2 -1 L-7 -1Z" fill="${p.pedraL}"/></g>`
    }
    for (let i = 0, tent = 0; i < nNeve && tent < 400; tent++) {
      const x = r() * w, y = r() * h
      if (!longe(x, y)) continue
      const rx = 16 + r() * 34; i++
      deco += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx * 0.45).toFixed(0)}" fill="${p.neve}" opacity="${tema === 'claro' ? 0.9 : 0.35}"/>`
    }

    // a trilha: entra e sai pelo eixo, assim os trechos se encaixam
    const ext = [{ x: ex, y: -4 }, ...pts, { x: ex, y: h + 4 }]
    const d = curva(ext)
    const iAtual = pts.findIndex((q) => q.id === atualId)
    const dFeito = estado === 'feito' ? d : estado === 'atual' && iAtual >= 0 ? curva(ext.slice(0, iAtual + 2)) : ''
    const trilha = `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="32" stroke-linecap="round" transform="translate(2 3)"/>
      <path d="${d}" fill="none" stroke="${p.terra}" stroke-width="26" stroke-linecap="round"/>
      ${dFeito ? `<path d="${dFeito}" fill="none" stroke="${p.feito}" stroke-opacity=".55" stroke-width="12" stroke-linecap="round"/>` : ''}
      <path class="${anima ? 'pegadas' : ''}" d="${d}" fill="none" stroke="${p.terraL}" stroke-width="2.2" stroke-dasharray="3 11" stroke-linecap="round"/>`

    // sombras de nuvem e pássaros atravessando o mapa
    let ceu = ''
    if (anima) {
      for (let i = 0; i < Math.max(1, Math.round(h / 700)); i++) {
        const y = r() * h, rx = 110 + r() * 90, dur = 38 + r() * 20, atraso = -r() * dur
        ceu += `<ellipse cx="0" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx * 0.55).toFixed(0)}" fill="url(#nv-${gid})"><animateTransform attributeName="transform" type="translate" from="${-rx * 1.2} 0" to="${w + rx * 1.2} ${(r() * 80 - 40).toFixed(0)}" dur="${dur.toFixed(0)}s" begin="${atraso.toFixed(1)}s" repeatCount="indefinite"/></ellipse>`
      }
      const ave = (dx, dy) => `<path d="M${dx} ${dy} q 4 -5 8 0 q 4 -5 8 0" fill="none" stroke="${p.ave}" stroke-width="1.6" stroke-linecap="round"><animate attributeName="d" values="M${dx} ${dy} q 4 -5 8 0 q 4 -5 8 0;M${dx} ${dy} q 4 2 8 0 q 4 2 8 0;M${dx} ${dy} q 4 -5 8 0 q 4 -5 8 0" dur=".7s" repeatCount="indefinite"/></path>`
      const yb = 40 + r() * (h - 80)
      ceu += `<g opacity=".8">${ave(0, 0)}${ave(-14, 10)}${ave(-12, -12)}<animateTransform attributeName="transform" type="translate" values="${w + 40} ${yb.toFixed(0)};-80 ${(yb + 90).toFixed(0)}" dur="16s" begin="-${(r() * 16).toFixed(1)}s" repeatCount="indefinite"/></g>`
    }

    // você: caminhando da lição anterior até a atual
    let voce = ''
    if (iAtual >= 0) {
      const b = pts[iAtual], a = ext[iAtual]
      if (anima) {
        const seg = curva([a, b])
        voce = `<g opacity="0">${caminhanteCimaSVG(avatar, { s: 1.45 })}
          <animateMotion path="${seg}" rotate="auto" dur="7s" keyPoints="0;0.62;0.62" keyTimes="0;0.7;1" calcMode="linear" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0;1;1;1;0" keyTimes="0;0.1;0.7;0.92;1" dur="7s" repeatCount="indefinite"/></g>`
      } else {
        const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
        voce = caminhanteCimaSVG(avatar, { x: a.x + (b.x - a.x) * 0.6, y: a.y + (b.y - a.y) * 0.6, ang, s: 1.45 })
      }
    }

    svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${faixa(p.chao, t0)}"/><stop offset="1" stop-color="${faixa(p.chao, t1)}"/></linearGradient>
      <radialGradient id="nv-${gid}"><stop offset="0" stop-color="${p.nuvem}"/><stop offset="1" stop-color="${p.nuvem}" stop-opacity="0"/></radialGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#${gid})"/>${curvas}${trilha}${deco}${voce}${ceu}</svg>`
  }
  return <div ref={ref} className="terreno" dangerouslySetInnerHTML={{ __html: svg }} />
}
