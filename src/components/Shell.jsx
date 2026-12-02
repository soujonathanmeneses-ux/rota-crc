import { House, Route, ChartColumn, Timer, Layers, Gauge, CalendarDays, Ellipsis, Flame, Sun, Moon, Zap } from 'lucide-react'
import { Logo } from './ui.jsx'
import { useStore, nivel } from '../lib/store.jsx'

const NAV = [
  { to: '/', label: 'Início', icon: House, match: [''] },
  { to: '/trilha', label: 'Trilha', icon: Route, match: ['trilha', 'licao', 'desafio'] },
  { to: '/provas', label: 'Raio-x das provas', short: 'Provas', icon: ChartColumn, match: ['provas'] },
  { to: '/simulado', label: 'Simulado', icon: Timer, match: ['simulado'] },
  { to: '/revisao', label: 'Revisão', icon: Layers, match: ['revisao'] },
  { to: '/desempenho', label: 'Desempenho', icon: Gauge, match: ['desempenho'] },
  { to: '/plano', label: 'Plano de estudos', icon: CalendarDays, match: ['plano'] },
]

const MOBILE = [NAV[0], NAV[1], NAV[3], NAV[4], { to: '/mais', label: 'Mais', icon: Ellipsis, match: ['mais', 'provas', 'desempenho', 'plano'] }]

function ativo(item, rota) {
  return item.match.includes(rota[0] || '')
}

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />
      <div className="orb o4" />
      <div className="gridlines" />
      <div className="grain" />
    </div>
  )
}

export function Sidebar({ rota }) {
  const { state } = useStore()
  const lv = nivel(state.xp)
  return (
    <aside className="sidebar">
      <a href="#/" className="brand" aria-label="Rota CRC — início">
        <Logo size={40} />
        <div>
          <div className="brand-name">Rota CRC</div>
          <div className="brand-sub">Seu caminho até o registro</div>
        </div>
      </a>
      <nav className="stack gap-s" style={{ gap: 4 }}>
        {NAV.map((n) => (
          <a key={n.to} href={`#${n.to}`} className={`nav-item ${ativo(n, rota) ? 'active' : ''}`}>
            <n.icon />
            {n.label}
          </a>
        ))}
      </nav>
      <div className="sidebar-foot">
        <div className="glass card" style={{ padding: 16 }}>
          <div className="row between" style={{ marginBottom: 8 }}>
            <span className="eyebrow">Nível {lv.n}</span>
            <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>
              {lv.resto}/{lv.precisa} XP
            </span>
          </div>
          <div className="bar">
            <span style={{ width: `${(lv.resto / lv.precisa) * 100}%`, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))' }} />
          </div>
        </div>
      </div>
    </aside>
  )
}

export function Topbar({ titulo }) {
  const { state, dispatch } = useStore()
  const escuro =
    state.tema === 'dark' || (state.tema === 'system' && !window.matchMedia('(prefers-color-scheme: light)').matches)
  return (
    <header className="topbar">
      <div className="row" style={{ gap: 10 }}>
        <a href="#/" className="row mobile-brand" aria-label="Início" style={{ gap: 10 }}>
          <span className="only-mobile"><Logo size={32} /></span>
        </a>
        <span className="topbar-title">{titulo}</span>
      </div>
      <div className="top-stats">
        <span className="stat-pill" title="Dias seguidos estudando">
          <Flame style={{ color: state.streak.atual ? 'var(--warn)' : 'var(--muted)' }} />
          <span className="mono">{state.streak.atual}</span>
        </span>
        <span className="stat-pill" title="Pontos de experiência">
          <Zap style={{ color: 'var(--accent)' }} />
          <span className="mono">{state.xp}</span>
        </span>
        <button
          className="icon-btn"
          onClick={() => dispatch({ type: 'tema', tema: escuro ? 'light' : 'dark' })}
          aria-label={escuro ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'}
          title={escuro ? 'Modo claro' : 'Modo escuro'}
        >
          {escuro ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  )
}

export function BottomNav({ rota }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {MOBILE.map((n) => (
        <a key={n.to} href={`#${n.to}`} className={ativo(n, rota) ? 'active' : ''}>
          <n.icon />
          {n.short || n.label}
        </a>
      ))}
    </nav>
  )
}

export { NAV }
