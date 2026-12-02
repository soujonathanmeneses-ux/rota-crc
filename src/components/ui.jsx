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
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="lg-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="0.55" stopColor="var(--accent-3)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#lg-a)" />
      <rect x="2" y="2" width="44" height="44" rx="14" fill="none" stroke="rgba(255,255,255,.35)" />
      {/* rota: partida → caminho sinuoso → destino (marcador) */}
      <path d="M13 36 C13 28, 27 30, 26 23 C25 17, 18 18, 20 13" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="0.1 5" fill="none" opacity=".9" />
      <circle cx="13" cy="36" r="3.2" fill="#fff" />
      <path d="M33 9.5c-3.6 0-6.3 2.7-6.3 6.1 0 4.4 6.3 10.4 6.3 10.4s6.3-6 6.3-10.4c0-3.4-2.7-6.1-6.3-6.1z" fill="#fff" />
      <circle cx="33" cy="15.6" r="2.3" fill="url(#lg-a)" />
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
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent-2)" />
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
        background: `linear-gradient(135deg, ${unidade.cor}, color-mix(in srgb, ${unidade.cor} 55%, #000))`,
      }}
    >
      <I style={{ color: '#fff' }} />
    </div>
  )
}

export function Confetti({ n = 36 }) {
  const cores = ['var(--accent)', 'var(--accent-2)', 'var(--accent-3)', 'var(--warn)', '#ff7ab6']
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
