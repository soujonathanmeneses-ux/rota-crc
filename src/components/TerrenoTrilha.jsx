import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { caminhanteCimaSVG } from './avatar.js'

// Mapa visto de cima: a trilha de terra liga as lições da unidade.
// Quanto mais avançada a unidade (t de 0 a 1), mais íngreme o terreno:
// mata → campo seco → pedras → neve, com curvas de nível cada vez mais juntas.

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})` }
const faixa = (cores, t) => { const n = cores.length - 1, k = Math.min(n - 1, Math.floor(t * n)); return mix(cores[k], cores[k + 1], t * n - k) }

const PAL = {
  claro: { chao: ['#d5dfb4', '#e3d3a6', '#d2c8b6', '#eef1f4'], arvore: '#7f9a5c', arvoreD: '#5f7a43', pedra: '#b6ab98', pedraL: '#cfc5b2', neve: '#ffffff', terra: '#c4a06a', terraL: '#d9bb88', curva: 'rgba(80,60,20,.14)' },
  escuro: { chao: ['#16231a', '#231f17', '#1e2027', '#2a303c'], arvore: '#24392a', arvoreD: '#1a2b1f', pedra: '#353844', pedraL: '#444857', neve: '#5a6478', terra: '#4a3d2b', terraL: '#5e4d35', curva: 'rgba(255,255,255,.07)' },
}

const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }

function temaAtual() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'claro' : 'escuro'
}

export default function TerrenoTrilha({ indice, total, avatar, atualId }) {
  const ref = useRef(null)
  const [geo, setGeo] = useState(null)
  const [tema, setTema] = useState(temaAtual)

  useEffect(() => {
    const obs = new MutationObserver(() => setTema(temaAtual()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  useLayoutEffect(() => {
    const el = ref.current
    const pai = el?.parentElement
    if (!pai) return
    const medir = () => {
      const caixa = pai.getBoundingClientRect()
      const pts = [...pai.querySelectorAll('.node')].map((n) => {
        const r = n.getBoundingClientRect()
        return { x: r.left - caixa.left + r.width / 2, y: r.top - caixa.top + r.height / 2, id: n.dataset.id }
      })
      const rots = [...pai.querySelectorAll('.node-label, .unit-badge, .node-row > *:not(.node)')].map((n) => {
        const r = n.getBoundingClientRect()
        return { x0: r.left - caixa.left - 18, y0: r.top - caixa.top - 18, x1: r.right - caixa.left + 18, y1: r.bottom - caixa.top + 18 }
      })
      setGeo({ w: caixa.width, h: caixa.height, pts, rots })
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(pai)
    return () => ro.disconnect()
  }, [])

  let svg = ''
  if (geo && geo.pts.length) {
    const { w, h, pts, rots = [] } = geo
    const t = total > 1 ? indice / (total - 1) : 0
    const p = PAL[tema]
    const r = rnd(97 + indice * 13)
    // curvas de nível: mais numerosas e juntas conforme a subida fica íngreme
    const nCurvas = 4 + Math.round(t * 16)
    let curvas = ''
    for (let i = 0; i < nCurvas; i++) {
      const y0 = (i + 0.5) * (h / nCurvas), a = 6 + t * 14, fase = r() * 6
      let d = `M -10 ${y0.toFixed(1)}`
      for (let x = 0; x <= w + 20; x += 30) d += ` L ${x} ${(y0 + Math.sin(x / 70 + fase) * a).toFixed(1)}`
      curvas += `<path d="${d}" fill="none" stroke="${p.curva}" stroke-width="1.2"/>`
    }
    // longe da trilha: árvores no começo, pedras no meio, neve no fim
    const longe = (x, y) => pts.every((q) => Math.hypot(q.x - x, q.y - y) > 80) && rots.every((b) => x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1)
    let deco = ''
    const nArv = Math.round((1 - t) * 26), nPed = Math.round(t * 20), nNeve = t > 0.65 ? Math.round((t - 0.65) * 40) : 0
    for (let i = 0, tent = 0; i < nArv && tent < 400; tent++) {
      const x = r() * w, y = r() * h
      if (!longe(x, y)) continue
      const s = 0.7 + r() * 0.8; i++
      deco += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})"><circle cx="3" cy="4" r="11" fill="#000" opacity=".12"/><circle r="10" fill="${p.arvoreD}"/><circle cx="-2" cy="-2" r="7" fill="${p.arvore}"/></g>`
    }
    for (let i = 0, tent = 0; i < nPed && tent < 400; tent++) {
      const x = r() * w, y = r() * h
      if (!longe(x, y)) continue
      const s = 0.6 + r() * 1.1; i++
      deco += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)}) rotate(${(r() * 360) | 0})"><path d="M-10 2 L-6 -7 L5 -8 L11 0 L6 8 L-5 8Z" fill="${p.pedra}"/><path d="M-6 -7 L5 -8 L2 -1 L-7 -1Z" fill="${p.pedraL}"/></g>`
    }
    for (let i = 0; i < nNeve; i++) {
      const x = r() * w, y = r() * h, rx = 20 + r() * 40
      deco += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${(rx * 0.45).toFixed(0)}" fill="${p.neve}" opacity="${tema === 'claro' ? 0.9 : 0.35}"/>`
    }
    // a trilha: curva suave passando pelo centro de cada lição
    const ext = [{ x: pts[0].x, y: -20 }, ...pts, { x: pts[pts.length - 1].x, y: h + 20 }]
    let d = `M ${ext[0].x} ${ext[0].y}`
    for (let i = 1; i < ext.length; i++) { const a = ext[i - 1], b = ext[i], my = (a.y + b.y) / 2; d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}` }
    const trilha = `<path d="${d}" fill="none" stroke="${p.terra}" stroke-width="26" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="${p.terraL}" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>`
    // você: ao lado da lição atual, olhando para a próxima
    let voce = ''
    const i = pts.findIndex((q) => q.id === atualId)
    if (i >= 0) {
      // na trilha, saindo da lição atual rumo à próxima
      const a = pts[i], b = pts[i + 1] || { x: a.x, y: a.y + 200 }
      const k = 0.58, x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k
      const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
      voce = caminhanteCimaSVG(avatar, { x, y, ang, s: 1.4 })
    }
    svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" fill="${faixa(p.chao, t)}"/>${curvas}${deco}${trilha}${voce}</svg>`
  }
  return <div ref={ref} className="terreno" dangerouslySetInnerHTML={{ __html: svg }} />
}
