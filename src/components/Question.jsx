import { useState } from 'react'
import { CircleCheck, CircleX, ArrowRight, Check, X } from './icons.jsx'
import { useSessao } from './ui.jsx'
import { LETRAS } from '../lib/text.jsx'
import { disc } from '../data/index.js'

// Questão com resposta imediata (modo prática)
export default function Question({ q, numero, total, onResposta, onProxima, ultimo }) {
  const [sel, setSel] = useState(null)
  const [conferida, setConferida] = useState(false)
  const d = disc(q.disciplina)
  const certo = sel === q.correta
  useSessao()

  function conferir() {
    if (sel === null) return
    setConferida(true)
    onResposta?.(q, sel === q.correta)
  }

  return (
    <div className="q-card glass" key={q.id}>
      <div className="q-meta">
        <span className="chip"><span className="dot" style={{ background: d.cor }} />{d.curto}</span>
        {total > 1 && <span className="chip mono">{numero}/{total}</span>}
        <span className="chip">Estilo FGV</span>
      </div>
      <div className="q-text">{q.enunciado}</div>
      <div className="options" role="radiogroup">
        {q.alternativas.map((a, i) => {
          let cls = ''
          if (conferida) {
            if (i === q.correta) cls = 'right'
            else if (i === sel) cls = 'wrong'
          } else if (i === sel) cls = 'sel'
          return (
            <button
              key={i}
              className={`opt ${cls}`}
              disabled={conferida}
              onClick={() => setSel(i)}
              role="radio"
              aria-checked={sel === i}
            >
              <span className="lt">{cls === 'right' ? <Check /> : cls === 'wrong' ? <X weight="bold" /> : LETRAS[i]}</span>
              <span>{a}</span>
            </button>
          )
        })}
      </div>
      {conferida && (
        <div className={`feedback ${certo ? 'ok' : 'bad'}`}>
          <h4 style={{ color: certo ? 'var(--ok)' : 'var(--bad)' }}>
            {certo ? <CircleCheck /> : <CircleX />}
            {certo ? 'Mandou bem!' : `Quase! A resposta é a letra ${LETRAS[q.correta]}.`}
          </h4>
          <p>{q.comentario}</p>
        </div>
      )}
      <div className="q-actions">
        {!conferida ? (
          <button className="btn btn-primary btn-lg" onClick={conferir} disabled={sel === null}>
            {sel === null ? 'Marque uma alternativa' : 'Confirmar resposta'}
          </button>
        ) : (
          <button className="btn btn-primary btn-lg" onClick={onProxima} autoFocus>
            {ultimo ? 'Ver resultado' : 'Próxima questão'} <ArrowRight />
          </button>
        )}
      </div>
    </div>
  )
}
