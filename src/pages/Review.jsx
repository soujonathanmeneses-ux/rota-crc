import { useMemo, useState } from 'react'
import { HeroSeal } from '../components/ui.jsx'
import { Layers, RotateCcw, CircleCheck, CircleX, Sparkles, NotebookPen, Unlock, ArrowRight } from '../components/icons.jsx'
import { useStore, INTERVALOS } from '../lib/store.jsx'
import { CARDS, QUESTOES, LICAO, DISCIPLINAS, disc } from '../data/index.js'
import Question from '../components/Question.jsx'
import { embaralhar } from '../lib/text.jsx'

export default function Review({ aba: inicial }) {
  const [aba, setAba] = useState(inicial === 'erros' ? 'erros' : 'cards')
  return (
    <div className="page narrow">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Revisão</span>
        <h1 style={{ marginTop: 6 }}>Lembrar é treinar</h1>
        <p className="muted" style={{ marginTop: 8 }}>
          Os cartões voltam em intervalos cada vez maiores conforme você acerta (1, 3, 7, 16 e 35 dias). O caderno de erros guarda toda questão que você errou por último.
        </p>
        <div className="seg" style={{ marginTop: 18 }}>
          <button className={aba === 'cards' ? 'on' : ''} onClick={() => setAba('cards')}><Layers style={{ width: 15, verticalAlign: -3 }} /> Flashcards</button>
          <button className={aba === 'erros' ? 'on' : ''} onClick={() => setAba('erros')}><NotebookPen style={{ width: 15, verticalAlign: -3 }} /> Caderno de erros</button>
        </div>
      </section>
      <div style={{ marginTop: 18 }}>{aba === 'cards' ? <Flashcards /> : <Erros />}</div>
    </div>
  )
}

function Flashcards() {
  const { state, dispatch, avisar } = useStore()
  const [filtro, setFiltro] = useState('hoje')
  const [fila, setFila] = useState(null)
  const [pos, setPos] = useState(0)
  const [virado, setVirado] = useState(false)
  const [placar, setPlacar] = useState({ a: 0, e: 0 })

  const liberados = CARDS.filter((c) => state.cards[c.id])
  const agora = Date.now()
  const devidos = liberados.filter((c) => state.cards[c.id].proxima <= agora)

  function iniciar() {
    let base = filtro === 'hoje' ? devidos : filtro === 'todos' ? liberados : liberados.filter((c) => c.disciplina === filtro)
    if (!base.length) return
    setFila(embaralhar(base).slice(0, 40))
    setPos(0)
    setVirado(false)
    setPlacar({ a: 0, e: 0 })
  }

  function avaliar(acertou) {
    const c = fila[pos]
    dispatch({ type: 'card', id: c.id, acertou })
    setPlacar((p) => ({ a: p.a + (acertou ? 1 : 0), e: p.e + (acertou ? 0 : 1) }))
    setVirado(false)
    setTimeout(() => setPos((x) => x + 1), 160)
  }

  if (!liberados.length) {
    return (
      <div className="glass empty">
        <Layers />
        <h3 style={{ color: 'var(--text)', marginBottom: 6 }}>Seus cartões aparecem aqui</h3>
        <p style={{ maxWidth: 420, margin: '0 auto 18px' }}>Cada lição concluída libera os flashcards dela. Se preferir, libere todos os {CARDS.length} cartões agora.</p>
        <div className="row wrap" style={{ justifyContent: 'center', gap: 10 }}>
          <a className="btn btn-primary" href="#/trilha">Ir para a trilha <ArrowRight /></a>
          <button className="btn" onClick={() => { dispatch({ type: 'adicionarCards', ids: CARDS.map((c) => c.id) }); avisar('Todos os cartões foram liberados') }}><Unlock /> Liberar todos</button>
        </div>
      </div>
    )
  }

  if (fila && pos < fila.length) {
    const c = fila[pos]
    const d = disc(c.disciplina)
    const caixa = state.cards[c.id]?.caixa || 0
    return (
      <div>
        <div className="row between" style={{ marginBottom: 12 }}>
          <span className="chip mono">{pos + 1}/{fila.length}</span>
          <div className="row" style={{ gap: 8 }}>
            <span className="chip ok"><CircleCheck /> {placar.a}</span>
            <span className="chip bad"><CircleX /> {placar.e}</span>
          </div>
        </div>
        <div className={`flip ${virado ? 'on' : ''}`} onClick={() => setVirado((v) => !v)} role="button" tabIndex={0} onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setVirado((v) => !v)} aria-label="Virar cartão">
          <div className="flip-inner">
            <div className="face glass" style={{ borderColor: `color-mix(in srgb, ${d.cor} 40%, var(--line))` }}>
              <span className="chip"><span className="dot" style={{ background: d.cor }} />{d.curto}</span>
              <div className="fc-text">{c.frente}</div>
              <span className="muted" style={{ fontSize: 13 }}>Toque para ver a resposta</span>
            </div>
            <div className="face back glass" style={{ background: `color-mix(in srgb, ${d.cor} 9%, var(--glass))` }}>
              <span className="eyebrow">Resposta</span>
              <div className="fc-text">{c.verso}</div>
              <span className="muted" style={{ fontSize: 12.5 }}>da lição “{LICAO[c.licao].titulo}”</span>
            </div>
          </div>
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 6, marginTop: 14 }}>
          <div className="boxes" title={`Caixa ${caixa} de ${INTERVALOS.length - 1}`}>
            {INTERVALOS.slice(1).map((_, k) => <span key={k} className={k < caixa ? 'on' : ''} />)}
          </div>
        </div>
        <div className="grid g2" style={{ marginTop: 16 }}>
          <button className="btn btn-lg" disabled={!virado} onClick={() => avaliar(false)} style={{ color: 'var(--bad)' }}><CircleX /> Errei</button>
          <button className="btn btn-primary btn-lg" disabled={!virado} onClick={() => avaliar(true)}><CircleCheck /> Acertei</button>
        </div>
      </div>
    )
  }

  if (fila && pos >= fila.length) {
    return (
      <div className="result glass">
        <Sparkles style={{ width: 40, height: 40, color: 'var(--accent)' }} />
        <h2 style={{ fontSize: 24, marginTop: 10 }}>Sessão concluída</h2>
        <p className="muted" style={{ marginTop: 6 }}>Acertou <strong className="mono">{placar.a}</strong> e errou <strong className="mono">{placar.e}</strong>. Os que você errou voltam amanhã.</p>
        <button className="btn btn-primary btn-lg" style={{ marginTop: 20 }} onClick={() => setFila(null)}><RotateCcw /> Voltar</button>
      </div>
    )
  }

  const discsCom = DISCIPLINAS.filter((d) => liberados.some((c) => c.disciplina === d.id))
  return (
    <div className="glass card-lg">
      <div className="grid g3" style={{ marginBottom: 20 }}>
        <div className="kpi"><b className="mono">{devidos.length}</b><span>para hoje</span></div>
        <div className="kpi"><b className="mono">{liberados.length}</b><span>cartões liberados</span></div>
        <div className="kpi"><b className="mono">{liberados.filter((c) => (state.cards[c.id].caixa || 0) >= 4).length}</b><span>já memorizados</span></div>
      </div>
      <div className="eyebrow" style={{ marginBottom: 10 }}>O que revisar</div>
      <div className="seg">
        <button className={filtro === 'hoje' ? 'on' : ''} onClick={() => setFiltro('hoje')}>Para hoje ({devidos.length})</button>
        <button className={filtro === 'todos' ? 'on' : ''} onClick={() => setFiltro('todos')}>Todos ({liberados.length})</button>
      </div>
      <div className="deck-grid">
        {discsCom.map((d) => {
          const meus = liberados.filter((c) => c.disciplina === d.id)
          const mem = meus.filter((c) => (state.cards[c.id].caixa || 0) >= 4).length
          return (
            <button key={d.id} className={`deck ${filtro === d.id ? 'on' : ''}`} onClick={() => setFiltro(d.id)} style={{ '--dc': d.cor }}>
              <span className="row between" style={{ gap: 6 }}>
                <b>{d.curto}</b>
                <span className="mono muted" style={{ fontSize: 12 }}>{mem}/{meus.length}</span>
              </span>
              <span className="bar" style={{ height: 5 }}><span style={{ width: `${meus.length ? (mem / meus.length) * 100 : 0}%`, background: d.cor }} /></span>
            </button>
          )
        })}
      </div>
      <div className="row between wrap" style={{ marginTop: 20, gap: 10 }}>
        {liberados.length < CARDS.length ? (
          <button className="btn btn-ghost" onClick={() => { dispatch({ type: 'adicionarCards', ids: CARDS.map((c) => c.id) }); avisar('Todos os cartões foram liberados') }}><Unlock /> Liberar todos os {CARDS.length}</button>
        ) : <span />}
        <button className="btn btn-primary btn-lg" onClick={iniciar} disabled={filtro === 'hoje' && !devidos.length}>Começar revisão <ArrowRight /></button>
      </div>
    </div>
  )
}

function Erros() {
  const { state, dispatch } = useStore()
  const erradas = useMemo(() => QUESTOES.filter((q) => state.respostas[q.id]?.ultima === false), [state.respostas])
  const [fila, setFila] = useState(null)
  const [i, setI] = useState(0)

  if (fila) {
    if (i >= fila.length) {
      return (
        <div className="result glass">
          <CircleCheck style={{ width: 40, height: 40, color: 'var(--ok)' }} />
          <h2 style={{ fontSize: 24, marginTop: 10 }}>Caderno revisado</h2>
          <p className="muted" style={{ marginTop: 6 }}>As que você acertou agora saíram da lista.</p>
          <button className="btn btn-primary btn-lg" style={{ marginTop: 20 }} onClick={() => setFila(null)}>Voltar</button>
        </div>
      )
    }
    return (
      <Question
        key={fila[i].id + i}
        q={fila[i]}
        numero={i + 1}
        total={fila.length}
        onResposta={(q, certo) => dispatch({ type: 'resposta', id: q.id, certo })}
        onProxima={() => { setI(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        ultimo={i === fila.length - 1}
      />
    )
  }

  if (!erradas.length) {
    return (
      <div className="glass empty">
        <NotebookPen />
        <h3 style={{ color: 'var(--text)', marginBottom: 6 }}>Nenhum erro pendente</h3>
        <p>Quando errar uma questão em lições, no banco de questões ou em simulados, ela aparece aqui para você refazer.</p>
      </div>
    )
  }
  return <AnaliseErros erradas={erradas} iniciar={(lista) => { setFila(embaralhar(lista)); setI(0) }} />
}

function AnaliseErros({ erradas, iniciar }) {
  const { state } = useStore()
  const [fd, setFd] = useState('todas')
  const [reinc, setReinc] = useState(false)
  const ehReinc = (q) => state.respostas[q.id].erradas >= 2
  const lista = erradas.filter((q) => (fd === 'todas' || q.disciplina === fd) && (!reinc || ehReinc(q)))
  const discs = DISCIPLINAS.map((d) => ({ d, n: erradas.filter((q) => q.disciplina === d.id).length })).filter((x) => x.n).sort((a, b) => b.n - a.n)
  const porLicao = Object.entries(lista.reduce((m, q) => ((m[q.licao] = (m[q.licao] || 0) + 1), m), {}))
    .map(([id, n]) => ({ l: LICAO[id], n }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 6)
  const maxD = Math.max(1, ...discs.map((x) => x.n))
  const maxL = Math.max(1, ...porLicao.map((x) => x.n))

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="glass card-lg">
        <div className="grid g3">
          <div className="kpi"><b className="mono" style={{ color: 'var(--bad)' }}>{erradas.length}</b><span>questões para refazer</span></div>
          <div className="kpi"><b className="mono">{erradas.filter(ehReinc).length}</b><span>reincidentes (errou 2+ vezes)</span></div>
          <div className="kpi"><b className="mono">{discs.length}</b><span>disciplinas afetadas</span></div>
        </div>
        <div className="row wrap" style={{ gap: 10, marginTop: 20 }}>
          <select className="select" value={fd} onChange={(e) => setFd(e.target.value)} aria-label="Filtrar por disciplina">
            <option value="todas">Todas as disciplinas</option>
            {discs.map(({ d, n }) => <option key={d.id} value={d.id}>{d.nome} ({n})</option>)}
          </select>
          <label className="toggle">
            <input type="checkbox" checked={reinc} onChange={(e) => setReinc(e.target.checked)} />
            <span>Só reincidentes</span>
          </label>
          <button className="btn btn-primary" style={{ marginLeft: 'auto' }} disabled={!lista.length} onClick={() => iniciar(lista)}><RotateCcw /> Refazer {lista.length}</button>
        </div>
      </div>

      <div className="grid g2">
        <section className="glass card-lg">
          <div className="eyebrow">Erros por disciplina</div>
          <h3 style={{ fontSize: 17, margin: '4px 0 14px' }}>Onde os erros se concentram</h3>
          <div className="stack" style={{ gap: 10 }}>
            {discs.map(({ d, n }) => (
              <button key={d.id} className={`hbar hbar-btn ${fd === d.id ? 'on' : ''}`} onClick={() => setFd(fd === d.id ? 'todas' : d.id)}>
                <span className="row" style={{ gap: 8, minWidth: 0 }}><span className="dot" style={{ background: d.cor }} /><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.curto}</span></span>
                <span className="track"><span style={{ width: `${(n / maxD) * 100}%`, background: d.cor }} /></span>
                <b className="mono" style={{ textAlign: 'right' }}>{n}</b>
              </button>
            ))}
          </div>
        </section>
        <section className="glass card-lg">
          <div className="eyebrow">Erros por assunto</div>
          <h3 style={{ fontSize: 17, margin: '4px 0 14px' }}>Revise primeiro estas lições</h3>
          <div className="stack" style={{ gap: 8 }}>
            {porLicao.map(({ l, n }) => {
              const d = disc(l.disciplina)
              return (
                <a key={l.id} href={`#/licao/${l.id}`} className="err-topic">
                  <span className="err-n mono" style={{ background: `color-mix(in srgb, var(--bad) ${12 + (n / maxL) * 30}%, transparent)` }}>{n}</span>
                  <span style={{ minWidth: 0, flex: 1 }}>
                    <span style={{ fontWeight: 600, display: 'block', lineHeight: 1.3 }}>{l.titulo}</span>
                    <span className="muted" style={{ fontSize: 12 }}>{d.curto}</span>
                  </span>
                  <ArrowRight style={{ width: 16, color: 'var(--muted)', flex: 'none' }} />
                </a>
              )
            })}
          </div>
        </section>
      </div>

      <div className="glass card-lg">
        <div className="eyebrow" style={{ marginBottom: 12 }}>Questões ({lista.length})</div>
        <div className="q-list">
          {lista.map((q) => {
            const d = disc(q.disciplina)
            const r = state.respostas[q.id]
            return (
              <a key={q.id} href={`#/licao/${q.licao}`} className="q-row">
                <span className="n" style={{ background: `color-mix(in srgb, ${d.cor} 16%, transparent)`, color: d.cor }}><CircleX style={{ width: 16 }} /></span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ fontWeight: 600, display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{q.enunciado.split('\n')[0]}</span>
                  <span className="muted" style={{ fontSize: 12.5 }}>{d.curto} · {LICAO[q.licao].titulo}{r.erradas >= 2 ? ` · errou ${r.erradas}×` : ''}</span>
                </span>
                <ArrowRight style={{ width: 16, color: 'var(--muted)' }} />
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
