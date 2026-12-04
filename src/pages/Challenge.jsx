import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Trophy, RotateCcw, Route } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { UNIDADE, UNIDADES, QUESTOES } from '../data/index.js'
import { NOTA_MINIMA, desafioLiberado } from '../lib/trava.js'
import { Bloqueado } from './Lesson.jsx'
import Question from '../components/Question.jsx'
import { UnitIcon, Confetti, Ring } from '../components/ui.jsx'
import { embaralhar } from '../lib/text.jsx'

const DESAFIO_MINIMO = 10

export default function Challenge({ id }) {
  const u = UNIDADE[id]
  const { state, dispatch } = useStore()
  const [rodada, setRodada] = useState(0)
  // uma questão sorteada de cada lição da unidade (muda a cada tentativa)
  const questoes = useMemo(
    () => {
      if (!u) return []
      // uma de cada lição; se a unidade tiver menos de 10 lições, completa até 10 com outras questões da unidade
      const porLicao = u.licoes.map((l) => embaralhar(QUESTOES.filter((q) => q.licao === l.id)))
      const escolhidas = porLicao.map((qs) => qs[0]).filter(Boolean)
      const resto = embaralhar(porLicao.flatMap((qs) => qs.slice(1)))
      while (escolhidas.length < DESAFIO_MINIMO && resto.length) escolhidas.push(resto.shift())
      return embaralhar(escolhidas)
    },
    [id, rodada], // eslint-disable-line react-hooks/exhaustive-deps
  )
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
    } else {
      const t = questoes.length ? (acertos) / questoes.length : 0
      dispatch({ type: 'desafio', id, taxa: t })
      setFim(true)
    }
  }
  function recomecar() {
    setRodada((r) => r + 1)
    setI(0)
    setAcertos(0)
    setFim(false)
  }

  const taxa = questoes.length ? acertos / questoes.length : 0
  const trava = desafioLiberado(state, id)
  if (!trava.ok) return <Bloqueado titulo={`Desafio da unidade ${u.numero}`} unidade={u} motivo={trava.motivo} alvo={trava.alvo} />
  const passou = taxa >= NOTA_MINIMA
  const prox = UNIDADES[UNIDADES.findIndex((x) => x.id === id) + 1]

  return (
    <div className="page narrow">
      <div className="row between" style={{ marginBottom: 14 }}>
        <a href="#/trilha" className="btn btn-ghost"><ArrowLeft /> Trilha</a>
        {!fim && <span className="chip mono">{i + 1}/{questoes.length}</span>}
      </div>
      <header className="lesson-head glass" style={{ background: `color-mix(in srgb, ${u.cor} 10%, var(--glass))` }}>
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
          <h2 style={{ fontSize: 24 }}>{taxa >= 0.7 ? 'Unidade dominada!' : passou ? 'Aprovado: a próxima unidade está liberada.' : 'Ainda não: a próxima unidade continua fechada.'}</h2>
          <p className="muted" style={{ marginTop: 6 }}>Acertos: <strong className="mono">{acertos}/{questoes.length}</strong>. {passou ? 'Na prova, 50% já aprova.' : `Para abrir a próxima unidade é preciso pelo menos ${Math.round(NOTA_MINIMA * 100)}%. Revise as lições e refaça.`}</p>
          <div className="row wrap" style={{ justifyContent: 'center', gap: 10, marginTop: 24 }}>
            {passou && prox && <a className="btn btn-primary btn-lg" href={`#/licao/${prox.licoes[0].id}`}>Começar a unidade {prox.numero} <ArrowRight /></a>}
            <button className={`btn btn-lg ${passou ? '' : 'btn-primary'}`} onClick={recomecar}><RotateCcw /> Refazer embaralhado</button>
            <a className="btn btn-lg" href="#/trilha"><Route /> Voltar à trilha</a>
          </div>
        </div>
      )}
    </div>
  )
}
