import { useState } from 'react'
import { HeroSeal } from '../components/ui.jsx'
import { ArrowLeft, ArrowRight, ExternalLink, FileText, CircleCheck, Info, CalendarDays, Share2, Target } from '../components/icons.jsx'
import { proximasEdicoes } from '../data/edicoes.js'
import { diasAte } from '../lib/text.jsx'
import { PROVAS, DISCIPLINAS, contagemPorDisciplina, mediaPorDisciplina, disc, INFO_EXAME } from '../data/exams.js'
import { LICAO } from '../data/index.js'
import { useStore } from '../lib/store.jsx'
import { assuntosCampeoes } from './Home.jsx'

export function Exams() {
  const media = mediaPorDisciplina()
  const campeoes = assuntosCampeoes(12)
  const { state } = useStore()
  const max = Math.max(...PROVAS.flatMap((p) => Object.values(contagemPorDisciplina(p))))

  return (
    <div className="page">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Raio-x das provas</span>
        <h1 style={{ marginTop: 8 }}>As 5 últimas provas da FGV, questão por questão</h1>
        <p className="muted" style={{ marginTop: 10, maxWidth: 720 }}>
          Classificamos as 250 questões das edições 2024.2 a 2026.2 por disciplina e por assunto. Use isso para estudar primeiro o que mais pesa. Os cadernos oficiais estão linkados em cada edição.
        </p>
        <div className="row wrap" style={{ gap: 8, marginTop: 16 }}>
          <span className="chip"><FileText /> {INFO_EXAME.questoes} questões · {INFO_EXAME.alternativas} alternativas</span>
          <span className="chip ok"><CircleCheck /> Aprova com {INFO_EXAME.aprovacao} acertos</span>
          <span className="chip long"><Info /> {INFO_EXAME.vigencia}</span>
        </div>
      </section>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {PROVAS.slice().reverse().map((p) => {
          const c = contagemPorDisciplina(p)
          return (
            <a key={p.id} href={`#/provas/${p.id}`} className="glass card hover-lift">
              <div className="row between">
                <span className="eyebrow">{p.titulo}</span>
                <span className="chip"><CalendarDays /> {p.data}</span>
              </div>
              <div className="mono grad-text" style={{ fontSize: 34, fontWeight: 750, margin: '10px 0 6px' }}>{p.id}</div>
              <div className="stack-bar" style={{ height: 12 }}>
                {DISCIPLINAS.map((d) => c[d.id] ? <span key={d.id} style={{ flex: c[d.id], background: d.cor }} title={`${d.curto}: ${c[d.id]}`} /> : null)}
              </div>
              <div className="row between" style={{ fontSize: 13.5 }}>
                <span className="muted">Geral: <strong className="mono">{c.geral}</strong> questões</span>
                <span className="row" style={{ gap: 4, color: 'var(--text-2)' }}>Abrir <ArrowRight style={{ width: 15 }} /></span>
              </div>
            </a>
          )
        })}
      </div>

      <Proximas />

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow">Mapa de calor</div>
        <h2 style={{ fontSize: 19, margin: '4px 0 18px' }}>Questões por disciplina em cada edição</h2>
        <div style={{ overflowX: 'auto' }}>
          <div className="heat">
            <div className="heat-row" style={{ color: 'var(--muted)', fontSize: 12, fontWeight: 650 }}>
              <span>Disciplina</span>
              {PROVAS.map((p) => <span key={p.id} style={{ textAlign: 'center' }} className="mono"><span className="hide-mobile">{p.id}</span><span className="only-mobile">{p.id.slice(2)}</span></span>)}
              <span style={{ textAlign: 'center' }}><span className="hide-mobile">Média</span><span className="only-mobile">Méd.</span></span>
            </div>
            {media.map((d) => (
              <div key={d.id} className="heat-row">
                <span className="row" style={{ gap: 8 }}><span className="dot" style={{ background: d.cor }} />{d.curto}</span>
                {PROVAS.map((p) => {
                  const n = contagemPorDisciplina(p)[d.id] || 0
                  return (
                    <span key={p.id} className="heat-cell" style={{ background: `color-mix(in srgb, ${d.cor} ${Math.round(10 + (n / max) * 75)}%, transparent)`, color: n / max > 0.5 ? '#fff' : 'var(--text)' }}>
                      {n}
                    </span>
                  )
                })}
                <span className="mono" style={{ textAlign: 'center', fontWeight: 700 }}>{d.media.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow">Ranking de assuntos</div>
        <h2 style={{ fontSize: 19, margin: '4px 0 6px' }}>Os 12 assuntos que mais apareceram</h2>
        <p className="muted" style={{ fontSize: 14, marginBottom: 14 }}>Quantas vezes cada lição foi cobrada somando as 5 provas.</p>
        <div className="grid g2" style={{ gap: 8 }}>
          {campeoes.map(({ licao, vezes }, k) => {
            const d = disc(licao.disciplina)
            return (
              <a key={licao.id} href={`#/licao/${licao.id}`} className="q-row">
                <span className="n" style={{ background: `color-mix(in srgb, ${d.cor} 18%, transparent)`, color: d.cor }}>{k + 1}</span>
                <span>
                  <span style={{ fontWeight: 600 }}>{licao.titulo}</span>
                  <span className="muted" style={{ display: 'block', fontSize: 12.5 }}>{d.curto} · {vezes} questões</span>
                </span>
                {state.licoes[licao.id] ? <CircleCheck style={{ width: 18, color: 'var(--ok)' }} /> : <ArrowRight style={{ width: 16, color: 'var(--muted)' }} />}
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function Proximas() {
  const { state, dispatch, avisar } = useStore()
  const lista = proximasEdicoes(4)
  async function compartilhar(e, dias) {
    const dt = new Date(e.data + 'T12:00:00').toLocaleDateString('pt-BR')
    const texto = `Faltam ${dias} dias para o Exame do CFC ${e.id} (${dt}${e.oficial ? '' : ', data estimada'}). Bora estudar com a Rota CRC?`
    const url = window.location.origin
    try {
      if (navigator.share) await navigator.share({ title: 'Rota CRC', text: texto, url })
      else { await navigator.clipboard.writeText(`${texto} ${url}`); avisar('Mensagem copiada — é só colar e enviar') }
    } catch { /* compartilhamento cancelado */ }
  }
  return (
    <section style={{ marginTop: 26 }}>
      <div className="section-head" style={{ marginTop: 0 }}>
        <div>
          <div className="eyebrow">Calendário</div>
          <h2>Próximas edições</h2>
        </div>
      </div>
      <div className="grid g4 next-grid">
        {lista.map((e) => {
          const dias = diasAte(e.data)
          const alvo = state.meta.edicao === e.id
          return (
            <div key={e.id} className={`glass card next-ed ${alvo ? 'alvo' : ''}`}>
              <div className="row between" style={{ gap: 8 }}>
                <span className="mono" style={{ fontWeight: 800, fontSize: 20 }}>{e.id}</span>
                <span className={`chip ${e.oficial ? 'ok' : ''}`}>{e.oficial ? 'Oficial' : 'Estimada'}</span>
              </div>
              <div className="next-days"><b className="mono">{dias}</b> dias</div>
              <div className="muted" style={{ fontSize: 13 }}>{new Date(e.data + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' })}</div>
              <div className="row" style={{ gap: 6, marginTop: 12 }}>
                <button className={`btn ${alvo ? '' : 'btn-primary'}`} style={{ flex: 1, padding: '9px 10px', fontSize: 13.5 }} disabled={alvo}
                  onClick={() => { dispatch({ type: 'meta', meta: { edicao: e.id, data: e.data } }); avisar(`Prova-alvo: ${e.id}`) }}>
                  <Target /> {alvo ? 'Sua meta' : 'Definir meta'}
                </button>
                <button className="icon-btn" aria-label={`Compartilhar contagem da edição ${e.id}`} title="Compartilhar" onClick={() => compartilhar(e, dias)}><Share2 /></button>
              </div>
            </div>
          )
        })}
      </div>
      <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
        Datas estimadas seguem o padrão de 2026 (três edições por ano) e são atualizadas quando o CFC publica cada edital.
      </p>
    </section>
  )
}

export function ExamDetail({ id }) {
  const p = PROVAS.find((x) => x.id === id)
  const [filtro, setFiltro] = useState('todas')
  const { state } = useStore()
  if (!p) return <div className="page"><div className="glass empty">Edição não encontrada.</div></div>
  const c = contagemPorDisciplina(p)
  const lista = p.q.filter(([, d]) => filtro === 'todas' || d === filtro)
  const presentes = DISCIPLINAS.filter((d) => c[d.id])

  return (
    <div className="page">
      <a href="#/provas" className="btn btn-ghost" style={{ marginBottom: 14 }}><ArrowLeft /> Raio-x</a>
      <section className="hero glass">
        <HeroSeal />
        <div className="row between wrap" style={{ gap: 16 }}>
          <div>
            <span className="eyebrow">{p.titulo} · aplicada em {p.data}</span>
            <h1 style={{ marginTop: 6 }}>Exame {p.id}</h1>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <a className="btn" href={p.prova} target="_blank" rel="noreferrer"><FileText /> Caderno oficial ({p.tipo}) <ExternalLink /></a>
            <a className="btn btn-ghost" href={p.pagina} target="_blank" rel="noreferrer">Página na FGV <ExternalLink /></a>
          </div>
        </div>
        <div className="stack-bar" style={{ height: 16, marginTop: 22 }}>
          {presentes.map((d) => <span key={d.id} style={{ flex: c[d.id], background: d.cor }} title={`${d.curto}: ${c[d.id]}`} />)}
        </div>
        <div className="row wrap" style={{ gap: 6 }}>
          {presentes.map((d) => (
            <span key={d.id} className="chip"><span className="dot" style={{ background: d.cor }} />{d.curto} <b className="mono">{c[d.id]}</b></span>
          ))}
        </div>
      </section>

      <div className="row wrap" style={{ margin: '20px 0 12px', gap: 10 }}>
        <div className="seg">
          <button className={filtro === 'todas' ? 'on' : ''} onClick={() => setFiltro('todas')}>Todas (50)</button>
          {presentes.map((d) => (
            <button key={d.id} className={filtro === d.id ? 'on' : ''} onClick={() => setFiltro(d.id)}>{d.curto}</button>
          ))}
        </div>
      </div>

      <section className="glass card">
        <div className="q-list">
          {lista.map(([n, dId, assunto, lid]) => {
            const d = disc(dId)
            const l = LICAO[lid]
            const ok = state.licoes[lid]
            return (
              <a key={n} href={`#/licao/${lid}`} className="q-row">
                <span className="n" style={{ background: `color-mix(in srgb, ${d.cor} 18%, transparent)`, color: d.cor }}>{n}</span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ fontWeight: 600 }}>{assunto}</span>
                  <span className="muted" style={{ display: 'block', fontSize: 12.5 }}>{d.curto} · estudar em “{l.titulo}”</span>
                </span>
                {ok ? <CircleCheck style={{ width: 18, color: 'var(--ok)' }} /> : <ArrowRight style={{ width: 16, color: 'var(--muted)' }} />}
              </a>
            )
          })}
        </div>
      </section>
      <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>
        A classificação por assunto é nossa, feita a partir do caderno oficial. As descrições resumem o tema cobrado; para ler os enunciados originais, abra o caderno da FGV.
      </p>
    </div>
  )
}
