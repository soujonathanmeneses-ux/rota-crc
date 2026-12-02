import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Clock, ListChecks, Flame, Star, RotateCcw, Route, Layers, ExternalLink } from 'lucide-react'
import { useStore } from '../lib/store.jsx'
import { LICAO, UNIDADE, QUESTOES, CARDS, licaoSeguinte } from '../data/index.js'
import { frequenciaLicao, PROVAS } from '../data/exams.js'
import Blocks from '../components/Blocks.jsx'
import Question from '../components/Question.jsx'
import { UnitIcon, Confetti } from '../components/ui.jsx'

export function estrelasDe(acertos, total) {
  if (!total) return 3
  const r = acertos / total
  return r === 1 ? 3 : r >= 0.5 ? 2 : 1
}

export default function Lesson({ id }) {
  const l = LICAO[id]
  const { state, dispatch } = useStore()
  const [fase, setFase] = useState('conteudo')
  const [i, setI] = useState(0)
  const [acertos, setAcertos] = useState(0)

  const questoes = useMemo(() => QUESTOES.filter((q) => q.licao === id), [id])
  const cards = useMemo(() => CARDS.filter((c) => c.licao === id), [id])

  useEffect(() => {
    setFase('conteudo')
    setI(0)
    setAcertos(0)
    if (l) dispatch({ type: 'visitar', id })
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!l) {
    return (
      <div className="page narrow"><div className="glass empty">Lição não encontrada. <a href="#/trilha" className="grad-text">Voltar à trilha</a></div></div>
    )
  }

  const u = UNIDADE[l.unidade]
  const freq = frequenciaLicao(id)
  const seguinte = licaoSeguinte(id)
  const jaFeita = state.licoes[id]

  function responder(q, certo) {
    dispatch({ type: 'resposta', id: q.id, certo })
    if (certo) setAcertos((a) => a + 1)
  }

  function proxima() {
    if (i < questoes.length - 1) {
      setI(i + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      const est = estrelasDe(acertos, questoes.length)
      dispatch({ type: 'licao', id, estrelas: est, acertos, total: questoes.length, cardIds: cards.map((c) => c.id) })
      setFase('resultado')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function refazer() {
    setI(0)
    setAcertos(0)
    setFase('pratica')
  }

  const passo = fase === 'conteudo' ? 0 : fase === 'pratica' ? 1 : 2

  return (
    <div className="page narrow">
      <div className="row between" style={{ marginBottom: 14 }}>
        <a href={`#/trilha`} className="btn btn-ghost" onClick={(e) => { e.preventDefault(); window.location.hash = '/trilha'; setTimeout(() => document.getElementById(`u-${u.id}`)?.scrollIntoView({ block: 'start' }), 60) }}>
          <ArrowLeft /> Trilha
        </a>
        <div className="progress-steps" style={{ width: 160 }} aria-label="Etapas da lição">
          {[0, 1, 2].map((s) => <span key={s} className={s <= passo ? 'on' : ''} />)}
        </div>
      </div>

      <header
        className="lesson-head glass"
        style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${u.cor} 22%, var(--glass)), var(--glass))`, borderColor: `color-mix(in srgb, ${u.cor} 35%, var(--line))` }}
      >
        <div className="row" style={{ gap: 14 }}>
          <UnitIcon unidade={u} size={46} />
          <div>
            <div className="eyebrow">Unidade {u.numero} · {u.nome}</div>
            <div className="muted" style={{ fontSize: 13 }}>Lição {l.ordem + 1} de {u.licoes.length}</div>
          </div>
        </div>
        <h1>{l.titulo}</h1>
        <p className="muted" style={{ fontSize: 16 }}>{l.resumo}</p>
        <div className="row wrap" style={{ gap: 8, marginTop: 16 }}>
          <span className="chip"><Clock /> {l.tempo} min</span>
          <span className="chip"><ListChecks /> {questoes.length} {questoes.length === 1 ? 'questão' : 'questões'}</span>
          {freq.vezes > 0 ? (
            <span className="chip hot"><Flame /> Caiu {freq.vezes}× em {freq.provas.join(' · ')}</span>
          ) : (
            <span className="chip">Base para outros assuntos</span>
          )}
          {jaFeita && <span className="chip ok"><Star /> {jaFeita.estrelas} estrela{jaFeita.estrelas > 1 ? 's' : ''}</span>}
        </div>
      </header>

      {fase === 'conteudo' && (
        <>
          <article className="glass card-lg">
            <Blocks blocos={l.blocos} cor={u.cor} />
          </article>

          {cards.length > 0 && (
            <section className="glass card-lg" style={{ marginTop: 18 }}>
              <div className="row between" style={{ marginBottom: 12 }}>
                <div>
                  <div className="eyebrow">Resumo em cartões</div>
                  <h3 style={{ fontSize: 18, marginTop: 4 }}>Para guardar na memória</h3>
                </div>
                <Layers style={{ color: 'var(--accent-2)' }} />
              </div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <tbody>
                    {cards.map((c) => (
                      <tr key={c.id}>
                        <td style={{ fontWeight: 600, color: 'var(--text)', width: '42%' }}>{c.frente}</td>
                        <td>{c.verso}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="muted" style={{ fontSize: 13, marginTop: 10 }}>Ao concluir a lição, estes cartões entram na sua revisão espaçada.</p>
            </section>
          )}

          {freq.vezes > 0 && (
            <section className="glass card" style={{ marginTop: 18 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Onde esse assunto apareceu</div>
              <div className="stack" style={{ gap: 6 }}>
                {PROVAS.flatMap((p) => p.q.filter(([, , , lid]) => lid === id).map(([n, , a]) => ({ p, n, a }))).map(({ p, n, a }) => (
                  <a key={`${p.id}-${n}`} href={`#/provas/${p.id}`} className="row between" style={{ fontSize: 14, padding: '6px 0' }}>
                    <span><span className="mono" style={{ color: 'var(--muted)' }}>{p.id} · Q{n}</span> &nbsp;{a}</span>
                    <ExternalLink style={{ width: 15, color: 'var(--muted)' }} />
                  </a>
                ))}
              </div>
            </section>
          )}

          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 22, gap: 10 }}>
            {questoes.length > 0 ? (
              <button className="btn btn-primary btn-lg" onClick={() => { setFase('pratica'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                Hora de praticar <ArrowRight />
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={() => { dispatch({ type: 'licao', id, estrelas: 3, acertos: 0, total: 0, cardIds: cards.map((c) => c.id) }); setFase('resultado') }}>
                Concluir lição <ArrowRight />
              </button>
            )}
          </div>
        </>
      )}

      {fase === 'pratica' && questoes[i] && (
        <Question
          key={questoes[i].id + '-' + i}
          q={questoes[i]}
          numero={i + 1}
          total={questoes.length}
          onResposta={responder}
          onProxima={proxima}
          ultimo={i === questoes.length - 1}
        />
      )}

      {fase === 'resultado' && (
        <Resultado
          acertos={acertos}
          total={questoes.length}
          seguinte={seguinte}
          unidade={u}
          onRefazer={refazer}
          voltarConteudo={() => setFase('conteudo')}
        />
      )}
    </div>
  )
}

function Resultado({ acertos, total, seguinte, unidade, onRefazer, voltarConteudo }) {
  const est = estrelasDe(acertos, total)
  const frases = {
    3: 'Perfeito! Esse assunto já é seu.',
    2: 'Muito bom! Uma revisada rápida e fica redondo.',
    1: 'Faz parte do processo. Releia o conteúdo e tente de novo.',
  }
  const mesmaUnidade = seguinte && seguinte.unidade === unidade.id
  return (
    <div className="result glass">
      {est === 3 && <Confetti />}
      <div className="eyebrow">Lição concluída</div>
      <div className="big-stars">
        {[1, 2, 3].map((s) => (
          <Star key={s} fill={s <= est ? 'var(--warn)' : 'none'} style={{ color: s <= est ? 'var(--warn)' : 'var(--line-strong)' }} />
        ))}
      </div>
      <h2 style={{ fontSize: 26, marginTop: 8 }}>{frases[est]}</h2>
      {total > 0 && (
        <p className="muted" style={{ marginTop: 8 }}>
          Você acertou <strong className="mono">{acertos}</strong> de <strong className="mono">{total}</strong>. Os flashcards da lição foram para a revisão.
        </p>
      )}
      <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 26 }}>
        {seguinte && (
          <a href={`#/licao/${seguinte.id}`} className="btn btn-primary btn-lg">
            {mesmaUnidade ? 'Próxima lição' : 'Começar próxima unidade'} <ArrowRight />
          </a>
        )}
        {!mesmaUnidade && (
          <a href={`#/desafio/${unidade.id}`} className="btn btn-lg">Fazer o desafio da unidade</a>
        )}
        {est < 3 && (
          <>
            <button className="btn btn-lg" onClick={voltarConteudo}>Reler conteúdo</button>
            <button className="btn btn-lg" onClick={onRefazer}><RotateCcw /> Refazer</button>
          </>
        )}
        <a href="#/trilha" className="btn btn-ghost btn-lg"><Route /> Trilha</a>
      </div>
    </div>
  )
}
