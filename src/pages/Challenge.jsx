import { useMemo, useState } from 'react'
import { ArrowLeft, Trophy, RotateCcw, Route } from 'lucide-react'
import { useStore } from '../lib/store.jsx'
import { UNIDADE, QUESTOES } from '../data/index.js'
import Question from '../components/Question.jsx'
import { UnitIcon, Confetti, Ring } from '../components/ui.jsx'
import { embaralhar } from '../lib/text.jsx'

export default function Challenge({ id }) {
  const u = UNIDADE[id]
  const { dispatch } = useStore()
  const [rodada, setRodada] = useState(0)
  const questoes = useMemo(() => (u ? embaralhar(QUESTOES.filter((q) => u.licoes.some((l) => l.id === q.licao))) : []), [id, rodada]) // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0)
  const [acertos, setAcertos] = useState(0)
  const [fim, setFim] = useState(false)

  if (!u) return <div className="page narrow"><div className="glass empty">Unidade não encontrada.</div></div>

  function responder(q, certo) {
    dispatch({ type: 'resposta', id: q.id, certo })
    if (certo) setAcertos((a) => a + 1)
  }
  function proxima() {
    if (i < questoes.length - 1) {
      setI(i + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else setFim(true)
  }
  function recomecar() {
    setRodada((r) => r + 1)
    setI(0)
    setAcertos(0)
    setFim(false)
  }

  const taxa = questoes.length ? acertos / questoes.length : 0

  return (
    <div className="page narrow">
      <div className="row between" style={{ marginBottom: 14 }}>
        <a href="#/trilha" className="btn btn-ghost"><ArrowLeft /> Trilha</a>
        {!fim && <span className="chip mono">{i + 1}/{questoes.length}</span>}
      </div>
      <header className="lesson-head glass" style={{ background: `linear-gradient(135deg, color-mix(in srgb, ${u.cor} 22%, var(--glass)), var(--glass))` }}>
        <div className="row" style={{ gap: 14 }}>
          <UnitIcon unidade={u} size={46} />
          <div>
            <div className="eyebrow">Desafio da unidade {u.numero}</div>
            <h1 style={{ margin: '4px 0 0', fontSize: 26 }}>{u.nome}</h1>
          </div>
        </div>
        <div className="bar" style={{ marginTop: 18 }}>
          <span style={{ width: `${((fim ? questoes.length : i) / questoes.length) * 100}%`, background: u.cor }} />
        </div>
      </header>

      {!fim && questoes[i] && (
        <Question key={`${rodada}-${questoes[i].id}`} q={questoes[i]} numero={i + 1} total={questoes.length} onResposta={responder} onProxima={proxima} ultimo={i === questoes.length - 1} />
      )}

      {fim && (
        <div className="result glass">
          {taxa >= 0.7 && <Confetti />}
          <Trophy style={{ width: 46, height: 46, color: taxa >= 0.7 ? 'var(--warn)' : 'var(--muted)' }} />
          <div style={{ margin: '14px auto 6px', width: 'fit-content' }}>
            <Ring value={taxa} size={140} stroke={12} color={taxa >= 0.5 ? 'var(--ok)' : 'var(--bad)'}>
              <div className="mono" style={{ fontSize: 28, fontWeight: 700 }}>{Math.round(taxa * 100)}%</div>
            </Ring>
          </div>
          <h2 style={{ fontSize: 24 }}>{taxa >= 0.7 ? 'Unidade dominada!' : taxa >= 0.5 ? 'Na média de aprovação — dá para subir.' : 'Vale revisar as lições desta unidade.'}</h2>
          <p className="muted" style={{ marginTop: 6 }}>Acertos: <strong className="mono">{acertos}/{questoes.length}</strong>. Na prova, 50% já aprova.</p>
          <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 24 }}>
            <button className="btn btn-primary btn-lg" onClick={recomecar}><RotateCcw /> Refazer embaralhado</button>
            <a className="btn btn-lg" href="#/trilha"><Route /> Voltar à trilha</a>
          </div>
        </div>
      )}
    </div>
  )
}
