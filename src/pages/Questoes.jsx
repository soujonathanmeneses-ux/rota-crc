import { useMemo, useState } from 'react'
import { ListChecks, Shuffle, CircleDashed, RotateCcw, ChevronDown, Play, ArrowRight, CircleCheck, X, Search, Target } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { QUESTOES, LICOES, DISCIPLINAS, disc } from '../data/index.js'
import { mediaPorDisciplina } from '../data/exams.js'
import Question from '../components/Question.jsx'
import { embaralhar, pct } from '../lib/text.jsx'
import { Ring, HeroSeal } from '../components/ui.jsx'

const TAM = 10

function norm(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export default function Questoes() {
  const { state, dispatch } = useStore()
  const [filtro, setFiltro] = useState('todas')
  const [aberta, setAberta] = useState(null)
  const [busca, setBusca] = useState('')
  const treino = state.treino

  const resp = state.respostas
  const feitas = QUESTOES.filter((q) => resp[q.id])
  const certas = feitas.filter((q) => resp[q.id].ultima).length
  const erradas = QUESTOES.filter((q) => resp[q.id]?.ultima === false)
  const novas = QUESTOES.filter((q) => !resp[q.id])

  const passa = (q) => (filtro === 'novas' ? !resp[q.id] : filtro === 'erradas' ? resp[q.id]?.ultima === false : true)

  // ordem das disciplinas pelo peso na prova
  const ordem = mediaPorDisciplina().map((d) => d.id)
  const arvore = useMemo(
    () =>
      DISCIPLINAS.slice()
        .sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id))
        .map((d) => {
          const licoes = LICOES.filter((l) => l.disciplina === d.id)
            .map((l) => ({ l, qs: QUESTOES.filter((q) => q.licao === l.id) }))
            .filter((x) => x.qs.length)
          return { d, licoes, qs: licoes.flatMap((x) => x.qs) }
        })
        .filter((x) => x.qs.length),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  )

  const achados = useMemo(() => {
    const t = norm(busca.trim())
    if (t.length < 3) return null
    return QUESTOES.filter((q) => norm(q.enunciado + ' ' + q.alternativas.join(' ')).includes(t)).slice(0, 30)
  }, [busca])

  function iniciar(titulo, lista, n = TAM) {
    const base = lista.filter(passa)
    const ids = embaralhar(base.length ? base : lista).slice(0, n).map((q) => q.id)
    if (!ids.length) return
    dispatch({ type: 'treino', treino: { titulo, ids, i: 0, acertos: 0, inicio: Date.now(), emCurso: true } })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (treino && treino.i < treino.ids.length && treino.emCurso) {
    return <Sessao treino={treino} />
  }
  if (treino && treino.i >= treino.ids.length) {
    return <Fim treino={treino} />
  }

  return (
    <div className="page">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Banco de questões</span>
        <h1 style={{ marginTop: 8 }}>Treine por assunto, no seu ritmo</h1>
        <p className="muted" style={{ marginTop: 10, maxWidth: 640 }}>
          {QUESTOES.length} questões no estilo FGV, organizadas por disciplina e lição, com comentário logo depois de responder. Sessões de {TAM} questões que ficam salvas se você sair no meio.
        </p>
        <div className="grid g4" style={{ marginTop: 24 }}>
          <div className="kpi"><b className="mono">{feitas.length}<span className="muted" style={{ fontSize: 15 }}>/{QUESTOES.length}</span></b><span>já respondidas</span></div>
          <div className="kpi"><b className="mono">{feitas.length ? pct(certas / feitas.length) : '—'}</b><span>de acerto (última tentativa)</span></div>
          <div className="kpi"><b className="mono">{erradas.length}</b><span>no caderno de erros</span></div>
          <div className="kpi"><b className="mono">{novas.length}</b><span>ainda inéditas para você</span></div>
        </div>
      </section>

      {treino && treino.i < treino.ids.length && (
        <div className="resume glass">
          <span className="resume-ic"><Play /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700 }}>Continuar de onde parou</div>
            <div className="muted" style={{ fontSize: 13.5 }}>{treino.titulo} · {treino.i} de {treino.ids.length} respondidas</div>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: 'treino', treino: null })}>Descartar</button>
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'treino', treino: { ...treino, emCurso: true } })}>Continuar <ArrowRight /></button>
          </div>
        </div>
      )}

      <div className="grid g3" style={{ marginTop: 18 }}>
        <button className="glass card action-card hover-lift" onClick={() => iniciar('Treino aleatório', QUESTOES)}>
          <span className="ac-ic"><Shuffle /></span>
          <b>Treino aleatório</b>
          <span className="muted">{TAM} questões de todas as disciplinas, misturadas como na prova.</span>
        </button>
        <button className="glass card action-card hover-lift" onClick={() => iniciar('Questões inéditas', novas.length ? novas : QUESTOES)} disabled={!novas.length}>
          <span className="ac-ic"><CircleDashed /></span>
          <b>Só as que nunca fiz</b>
          <span className="muted">{novas.length ? `${novas.length} questões que você ainda não respondeu.` : 'Você já respondeu todas. Uau!'}</span>
        </button>
        <button className="glass card action-card hover-lift" onClick={() => iniciar('Refazendo erros', erradas, 20)} disabled={!erradas.length}>
          <span className="ac-ic bad"><RotateCcw /></span>
          <b>Refazer o que errei</b>
          <span className="muted">{erradas.length ? `${erradas.length} questões erradas na última tentativa.` : 'Nenhum erro pendente agora.'}</span>
        </button>
      </div>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="row between wrap" style={{ gap: 12, marginBottom: 16 }}>
          <div>
            <div className="eyebrow">Treine por assunto</div>
            <h2 style={{ fontSize: 20, marginTop: 4 }}>Disciplina → lição</h2>
          </div>
          <div className="seg">
            <button className={filtro === 'todas' ? 'on' : ''} onClick={() => setFiltro('todas')}>Todas</button>
            <button className={filtro === 'novas' ? 'on' : ''} onClick={() => setFiltro('novas')}>Inéditas</button>
            <button className={filtro === 'erradas' ? 'on' : ''} onClick={() => setFiltro('erradas')}>Erradas</button>
          </div>
        </div>

        <label className="search">
          <Search />
          <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por tema ou palavra (ex.: depreciação, ICMS, auditor)" />
          {busca && <button aria-label="Limpar busca" onClick={() => setBusca('')}><X /></button>}
        </label>

        {achados ? (
          <div style={{ marginTop: 14 }}>
            <div className="row between wrap" style={{ gap: 10, marginBottom: 10 }}>
              <span className="muted" style={{ fontSize: 13.5 }}>{achados.length ? `${achados.length} questão(ões) encontradas` : 'Nada encontrado. Tente outra palavra.'}</span>
              {achados.length > 0 && <button className="btn btn-primary" onClick={() => iniciar(`Busca: “${busca.trim()}”`, achados, 30)}>Treinar estas <ArrowRight /></button>}
            </div>
            <div className="q-list">
              {achados.map((q) => {
                const d = disc(q.disciplina)
                return (
                  <div key={q.id} className="q-row" style={{ cursor: 'default' }}>
                    <span className="n" style={{ background: `color-mix(in srgb, ${d.cor} 16%, transparent)`, color: d.cor }}><ListChecks style={{ width: 16 }} /></span>
                    <span style={{ minWidth: 0 }}>
                      <span style={{ fontWeight: 600, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.enunciado.split('\n')[0]}</span>
                      <span className="muted" style={{ fontSize: 12.5 }}>{d.curto} · {LICOES.find((l) => l.id === q.licao)?.titulo}</span>
                    </span>
                    {resp[q.id] ? (resp[q.id].ultima ? <CircleCheck style={{ width: 18, color: 'var(--ok)' }} /> : <X style={{ width: 18, color: 'var(--bad)' }} />) : <span />}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="tree" style={{ marginTop: 14 }}>
            {arvore.map(({ d, licoes, qs }) => {
              const resp_d = qs.filter((q) => resp[q.id])
              const ok_d = resp_d.filter((q) => resp[q.id].ultima).length
              const disp = qs.filter(passa).length
              const open = aberta === d.id
              return (
                <div key={d.id} className={`tree-item ${open ? 'open' : ''}`}>
                  <button className="tree-head" onClick={() => setAberta(open ? null : d.id)} aria-expanded={open}>
                    <span className="tree-dot" style={{ background: d.cor }} />
                    <span style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                      <b>{d.nome}</b>
                      <span className="muted" style={{ display: 'block', fontSize: 12.5 }}>
                        {licoes.length} lições · {qs.length} questões{filtro !== 'todas' ? ` · ${disp} ${filtro === 'novas' ? 'inéditas' : 'erradas'}` : ''}
                      </span>
                    </span>
                    <span className="tree-acc mono hide-mobile">{resp_d.length ? pct(ok_d / resp_d.length) : '—'}</span>
                    <ChevronDown className="tree-chev" />
                  </button>
                  {open && (
                    <div className="tree-body">
                      <button className="btn btn-primary" style={{ marginBottom: 10 }} disabled={!disp} onClick={() => iniciar(d.nome, qs)}>
                        <Target /> Treinar {d.curto} ({Math.min(TAM, disp || qs.length)})
                      </button>
                      {licoes.map(({ l, qs: lq }) => {
                        const r = lq.filter((q) => resp[q.id])
                        const ok = r.filter((q) => resp[q.id].ultima).length
                        const n = lq.filter(passa).length
                        return (
                          <div key={l.id} className="tree-leaf">
                            <Ring value={lq.length ? r.length / lq.length : 0} size={34} stroke={4} color={d.cor} track="var(--line)">
                              <span />
                            </Ring>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{l.titulo}</div>
                              <div className="muted" style={{ fontSize: 12.5 }}>
                                {r.length}/{lq.length} feitas{r.length ? ` · ${pct(ok / r.length)} de acerto` : ''}
                              </div>
                            </div>
                            <button className="btn" disabled={!n} onClick={() => iniciar(l.titulo, lq, 20)}>Treinar</button>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

function Sessao({ treino }) {
  const { dispatch } = useStore()
  const q = QUESTOES.find((x) => x.id === treino.ids[treino.i])
  if (!q) return null
  return (
    <div className="page narrow">
      <div className="row between wrap" style={{ marginBottom: 14, gap: 10 }}>
        <button className="btn btn-ghost" onClick={() => dispatch({ type: 'treino', treino: { ...treino, emCurso: false } })}>
          ← Pausar e sair
        </button>
        <span className="chip long">{treino.titulo}</span>
      </div>
      <div className="progress-steps" style={{ marginBottom: 16 }}>
        {treino.ids.map((_, k) => <span key={k} className={k < treino.i ? 'on' : ''} />)}
      </div>
      <Question
        key={q.id + treino.i}
        q={q}
        numero={treino.i + 1}
        total={treino.ids.length}
        onResposta={(qq, certo) => {
          dispatch({ type: 'resposta', id: qq.id, certo })
          if (certo) dispatch({ type: 'treinoAcerto' })
        }}
        onProxima={() => {
          dispatch({ type: 'treinoAvancar' })
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        ultimo={treino.i === treino.ids.length - 1}
      />
    </div>
  )
}

function Fim({ treino }) {
  const { dispatch } = useStore()
  const total = treino.ids.length
  const r = treino.acertos / total
  return (
    <div className="page narrow">
      <div className="result glass">
        <Ring value={r} size={130} stroke={11} color={r >= 0.5 ? 'var(--ok)' : 'var(--bad)'}>
          <div className="mono" style={{ fontSize: 26, fontWeight: 800 }}>{pct(r)}</div>
        </Ring>
        <h2 style={{ fontSize: 24, marginTop: 14 }}>{r >= 0.7 ? 'Excelente sessão!' : r >= 0.5 ? 'Na média da aprovação' : 'Bom treino — agora revise os erros'}</h2>
        <p className="muted" style={{ marginTop: 6 }}>
          {treino.titulo}: <strong className="mono">{treino.acertos}</strong> de <strong className="mono">{total}</strong>. O exame exige 50% de acerto.
        </p>
        <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 22 }}>
          <button className="btn btn-primary btn-lg" onClick={() => dispatch({ type: 'treino', treino: null })}>Voltar ao banco</button>
          <a className="btn btn-lg" href="#/revisao" onClick={() => dispatch({ type: 'treino', treino: null })}>Ver caderno de erros</a>
        </div>
      </div>
    </div>
  )
}
