import { useEffect, useMemo, useState } from 'react'
import { Timer, Zap, Gauge, Trophy, Flag, ArrowLeft, ArrowRight, CircleCheck, CircleX, RotateCcw, Play, ChevronDown, BookOpen } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { QUESTOES, QUESTAO, DISCIPLINAS, disc } from '../data/index.js'
import { useSessao, Ring, Bar, Confetti, HeroSeal } from '../components/ui.jsx'
import { LETRAS, embaralhar, pct } from '../lib/text.jsx'

const SIM_KEY = 'rotacrc:sim'
try {
  const velho = localStorage.getItem('suficiente:sim')
  if (velho && !localStorage.getItem(SIM_KEY)) localStorage.setItem(SIM_KEY, velho)
  localStorage.removeItem('suficiente:sim')
} catch { /* sem armazenamento */ }
const ORDEM = ['portugues', 'matfin', 'direito', 'etica', 'teoria', 'nbc', 'geral', 'custos', 'gerencial', 'publica', 'controladoria', 'auditoria', 'pericia']
const DIST50 = { portugues: 2, matfin: 2, direito: 3, etica: 2, teoria: 4, nbc: 4, geral: 17, custos: 4, gerencial: 3, publica: 3, controladoria: 2, auditoria: 2, pericia: 2 }

const MODOS = [
  { id: 'rapido', n: 10, titulo: 'Rápido', desc: '10 questões na proporção da prova', icon: Zap },
  { id: 'medio', n: 25, titulo: 'Meia prova', desc: '25 questões · cerca de 1h', icon: Gauge },
  { id: 'completo', n: 50, titulo: 'Prova completa', desc: '50 questões · cronômetro de 4h', icon: Trophy },
  { id: 'disciplina', n: 0, titulo: 'Por disciplina', desc: 'Todas as questões de uma matéria', icon: BookOpen },
  { id: 'erros', n: 0, titulo: 'Caderno de erros', desc: 'Só o que você errou por último', icon: RotateCcw },
]

function distribuir(n) {
  const bruto = ORDEM.map((d) => ({ d, v: (DIST50[d] * n) / 50 }))
  const base = bruto.map((b) => ({ ...b, k: Math.floor(b.v), r: b.v - Math.floor(b.v) }))
  let falta = n - base.reduce((s, b) => s + b.k, 0)
  base.sort((a, b) => b.r - a.r).forEach((b) => { if (falta > 0) { b.k++; falta-- } })
  return Object.fromEntries(base.map((b) => [b.d, b.k]))
}

function montar(modo, disciplina, respostas) {
  if (modo === 'disciplina') return embaralhar(QUESTOES.filter((q) => q.disciplina === disciplina)).map((q) => q.id)
  if (modo === 'erros') return embaralhar(QUESTOES.filter((q) => respostas[q.id] && respostas[q.id].ultima === false)).map((q) => q.id)
  const n = MODOS.find((m) => m.id === modo).n
  const alvo = distribuir(n)
  const usadas = new Set()
  const escolhidas = []
  ORDEM.forEach((d) => {
    const pool = embaralhar(QUESTOES.filter((q) => q.disciplina === d))
    pool.slice(0, alvo[d]).forEach((q) => { escolhidas.push(q.id); usadas.add(q.id) })
  })
  // completa com Contabilidade Geral (e depois qualquer uma) se faltar banco
  const resto = embaralhar(QUESTOES.filter((q) => !usadas.has(q.id))).sort((a, b) => (a.disciplina === 'geral' ? -1 : 0) - (b.disciplina === 'geral' ? -1 : 0))
  while (escolhidas.length < n && resto.length) escolhidas.push(resto.shift().id)
  return escolhidas.sort((a, b) => ORDEM.indexOf(QUESTAO[a].disciplina) - ORDEM.indexOf(QUESTAO[b].disciplina))
}

function lerSalvo() {
  try { return JSON.parse(localStorage.getItem(SIM_KEY) || 'null') } catch { return null }
}

const fmt = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60
  return `${h ? h + ':' : ''}${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}

export default function Simulado() {
  const { state, dispatch } = useStore()
  const [sim, setSim] = useState(lerSalvo)
  const [modo, setModo] = useState('rapido')
  const [disciplina, setDisciplina] = useState('geral')
  const [resultado, setResultado] = useState(null)
  const nErros = useMemo(() => QUESTOES.filter((q) => state.respostas[q.id]?.ultima === false).length, [state.respostas])

  useEffect(() => {
    try {
      if (sim && !sim.fim) localStorage.setItem(SIM_KEY, JSON.stringify(sim))
      else localStorage.removeItem(SIM_KEY)
    } catch { /* ignore */ }
  }, [sim])

  function iniciar() {
    const ids = montar(modo, disciplina, state.respostas)
    if (!ids.length) return
    setResultado(null)
    setSim({ modo, disciplina, ids, resp: {}, flags: {}, i: 0, inicio: Date.now(), gasto: 0, limite: modo === 'completo' ? 4 * 3600 : null })
    window.scrollTo({ top: 0 })
  }

  function finalizar(s) {
    const porDisc = {}
    let acertos = 0
    s.ids.forEach((id) => {
      const q = QUESTAO[id]
      const r = s.resp[id]
      const ok = r === q.correta
      porDisc[q.disciplina] = porDisc[q.disciplina] || { a: 0, t: 0 }
      porDisc[q.disciplina].t++
      if (ok) { porDisc[q.disciplina].a++; acertos++ }
      if (r !== undefined) dispatch({ type: 'resposta', id, certo: ok })
    })
    const dados = { data: Date.now(), modo: s.modo, acertos, total: s.ids.length, porDisc, tempo: (s.gasto || 0) + Math.round((Date.now() - s.inicio) / 1000) }
    dispatch({ type: 'simulado', dados })
    setResultado({ ...dados, s })
    setSim(null)
    window.scrollTo({ top: 0 })
  }

  if (resultado) return <Resultado r={resultado} novo={() => setResultado(null)} />
  if (sim) return <Prova sim={sim} setSim={setSim} finalizar={finalizar} sair={() => setSim(null)} />

  return (
    <div className="page narrow">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Simulado estilo FGV</span>
        <h1 style={{ marginTop: 6 }}>Treine como no dia da prova</h1>
        <p className="muted" style={{ marginTop: 8 }}>
          As questões são sorteadas do banco na mesma proporção por disciplina das últimas provas, e o gabarito só aparece no fim.
        </p>
      </section>

      <div className="grid g2" style={{ marginTop: 18 }}>
        {MODOS.map((m) => {
          const desab = m.id === 'erros' && nErros === 0
          return (
            <button key={m.id} className={`glass card mode-card hover-lift ${modo === m.id ? 'on' : ''}`} onClick={() => !desab && setModo(m.id)} disabled={desab} style={desab ? { opacity: 0.5 } : null}>
              <div className="row" style={{ gap: 14 }}>
                <div className="unit-icon" style={{ width: 44, height: 44, background: modo === m.id ? 'var(--accent)' : 'var(--glass-soft)', color: modo === m.id ? 'var(--accent-ink)' : 'var(--text-2)' }}>
                  <m.icon style={{ color: modo === m.id ? 'var(--accent-ink)' : 'var(--text-2)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 650, fontSize: 16 }}>{m.titulo}</div>
                  <div className="muted" style={{ fontSize: 13.5 }}>{m.id === 'erros' ? `${nErros} questões para refazer` : m.desc}</div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {modo === 'disciplina' && (
        <div className="glass card" style={{ marginTop: 16 }}>
          <label className="eyebrow" htmlFor="disc">Escolha a disciplina</label>
          <div className="row wrap" style={{ marginTop: 10, gap: 10 }}>
            <select id="disc" value={disciplina} onChange={(e) => setDisciplina(e.target.value)} style={{ flex: '1 1 260px' }}>
              {DISCIPLINAS.map((d) => (
                <option key={d.id} value={d.id}>{d.nome} ({QUESTOES.filter((q) => q.disciplina === d.id).length})</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}>
        <button className="btn btn-primary btn-lg" onClick={iniciar}><Play fill="currentColor" /> Começar simulado</button>
      </div>

      {state.simulados.length > 0 && (
        <section className="glass card-lg" style={{ marginTop: 22 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Histórico recente</div>
          <div className="q-list">
            {state.simulados.slice(-6).reverse().map((s, k) => {
              const t = s.acertos / s.total
              return (
                <div key={k} className="q-row">
                  <span className="n mono" style={{ background: t >= 0.5 ? 'var(--ok-bg)' : 'var(--bad-bg)', color: t >= 0.5 ? 'var(--ok)' : 'var(--bad)' }}>{Math.round(t * 100)}</span>
                  <span>
                    <span style={{ fontWeight: 600 }}>{MODOS.find((m) => m.id === s.modo)?.titulo || 'Simulado'} · {s.acertos}/{s.total}</span>
                    <span className="muted" style={{ display: 'block', fontSize: 12.5 }}>{new Date(s.data).toLocaleDateString('pt-BR')} · {fmt(s.tempo)}</span>
                  </span>
                  {t >= 0.5 ? <span className="chip ok">Aprovado</span> : <span className="chip bad">Abaixo de 50%</span>}
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

function Prova({ sim, setSim, finalizar, sair }) {
  useSessao()
  const [agora, setAgora] = useState(Date.now())
  useEffect(() => {
    // retoma a contagem a partir de agora (o tempo fora do simulado não conta)
    setSim((s) => ({ ...s, inicio: Date.now() }))
    const t = setInterval(() => setAgora(Date.now()), 1000)
    return () => {
      clearInterval(t)
      try {
        const salvo = JSON.parse(localStorage.getItem(SIM_KEY) || 'null')
        if (salvo) {
          salvo.gasto = (salvo.gasto || 0) + Math.floor((Date.now() - salvo.inicio) / 1000)
          salvo.inicio = Date.now()
          localStorage.setItem(SIM_KEY, JSON.stringify(salvo))
        }
      } catch { /* ignore */ }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const decorrido = (sim.gasto || 0) + Math.max(0, Math.floor((agora - sim.inicio) / 1000))
  const restante = sim.limite ? Math.max(0, sim.limite - decorrido) : null
  useEffect(() => {
    if (restante === 0) finalizar(sim)
  }, [restante]) // eslint-disable-line react-hooks/exhaustive-deps

  const q = QUESTAO[sim.ids[sim.i]]
  const d = disc(q.disciplina)
  const respondidas = Object.keys(sim.resp).length
  const set = (patch) => setSim((s) => ({ ...s, ...patch }))

  function tentarFinalizar() {
    const faltam = sim.ids.length - respondidas
    if (faltam > 0 && !window.confirm(`Ainda faltam ${faltam} questões sem resposta. Finalizar mesmo assim?`)) return
    finalizar(sim)
  }

  return (
    <div className="page">
      <div className="row between wrap" style={{ marginBottom: 14, gap: 10 }}>
        <div className="row" style={{ gap: 4 }}>
          <a className="btn btn-ghost" href="#/" title="O simulado fica salvo e continua de onde parou quando você voltar"><ArrowLeft /> Pausar e sair</a>
          <button className="btn btn-ghost" style={{ color: 'var(--muted)' }} onClick={() => { if (window.confirm('Descartar este simulado? As respostas dele serão perdidas.')) sair() }}>Descartar</button>
        </div>
        <div className="row" style={{ gap: 10 }}>
          <span className="stat-pill"><Timer style={{ color: restante !== null && restante < 900 ? 'var(--bad)' : 'var(--accent)' }} /><span className="timer" style={{ fontSize: 15 }}>{restante !== null ? fmt(restante) : fmt(decorrido)}</span></span>
          <span className="stat-pill mono">{respondidas}/{sim.ids.length}</span>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'minmax(0,1fr) 300px', alignItems: 'start' }} data-sim-layout>
        <div className="q-card glass" key={q.id}>
          <div className="q-meta">
            <span className="chip mono">Questão {sim.i + 1}</span>
            <span className="chip"><span className="dot" style={{ background: d.cor }} />{d.curto}</span>
          </div>
          <div className="q-text">{q.enunciado}</div>
          <div className="options">
            {q.alternativas.map((a, k) => (
              <button key={k} className={`opt ${sim.resp[q.id] === k ? 'sel' : ''}`} onClick={() => set({ resp: { ...sim.resp, [q.id]: k } })}>
                <span className="lt">{LETRAS[k]}</span>
                <span>{a}</span>
              </button>
            ))}
          </div>
          <div className="q-actions sim-actions">
            <button className={`btn ${sim.flags[q.id] ? '' : 'btn-ghost'}`} onClick={() => set({ flags: { ...sim.flags, [q.id]: !sim.flags[q.id] } })} style={sim.flags[q.id] ? { color: 'var(--warn)' } : null} aria-label="Marcar para revisar">
              <Flag weight={sim.flags[q.id] ? 'fill' : 'regular'} /> <span className="hide-mobile">{sim.flags[q.id] ? 'Marcada para revisar' : 'Marcar para revisar'}</span>
            </button>
            <div className="row sim-nav" style={{ gap: 8 }}>
              <button className="btn" disabled={sim.i === 0} onClick={() => set({ i: sim.i - 1 })}><ArrowLeft /></button>
              {sim.i < sim.ids.length - 1 ? (
                <button className="btn btn-primary" onClick={() => { set({ i: sim.i + 1 }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Próxima <ArrowRight /></button>
              ) : (
                <button className="btn btn-primary" onClick={tentarFinalizar}>Finalizar <CircleCheck /></button>
              )}
            </div>
          </div>
        </div>

        <aside className="glass card" style={{ position: 'sticky', top: 20 }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Cartão de respostas</div>
          <div className="sim-grid">
            {sim.ids.map((id, k) => (
              <button
                key={id}
                className={`${sim.resp[id] !== undefined ? 'ans' : ''} ${k === sim.i ? 'cur' : ''} ${sim.flags[id] ? 'flag' : ''}`}
                onClick={() => set({ i: k })}
                aria-label={`Ir para a questão ${k + 1}`}
              >
                {k + 1}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={tentarFinalizar}>Finalizar simulado</button>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>Dica de prova: resolva primeiro as que você domina e marque as difíceis para voltar.</p>
        </aside>
      </div>
    </div>
  )
}

function Resultado({ r, novo }) {
  const t = r.acertos / r.total
  const [aberta, setAberta] = useState(null)
  const aprovado = t >= 0.5
  const discs = Object.entries(r.porDisc).sort((a, b) => ORDEM.indexOf(a[0]) - ORDEM.indexOf(b[0]))
  return (
    <div className="page narrow">
      <div className="result glass">
        {aprovado && <Confetti />}
        <div className="eyebrow">Resultado do simulado</div>
        <div style={{ margin: '18px auto 8px', width: 'fit-content' }}>
          <Ring value={t} size={170} stroke={14} color={aprovado ? 'var(--ok)' : 'var(--bad)'}>
            <div className="mono" style={{ fontSize: 34, fontWeight: 750 }}>{r.acertos}<span className="muted" style={{ fontSize: 18 }}>/{r.total}</span></div>
            <div className="muted" style={{ fontSize: 12 }}>{pct(t)} de acerto</div>
          </Ring>
        </div>
        <h2 style={{ fontSize: 26 }}>{aprovado ? 'Nesse ritmo, você passa!' : 'Ainda abaixo dos 50% — e é para isso que serve treinar.'}</h2>
        <p className="muted" style={{ marginTop: 6 }}>Tempo: <span className="mono">{fmt(r.tempo)}</span> · Na prova real, aprova quem acerta 25 de 50.</p>
        <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 22 }}>
          <button className="btn btn-primary btn-lg" onClick={novo}><RotateCcw /> Novo simulado</button>
          <a href="#/desempenho" className="btn btn-lg">Ver desempenho</a>
        </div>
      </div>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Por disciplina</div>
        <div className="stack">
          {discs.map(([id, v]) => {
            const d = disc(id)
            return (
              <div key={id} className="hbar">
                <span>{d.curto}</span>
                <Bar value={v.a / v.t} color={v.a / v.t >= 0.5 ? 'var(--ok)' : 'var(--bad)'} />
                <span className="mono" style={{ textAlign: 'right' }}>{v.a}/{v.t}</span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 12 }}>Correção comentada</div>
        <div className="q-list">
          {r.s.ids.map((id, k) => {
            const q = QUESTAO[id]
            const resp = r.s.resp[id]
            const ok = resp === q.correta
            const open = aberta === id
            return (
              <div key={id}>
                <button className="q-row" style={{ width: '100%', border: 0, background: 'transparent', cursor: 'pointer', textAlign: 'left' }} onClick={() => setAberta(open ? null : id)}>
                  <span className="n" style={{ background: ok ? 'var(--ok-bg)' : 'var(--bad-bg)', color: ok ? 'var(--ok)' : 'var(--bad)' }}>{k + 1}</span>
                  <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {q.enunciado.split('\n')[0]}
                  </span>
                  <span className="row" style={{ gap: 6 }}>
                    {ok ? <CircleCheck style={{ width: 18, color: 'var(--ok)' }} /> : <CircleX style={{ width: 18, color: 'var(--bad)' }} />}
                    <ChevronDown style={{ width: 16, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
                  </span>
                </button>
                {open && (
                  <div style={{ padding: '4px 14px 18px' }}>
                    <div className="q-text" style={{ fontSize: 15 }}>{q.enunciado}</div>
                    <div className="options">
                      {q.alternativas.map((a, i) => (
                        <div key={i} className={`opt ${i === q.correta ? 'right' : i === resp ? 'wrong' : ''}`} style={{ cursor: 'default' }}>
                          <span className="lt">{LETRAS[i]}</span><span>{a}</span>
                        </div>
                      ))}
                    </div>
                    <div className={`feedback ${ok ? 'ok' : 'bad'}`}>
                      <p>{resp === undefined ? 'Sem resposta. ' : ''}{q.comentario}</p>
                      <a href={`#/licao/${q.licao}`} className="btn btn-ghost" style={{ marginTop: 8, paddingLeft: 0 }}>Estudar essa lição <ArrowRight /></a>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
