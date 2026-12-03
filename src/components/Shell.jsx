import { House, Route, ChartColumn, Timer, Layers, Gauge, CalendarDays, Ellipsis, Flame, Sun, Moon, Zap, ListChecks, Trophy } from 'lucide-react'
import { Logo, Wordmark } from './ui.jsx'
import { MARK_PATH, MARK_TRANSFORM } from './brandmark.js'
import { useStore, nivel } from '../lib/store.jsx'

const NAV = [
  { to: '/', label: 'Início', icon: House, match: [''] },
  { to: '/trilha', label: 'Trilha', icon: Route, match: ['trilha', 'licao', 'desafio'] },
  { to: '/questoes', label: 'Banco de questões', short: 'Questões', icon: ListChecks, match: ['questoes'] },
  { to: '/simulado', label: 'Simulado', icon: Timer, match: ['simulado'] },
  { to: '/revisao', label: 'Revisão e erros', short: 'Revisão', icon: Layers, match: ['revisao'] },
  { to: '/provas', label: 'Raio-x das provas', short: 'Provas', icon: ChartColumn, match: ['provas'] },
  { to: '/desempenho', label: 'Desempenho', icon: Gauge, match: ['desempenho'] },
  { to: '/conquistas', label: 'Níveis e conquistas', short: 'Conquistas', icon: Trophy, match: ['conquistas'] },
  { to: '/plano', label: 'Plano de estudos', icon: CalendarDays, match: ['plano'] },
]

const MOBILE = [NAV[0], NAV[1], NAV[2], NAV[4], { to: '/mais', label: 'Mais', icon: Ellipsis, match: ['mais', 'provas', 'desempenho', 'plano', 'simulado', 'conquistas'] }]

function ativo(item, rota) {
  return item.match.includes(rota[0] || '')
}

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="wm" viewBox="0 0 512 512"><path transform={MARK_TRANSFORM} d={MARK_PATH} fill="currentColor" /></svg>
      <svg viewBox="0 0 1100 700" fill="none">
        <path className="r2" d="M-20 120 C180 90 260 200 460 180 S760 60 1120 110" strokeWidth="1.2" />
        <path className="r2" d="M-20 260 C200 230 300 330 520 310 S820 200 1120 250" strokeWidth="1.2" />
        <path className="r2" d="M-20 400 C220 370 340 470 580 440 S860 340 1120 390" strokeWidth="1.2" />
        <path className="r1" d="M140 640 C260 520 380 560 470 430 S640 250 760 260 S930 150 980 70" strokeWidth="3" />
      </svg>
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
          <div className="brand-name"><Wordmark /></div>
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
        <a href="#/conquistas" className="glass card hover-lift" style={{ padding: 16, display: 'block' }}>
          <div className="row" style={{ gap: 10, marginBottom: 10 }}>
            <span className="lv-badge">{lv.emoji}</span>
            <div style={{ minWidth: 0 }}>
              <div className="eyebrow" style={{ fontSize: 10.5 }}>Nível {lv.n}</div>
              <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>{lv.nome}</div>
            </div>
          </div>
          <div className="bar">
            <span style={{ width: `${(lv.resto / lv.precisa) * 100}%`, background: 'var(--accent)' }} />
          </div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>
            {lv.prox ? `${lv.precisa - lv.resto} XP para ${lv.prox.nome}` : 'Topo da carreira!'}
          </div>
        </a>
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
