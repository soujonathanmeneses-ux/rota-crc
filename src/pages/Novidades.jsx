import { useEffect } from 'react'
import { HeroSeal } from '../components/ui.jsx'
import { ArrowRight, Megaphone } from '../components/icons.jsx'
import { NOVIDADES, CONTEUDO_REVISADO } from '../data/novidades.js'
import { useStore } from '../lib/store.jsx'

const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

export default function Novidades() {
  const { dispatch } = useStore()
  useEffect(() => { dispatch({ type: 'vistoNovidades', data: NOVIDADES[0]?.data }) }, [dispatch])
  return (
    <div className="page narrow">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Conteúdo sempre em dia</span>
        <h1 style={{ marginTop: 6 }}>Atualizações</h1>
        <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
          Normas, leis e editais mudam. Quando algo muda, a lição é corrigida e a mudança aparece aqui. Última revisão geral do conteúdo: <strong>{fmt(CONTEUDO_REVISADO)}</strong>.
        </p>
      </section>
      <div className="stack" style={{ marginTop: 18 }}>
        {NOVIDADES.map((n) => (
          <a key={n.titulo} href={n.link || '#/'} className="glass card hover-lift nov-item">
            <span className="nov-ic"><Megaphone weight="duotone" /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="muted" style={{ fontSize: 12.5 }}>{fmt(n.data)}</div>
              <b style={{ display: 'block', fontSize: 16, marginTop: 2 }}>{n.titulo}</b>
              <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>{n.texto}</p>
            </div>
            <ArrowRight style={{ width: 18, color: 'var(--muted)', flex: 'none' }} />
          </a>
        ))}
      </div>
    </div>
  )
}
