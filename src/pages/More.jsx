import { ChartColumn, Gauge, CalendarDays, ArrowRight, Timer, Trophy, NotebookPen, DevicesIcon, Megaphone, Footprints } from '../components/icons.jsx'
import { Logo, Wordmark } from '../components/ui.jsx'

const ITENS = [
  { to: '/simulado', titulo: 'Simulado', desc: 'Prova completa ou rápida, com cronômetro e cartão de respostas', icon: Timer, cor: 'var(--accent-text)' },
  { to: '/revisao/erros', titulo: 'Caderno de erros', desc: 'Onde você mais erra, por disciplina e por assunto', icon: NotebookPen, cor: 'var(--bad)' },
  { to: '/conquistas', titulo: 'Níveis e conquistas', desc: 'Sua escada de carreira, medalhas e como ganhar XP', icon: Trophy, cor: 'var(--warn)' },
  { to: '/provas', titulo: 'Raio-x das provas', desc: 'As 5 últimas provas da FGV classificadas por assunto', icon: ChartColumn, cor: 'var(--accent-3)' },
  { to: '/desempenho', titulo: 'Desempenho', desc: 'Acerto por disciplina, projeção de nota e constância', icon: Gauge, cor: 'var(--accent)' },
  { to: '/plano', titulo: 'Plano de estudos', desc: 'Prova-alvo, cronograma semanal e ajustes', icon: CalendarDays, cor: 'var(--accent-2)' },
  { to: '/personagem', titulo: 'Seu personagem', desc: 'Pele, cabelo, chapéu e jaqueta de quem faz a trilha', icon: Footprints, cor: 'var(--accent-text)' },
  { to: '/novidades', titulo: 'Atualizações do conteúdo', desc: 'O que mudou nas leis, normas e no app', icon: Megaphone, cor: 'var(--warn)' },
  { to: '/sync', titulo: 'Sincronizar aparelhos', desc: 'Continue no computador de onde parou no celular', icon: DevicesIcon, cor: 'var(--ok)' },
]

export default function More() {
  return (
    <div className="page narrow">
      <div className="row" style={{ gap: 12, marginBottom: 20 }}>
        <Logo size={44} />
        <div>
          <h1 style={{ fontSize: 24 }}><Wordmark /></h1>
          <span className="muted" style={{ fontSize: 13 }}>O caminho certo até o seu registro no CRC</span>
        </div>
      </div>
      <div className="stack">
        {ITENS.map((it) => (
          <a key={it.to} href={`#${it.to}`} className="continue glass hover-lift">
            <span className="stripe" style={{ background: it.cor }} />
            <div className="unit-icon" style={{ width: 46, height: 46, background: `color-mix(in srgb, ${it.cor} 15%, transparent)` }}>
              <it.icon style={{ color: it.cor }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 650 }}>{it.titulo}</div>
              <div className="muted" style={{ fontSize: 13 }}>{it.desc}</div>
            </div>
            <ArrowRight style={{ width: 18, color: 'var(--muted)' }} />
          </a>
        ))}
      </div>
    </div>
  )
}
