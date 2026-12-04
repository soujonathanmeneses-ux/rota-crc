import { MARK_PATH, MARK_TRANSFORM } from './brandmark.js'
import { useId, useEffect } from 'react'
import {
  Scale, Package, Network, Lightbulb, ScrollText, Factory, ChartLine, Calculator, ShieldCheck, Type, Gavel, Landmark,
  Target, SearchCheck, FileSearch, Receipt,
} from './icons.jsx'

export const ICONES = {
  geral1: Scale,
  geral2: Package,
  geral3: Network,
  teoria: Lightbulb,
  nbc: ScrollText,
  custos: Factory,
  gerencial: ChartLine,
  matfin: Calculator,
  etica: ShieldCheck,
  portugues: Type,
  direito: Gavel,
  publica: Landmark,
  controladoria: Target,
  auditoria: SearchCheck,
  pericia: FileSearch,
  reforma: Receipt,
}

export function Logo({ size = 40 }) {
  // quadrado amarelo da marca + R em forma de pista
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" style={{ flex: 'none' }}>
      <rect width="512" height="512" rx="112" fill="#FFC53D" />
      <path transform={MARK_TRANSFORM} d={MARK_PATH} fill="#1C1405" />
    </svg>
  )
}

export function Wordmark() {
  return <>Rota <span style={{ color: 'var(--accent-text)' }}>CRC</span></>
}

// Selo da marca: o R-pista recortado, sangrando pela borda direita do cartão
export function HeroSeal() {
  return (
    <svg className="hero-seal" viewBox="0 0 512 512" aria-hidden="true">
      <path transform={MARK_TRANSFORM} d={MARK_PATH} fill="currentColor" />
    </svg>
  )
}

// Insígnias de carreira (sem emoji):
// N1–3 divisas em bronze · N4–7 escudo hexagonal com pista em aço · N8–10 selo circular dourado
export function Insignia({ n = 1, size = 40, locked = false }) {
  const id = useId().replace(/:/g, '')
  let corpo
  if (n <= 3) {
    const c = 'var(--ins-bronze)'
    corpo = (
      <>
        <rect x="4" y="4" width="40" height="40" rx="11" fill={`color-mix(in srgb, ${c} 16%, transparent)`} stroke={`color-mix(in srgb, ${c} 45%, transparent)`} strokeWidth="1.2" />
        {Array.from({ length: n }).map((_, k) => {
          const y = 27 + (k - (n - 1) / 2) * 7.5
          return <path key={k} d={`M15 ${y + 4} L24 ${y - 3} L33 ${y + 4}`} fill="none" stroke={c} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        })}
      </>
    )
  } else if (n <= 7) {
    const c = 'var(--ins-steel)'
    const hex = 'M24 4.5 L41 14.2 L41 33.8 L24 43.5 L7 33.8 L7 14.2 Z'
    corpo = (
      <>
        <defs><clipPath id={`h${id}`}><path d={hex} /></clipPath></defs>
        <path d={hex} fill={`color-mix(in srgb, ${c} 16%, transparent)`} stroke={c} strokeWidth="1.8" strokeLinejoin="round" />
        <g clipPath={`url(#h${id})`} stroke={c} fill="none" strokeLinecap="round">
          <path d="M11 33 L27 11" strokeWidth="1.8" />
          <path d="M21 35 L37 13" strokeWidth="1.8" />
          <path d="M16 34 L32 12" strokeWidth="1.6" strokeDasharray="3 3.2" />
        </g>
        {Array.from({ length: n - 3 }).map((_, k) => (
          <circle key={k} cx={24 + (k - (n - 4) / 2) * 4.6} cy="38.4" r="1.5" fill={c} />
        ))}
      </>
    )
  } else {
    const c = 'var(--ins-gold)'
    const topo = n === 10
    corpo = (
      <>
        <circle cx="24" cy="24" r="20.5" fill={topo ? c : `color-mix(in srgb, ${c} 16%, transparent)`} stroke={c} strokeWidth="1.8" />
        {n >= 9 && <circle cx="24" cy="24" r="16.5" fill="none" stroke={topo ? '#1c1405' : c} strokeWidth="1" strokeDasharray={topo ? '0' : '2 2.4'} opacity={topo ? 0.35 : 1} />}
        <g transform="translate(13.5 13.5) scale(0.041)">
          <path transform={MARK_TRANSFORM} d={MARK_PATH} fill={topo ? '#1c1405' : c} />
        </g>
      </>
    )
  }
  return (
    <svg className={`insignia ${locked ? 'locked' : ''}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      {corpo}
    </svg>
  )
}

export function Ring({ value = 0, size = 120, stroke = 10, color = 'var(--accent)', gradient = false, track = 'var(--glass-soft)', children }) {
  const id = useId().replace(/:/g, '')
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.max(0, Math.min(1, value))
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {gradient && (
          <defs>
            <linearGradient id={`rg${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#b87a00" />
              <stop offset="1" stopColor="#ffc53d" />
            </linearGradient>
          </defs>
        )}
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={gradient ? `url(#rg${id})` : color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          style={{ transition: 'stroke-dashoffset 900ms cubic-bezier(.2,.8,.2,1)' }}
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  )
}

export function Bar({ value = 0, color = 'var(--grad-brand)' }) {
  return (
    <div className="bar">
      <span style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%`, background: color }} />
    </div>
  )
}

export function UnitIcon({ unidade, size = 52 }) {
  const I = ICONES[unidade.id] || Scale
  return (
    <div
      className="unit-icon"
      style={{
        width: size,
        height: size,
        color: unidade.cor,
        background: `color-mix(in srgb, ${unidade.cor} 16%, transparent)`,
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${unidade.cor} 30%, transparent)`,
      }}
    >
      <I style={{ color: unidade.cor }} />
    </div>
  )
}

export function Confetti({ n = 36 }) {
  const cores = ['var(--logo)', 'var(--text)', 'var(--logo)', 'var(--ok)', 'var(--brand)']
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: cores[i % cores.length],
            animationDelay: `${(i % 9) * 0.12}s`,
            animationDuration: `${2.2 + (i % 5) * 0.3}s`,
            transform: `rotate(${i * 23}deg)`,
          }}
        />
      ))}
    </div>
  )
}

// Enquanto uma sessão de questões está aberta, o celular esconde a barra de navegação
// e mostra só o rodapé de ação.
let sessoes = 0
export function useSessao(ativa = true) {
  useEffect(() => {
    if (!ativa) return
    sessoes++
    document.body.classList.add('in-session')
    return () => {
      sessoes--
      if (!sessoes) document.body.classList.remove('in-session')
    }
  }, [ativa])
}
