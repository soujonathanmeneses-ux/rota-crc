import { House, Route, ChartColumn, Timer, Layers, Gauge, CalendarDays, Ellipsis, Flame, Sun, Moon, Zap, ListChecks, Trophy, Footprints } from './icons.jsx'
import { Logo, Wordmark, Insignia } from './ui.jsx'
import { CENARIO } from './cenario.js'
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
  { to: '/plano', label: 'Plano de estudos', icon: CalendarDays, match: ['plano', 'sync'] },
  { to: '/personagem', label: 'Seu personagem', short: 'Personagem', icon: Footprints, match: ['personagem'] },
]

const MOBILE = [NAV[0], NAV[1], NAV[2], NAV[4], { to: '/mais', label: 'Mais', icon: Ellipsis, match: ['mais', 'provas', 'desempenho', 'plano', 'simulado', 'conquistas', 'sync', 'novidades', 'personagem'] }]

function ativo(item, rota) {
  return item.match.includes(rota[0] || '')
}

const PISTA = 'M 1180 -60 C 1020 180, 1340 360, 1140 620 C 980 820, 1180 920, 1120 1020'

// Fundo: luz ambiente âmbar + estrada parada com veículos passando nas duas mãos
// mesma velocidade dentro de cada faixa (só muda a largada), para ninguém atravessar o carro da frente
const VEICULOS = [
  { faixa: 14, dur: 21, ini: -2, sobe: false },
  { faixa: 14, dur: 21, ini: -9, sobe: false },
  { faixa: 14, dur: 21, ini: -16, sobe: false },
  { faixa: -14, dur: 26, ini: -5, sobe: true },
  { faixa: -14, dur: 26, ini: -18, sobe: true },
]

function Veiculo({ faixa, dur, ini, sobe }) {
  return (
    <g transform={`translate(${faixa} 0)`}>
      <g className="car">
        <path className="beam" d="M10 -3 L74 -20 L74 20 L10 3 Z" fill="url(#farol)" />
        <rect className="body" x="-12" y="-6" width="24" height="12" rx="4" />
        <rect className="glass-c" x="1" y="-4.4" width="5.5" height="8.8" rx="1.6" />
        <circle className="head" cx="11.2" cy="-3.6" r="1.5" />
        <circle className="head" cx="11.2" cy="3.6" r="1.5" />
        <rect className="tail" x="-12.6" y="-5" width="1.8" height="2.6" rx=".8" />
        <rect className="tail" x="-12.6" y="2.4" width="1.8" height="2.6" rx=".8" />
        <animateMotion
          dur={`${dur}s`}
          begin={`${ini}s`}
          repeatCount="indefinite"
          rotate={sobe ? "auto-reverse" : "auto"}
          path={PISTA}
          {...(sobe ? { keyPoints: '1;0', keyTimes: '0;1', calcMode: 'linear' } : {})}
        />
      </g>
    </g>
  )
}

const PECAS = {
  ripple: <path className="sc-ripple" d="M-30 0 Q0 -8 30 0 M-20 8 Q0 1 20 8" />,
  tuft: <path className="sc-grass" d="M0 0 L-6 -7 M0 0 L-1.5 -10 M0 0 L4 -9 M0 0 L8 -4 M0 0 L-8 -2" />,
  rock: (
    <>
      <path className="sc-shadow" d="M-6 0 L-1 -5 L8 -4 L13 2 L10 9 L0 11 L-6 6Z" />
      <path className="sc-rock" d="M-9 -3 L-4 -8 L5 -7 L10 -1 L7 6 L-3 8 L-9 3Z" />
      <path className="sc-rock-hi" d="M-4 -8 L5 -7 L2 -2 L-6 -3Z" />
    </>
  ),
  bush: (
    <>
      <circle className="sc-shadow" cx="4" cy="4" r="12" />
      <circle className="sc-bush" cx="-4" cy="-2" r="8" />
      <circle className="sc-bush" cx="5" cy="-3" r="7" />
      <circle className="sc-bush" cx="1" cy="5" r="7.5" />
      <circle className="sc-bush-hi" cx="-4" cy="-4" r="3.5" />
      <circle className="sc-bush-hi" cx="5" cy="-5" r="2.5" />
    </>
  ),
}

// Beira de estrada vista de cima: areia, pedras, arbustos e tufos de capim
function Cenario() {
  return (
    <g className="cenario">
      {['ripple', 'tuft', 'rock', 'bush'].map((tipo) =>
        CENARIO[tipo].map(([x, y, e, r], i) => (
          <g key={tipo + i} transform={`translate(${x} ${y}) rotate(${tipo === 'rock' || tipo === 'bush' ? r : r % 40 - 20}) scale(${e})`}>
            {PECAS[tipo]}
          </g>
        )),
      )}
    </g>
  )
}

export function Backdrop() {
  const parado = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return (
    <div className="app-bg" aria-hidden="true">
      <div className="app-bg-glow" />
      <svg className="app-bg-route" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMaxYMid slice">
        <defs>
          <linearGradient id="farol" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--car-beam)" stopOpacity="0.55" />
            <stop offset="1" stopColor="var(--car-beam)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="ground" d={PISTA} strokeWidth="112" />
        <Cenario />
        <path className="lane" d={PISTA} strokeWidth="60" />
        <path className="stud" d={PISTA} transform="translate(-38 0)" strokeWidth="3" />
        <path className="stud" d={PISTA} transform="translate(38 0)" strokeWidth="3" />
        <path className="edge" d={PISTA} transform="translate(-30 0)" strokeWidth="2.2" />
        <path className="edge" d={PISTA} transform="translate(30 0)" strokeWidth="2.2" />
        <path className="dash" d={PISTA} strokeWidth="2" />
        {!parado && VEICULOS.map((v, i) => <Veiculo key={i} {...v} />)}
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
            <n.icon weight={ativo(n, rota) ? 'duotone' : 'regular'} />
            {n.label}
          </a>
        ))}
      </nav>
      <div className="sidebar-foot">
        <a href="#/conquistas" className="glass card hover-lift" style={{ padding: 16, display: 'block' }}>
          <div className="row" style={{ gap: 10, marginBottom: 10 }}>
            <span className="lv-badge"><Insignia n={lv.n} size={38} /></span>
            <div style={{ minWidth: 0 }}>
              <div className="eyebrow" style={{ fontSize: 10.5 }}>Nível {lv.n}</div>
              <div style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>{lv.nome}</div>
            </div>
          </div>
          <div className="bar">
            <span style={{ width: `${(lv.resto / lv.precisa) * 100}%`, background: 'var(--grad-brand)' }} />
          </div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>
            {lv.prox ? `${lv.precisa - lv.resto} XP para ${lv.prox.nome}` : 'Topo da carreira!'}
          </div>
        </a>
      </div>
    </aside>
  )
}

export function Topbar({ titulo, curto }) {
  const { state, dispatch } = useStore()
  const escuro =
    state.tema === 'dark' || (state.tema === 'system' && !window.matchMedia('(prefers-color-scheme: light)').matches)
  return (
    <header className="topbar">
      <div className="row" style={{ gap: 10 }}>
        <a href="#/" className="row mobile-brand" aria-label="Início" style={{ gap: 10 }}>
          <span className="only-mobile"><Logo size={32} /></span>
        </a>
        <span className="topbar-title">{curto ? <><span className="hide-mobile">{titulo}</span><span className="only-mobile">{curto}</span></> : titulo}</span>
      </div>
      <div className="top-stats">
        <span className="stat-pill" title="Dias seguidos estudando">
          <Flame style={{ color: state.streak.atual ? 'var(--warn)' : 'var(--muted)' }} />
          <span className="mono">{state.streak.atual}</span>
        </span>
        <span className="stat-pill" title="Pontos de experiência">
          <Zap style={{ color: 'var(--accent-text)' }} />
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
          <n.icon weight={ativo(n, rota) ? 'duotone' : 'regular'} />
          {n.short || n.label}
        </a>
      ))}
    </nav>
  )
}

export { NAV }
