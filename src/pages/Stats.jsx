import { Target, ArrowRight, Gauge } from '../components/icons.jsx'
import { useStore, hoje } from '../lib/store.jsx'
import { QUESTAO, QUESTOES, LICOES, UNIDADES } from '../data/index.js'
import { mediaPorDisciplina } from '../data/exams.js'
import { Bar, Ring, HeroSeal } from '../components/ui.jsx'
import { pct } from '../lib/text.jsx'

export default function Stats() {
  const { state } = useStore()
  const media = mediaPorDisciplina()
  const porDisc = {}
  Object.entries(state.respostas).forEach(([id, r]) => {
    const q = QUESTAO[id]
    if (!q) return
    const d = (porDisc[q.disciplina] = porDisc[q.disciplina] || { c: 0, t: 0 })
    d.c += r.certas
    d.t += r.certas + r.erradas
  })
  const linhas = media.map((d) => {
    const s = porDisc[d.id]
    const acerto = s && s.t ? s.c / s.t : null
    const licoes = LICOES.filter((l) => l.disciplina === d.id)
    const feitas = licoes.filter((l) => state.licoes[l.id]).length
    const prioridade = d.media * (acerto === null ? 0.9 : 1 - acerto) * (1 - (feitas / licoes.length) * 0.4)
    return { ...d, acerto, feitas, nLicoes: licoes.length, respondidas: s?.t || 0, prioridade }
  })
  const foco = [...linhas].sort((a, b) => b.prioridade - a.prioridade).slice(0, 4)
  const totalT = linhas.reduce((s, l) => s + l.respondidas, 0)
  const totalC = Object.values(porDisc).reduce((s, d) => s + d.c, 0)
  const sims = state.simulados
  const projecao = linhas.reduce((s, l) => s + l.media * (l.acerto ?? 0), 0)

  return (
    <div className="page">
      <section className="hero glass">
        <HeroSeal />
        <div className="row between wrap gap-l">
          <div style={{ flex: '1 1 380px' }}>
            <span className="eyebrow">Desempenho</span>
            <h1 style={{ marginTop: 6 }}>Onde você está e para onde ir</h1>
            <p className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
              A projeção multiplica o seu acerto em cada disciplina pelo peso dela na prova. Responda mais questões para a estimativa ficar confiável.
            </p>
          </div>
          <Ring value={projecao / 50} size={150} stroke={12} color={projecao >= 25 ? 'var(--ok)' : 'var(--warn)'}>
            <div className="mono" style={{ fontSize: 30, fontWeight: 750 }}>{totalT ? projecao.toFixed(0) : '—'}</div>
            <div className="muted" style={{ fontSize: 12 }}>acertos projetados</div>
          </Ring>
        </div>
        <div className="grid g4" style={{ marginTop: 22 }}>
          <div className="kpi"><b className="mono">{Object.keys(state.licoes).length}/{LICOES.length}</b><span>lições</span></div>
          <div className="kpi"><b className="mono">{totalT}</b><span>respostas dadas</span></div>
          <div className="kpi"><b className="mono">{totalT ? pct(totalC / totalT) : '—'}</b><span>acerto geral</span></div>
          <div className="kpi"><b className="mono">{sims.length}</b><span>simulados feitos</span></div>
        </div>
      </section>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="row" style={{ gap: 10, marginBottom: 14 }}>
          <Target style={{ color: 'var(--accent)' }} />
          <h2 style={{ fontSize: 19 }}>Foco recomendado agora</h2>
        </div>
        <div className="grid g4">
          {foco.map((d) => {
            const u = UNIDADES.find((x) => x.disciplina === d.id && x.licoes.some((l) => !state.licoes[l.id])) || UNIDADES.find((x) => x.disciplina === d.id)
            return (
              <a key={d.id} href={`#/trilha`} onClick={() => setTimeout(() => document.getElementById(`u-${u.id}`)?.scrollIntoView({ behavior: 'smooth' }), 80)} className="glass card hover-lift" style={{ borderColor: `color-mix(in srgb, ${d.cor} 35%, var(--line))` }}>
                <span className="dot" style={{ background: d.cor, width: 12, height: 12 }} />
                <div style={{ fontWeight: 650, marginTop: 10 }}>{d.curto}</div>
                <div className="muted" style={{ fontSize: 13 }}>{d.media.toFixed(1)} questões por prova</div>
                <div className="muted" style={{ fontSize: 13 }}>{d.acerto === null ? 'Sem respostas ainda' : `Acerto ${pct(d.acerto)}`}</div>
                <div className="row" style={{ gap: 4, marginTop: 10, fontSize: 13, fontWeight: 600 }}>Estudar <ArrowRight style={{ width: 14 }} /></div>
              </a>
            )
          })}
        </div>
      </section>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Por disciplina</div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr><th>Disciplina</th><th>Peso na prova</th><th>Lições</th><th style={{ minWidth: 160 }}>Acerto</th></tr>
            </thead>
            <tbody>
              {linhas.map((d) => (
                <tr key={d.id}>
                  <td><span className="row" style={{ gap: 8 }}><span className="dot" style={{ background: d.cor }} /><span style={{ color: 'var(--text)', fontWeight: 600 }}>{d.curto}</span></span></td>
                  <td className="mono">{d.media.toFixed(1)}</td>
                  <td className="mono">{d.feitas}/{d.nLicoes}</td>
                  <td>
                    {d.acerto === null ? <span className="muted">—</span> : (
                      <div className="row" style={{ gap: 10 }}>
                        <div style={{ flex: 1 }}><Bar value={d.acerto} color={d.acerto >= 0.5 ? 'var(--ok)' : 'var(--bad)'} /></div>
                        <span className="mono" style={{ width: 42, textAlign: 'right' }}>{pct(d.acerto)}</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <section className="glass card-lg">
          <div className="eyebrow" style={{ marginBottom: 14 }}>Evolução nos simulados</div>
          {sims.length ? <Linha valores={sims.map((s) => s.acertos / s.total)} /> : (
            <div className="empty" style={{ padding: 24 }}><Gauge /><p>Faça seu primeiro simulado para ver a curva.</p><a className="btn" href="#/simulado" style={{ marginTop: 10 }}>Fazer simulado</a></div>
          )}
        </section>
        <section className="glass card-lg">
          <div className="eyebrow" style={{ marginBottom: 14 }}>Constância · últimas 18 semanas</div>
          <Calendario dias={new Set(state.dias)} />
          <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>Sequência atual: <strong className="mono">{state.streak.atual}</strong> dias · recorde <strong className="mono">{state.streak.melhor}</strong>.</p>
          <p className="muted" style={{ fontSize: 13 }}>Banco: {QUESTOES.length} questões estilo FGV.</p>
        </section>
      </div>
    </div>
  )
}

function Linha({ valores }) {
  const W = 520, H = 180, P = 24
  const v = valores.slice(-20)
  const x = (i) => P + (v.length === 1 ? (W - 2 * P) / 2 : (i * (W - 2 * P)) / (v.length - 1))
  const y = (t) => H - P - t * (H - 2 * P)
  const d = v.map((t, i) => `${i ? 'L' : 'M'}${x(i)},${y(t)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Percentual de acerto por simulado">
      <defs>
        <linearGradient id="lnfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={P} x2={W - P} y1={y(0.5)} y2={y(0.5)} stroke="var(--warn)" strokeDasharray="5 5" strokeWidth="1.5" />
      <text x={W - P} y={y(0.5) - 6} textAnchor="end" fontSize="11" fill="var(--warn)">50% aprova</text>
      {v.length > 1 && <path d={`${d} L${x(v.length - 1)},${H - P} L${x(0)},${H - P} Z`} fill="url(#lnfill)" />}
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {v.map((t, i) => (
        <circle key={i} cx={x(i)} cy={y(t)} r="4.5" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2.5">
          <title>{Math.round(t * 100)}%</title>
        </circle>
      ))}
    </svg>
  )
}

function Calendario({ dias }) {
  const semanas = 18
  const fim = new Date()
  const inicio = new Date(fim)
  inicio.setDate(fim.getDate() - (semanas * 7 - 1) - fim.getDay())
  const cells = []
  for (let k = 0; k < semanas * 7; k++) {
    const d = new Date(inicio)
    d.setDate(inicio.getDate() + k)
    const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    cells.push(<span key={k} className={dias.has(s) ? 'on' : ''} title={d.toLocaleDateString('pt-BR')} style={s === hoje() ? { outline: '1.5px solid var(--text)' } : null} />)
  }
  return <div className="cal" style={{ overflowX: 'auto' }}>{cells}</div>
}
