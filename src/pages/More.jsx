import { ChartColumn, Gauge, CalendarDays, ArrowRight } from 'lucide-react'
import { Logo } from '../components/ui.jsx'

const ITENS = [
  { to: '/provas', titulo: 'Raio-x das provas', desc: 'As 5 últimas provas da FGV classificadas por assunto', icon: ChartColumn, cor: 'var(--accent-3)' },
  { to: '/desempenho', titulo: 'Desempenho', desc: 'Acerto por disciplina, projeção de nota e constância', icon: Gauge, cor: 'var(--accent)' },
  { to: '/plano', titulo: 'Plano de estudos', desc: 'Prova-alvo, cronograma semanal e ajustes', icon: CalendarDays, cor: 'var(--accent-2)' },
]

export default function More() {
  return (
    <div className="page narrow">
      <div className="row" style={{ gap: 12, marginBottom: 20 }}>
        <Logo size={44} />
        <div>
          <h1 style={{ fontSize: 24 }}>Suficiente</h1>
          <span className="muted" style={{ fontSize: 13 }}>Seu app de estudo para o Exame de Suficiência</span>
        </div>
      </div>
      <div className="stack">
        {ITENS.map((it) => (
          <a key={it.to} href={`#${it.to}`} className="continue glass hover-lift">
            <span className="stripe" style={{ background: it.cor }} />
            <div className="unit-icon" style={{ width: 46, height: 46, background: `linear-gradient(135deg, ${it.cor}, color-mix(in srgb, ${it.cor} 45%, #000))` }}>
              <it.icon style={{ color: '#fff' }} />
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
