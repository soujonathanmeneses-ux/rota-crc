import { MARK_PATH, MARK_TRANSFORM } from './brandmark.js'
import { useId } from 'react'
import {
  Scale, Package, Network, Lightbulb, ScrollText, Factory, ChartLine, Calculator, ShieldCheck, Type, Gavel, Landmark,
  Target, SearchCheck, FileSearch,
} from 'lucide-react'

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
}

export function Logo({ size = 40 }) {
  // quadrado amarelo (var(--accent): #FFC53D no escuro, #A96F00 no claro) + R em forma de pista
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" style={{ flex: 'none' }}>
      <rect width="512" height="512" rx="112" fill="var(--accent)" />
      <path transform={MARK_TRANSFORM} d={MARK_PATH} fill="#1C1405" />
    </svg>
  )
}

export function Wordmark() {
  return <>Rota <span style={{ color: 'var(--accent)' }}>CRC</span></>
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
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent)" />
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

export function Bar({ value = 0, color = 'var(--accent)' }) {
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
  const cores = ['var(--accent)', 'var(--text)', 'var(--accent-2)', 'var(--ok)', 'var(--warn)']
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
