import { Check, Star, Trophy, BookOpen, Flame, Play, Lock, RotateCcw } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { UNIDADES, LICOES } from '../data/index.js'
import TerrenoTrilha from '../components/TerrenoTrilha.jsx'
import { licaoLiberada, licaoAprovada, desafioLiberado, desafioAprovado, proximoPasso, NOTA_MINIMA } from '../lib/trava.js'
import { frequenciaLicao } from '../data/exams.js'
import { UnitIcon, Bar } from '../components/ui.jsx'

const OFFSETS = [0, 70, 105, 70, 0, -70, -105, -70]

export default function Trail() {
  const { state } = useStore()
  const feitas = state.licoes
  const passo = proximoPasso(state)
  const prox = passo?.tipo === 'licao' ? passo.licao : null
  const total = LICOES.length
  const nFeitas = Object.keys(feitas).length
  let idx = 0

  return (
    <div className="page narrow">
      <div className="glass card-lg" style={{ marginBottom: 8 }}>
        <div className="row between wrap" style={{ gap: 16 }}>
          <div>
            <div className="eyebrow">Sua trilha completa</div>
            <h1 style={{ fontSize: 28, marginTop: 6 }}>Do zero ao CRC</h1>
            <p className="muted" style={{ marginTop: 6, maxWidth: 480 }}>
              {UNIDADES.length} unidades e {total} lições cobrindo todo o edital. Cada lição abre quando a anterior tem pelo menos {Math.round(NOTA_MINIMA * 100)}% de acerto, e cada unidade abre quando você passa no desafio da anterior.
            </p>
          </div>
          <div style={{ minWidth: 200, flex: '0 1 240px' }}>
            <div className="row between" style={{ marginBottom: 8, fontSize: 13 }}>
              <span className="muted">Progresso</span>
              <span className="mono" style={{ fontWeight: 650 }}>{nFeitas}/{total}</span>
            </div>
            <Bar value={nFeitas / total} color="var(--accent)" />
          </div>
        </div>
      </div>

      {UNIDADES.map((u, k) => {
        const feitasU = u.licoes.filter((l) => feitas[l.id]).length
        return (
          <section key={u.id} id={`u-${u.id}`}>
            <div
              className="unit-banner"
              style={{
                background: `color-mix(in srgb, ${u.cor} 11%, var(--glass))`,
                color: 'var(--text)',
                border: `1px solid color-mix(in srgb, ${u.cor} 30%, var(--line))`,
                borderLeft: `5px solid ${u.cor}`,
              }}
            >
              <div className="row" style={{ gap: 16, position: 'relative' }}>
                <UnitIcon unidade={u} size={54} />
                <div>
                  <div className="unit-num">Unidade {u.numero} · {u.disciplinaNome}{u.novidade && <span className="chip ok" style={{ marginLeft: 8, padding: '1px 8px', fontSize: 11 }}>Novo no edital</span>}</div>
                  <h2>{u.nome}</h2>
                  <p style={{ opacity: 0.85, fontSize: 14, marginTop: 2 }}>{u.descricao}</p>
                </div>
              </div>
              <div style={{ position: 'relative', textAlign: 'right', flex: 'none' }}>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{feitasU}/{u.licoes.length}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>lições</div>
              </div>
            </div>

            <div className="path mapa">
              <TerrenoTrilha indice={k} total={UNIDADES.length} avatar={state.avatar} atualId={prox?.id} />
              {u.licoes.map((l) => {
                const off = OFFSETS[idx % OFFSETS.length]
                idx++
                const feito = feitas[l.id]
                const ehProx = prox && prox.id === l.id
                const aberta = licaoLiberada(state, l.id).ok
                const fraca = feito && !licaoAprovada(state, l.id)
                const lado = off > 0 || (off === 0 && idx % 2 === 0) ? 'left' : 'right'
                const freq = frequenciaLicao(l.id)
                return (
                  <div className="node-row" key={l.id}>
                    <div className="node-wrap" style={{ transform: `translateX(calc(${off}px * var(--k, 1)))` }}>
                      {ehProx && <span className="start-bubble">{fraca ? 'REFAZER' : Object.keys(feitas).length ? 'CONTINUE' : 'COMECE AQUI'}</span>}
                      <a
                        href={`#/licao/${l.id}`}
                        data-id={l.id}
                        className={`node ${fraca ? `weak ${ehProx ? 'next' : ''}` : feito ? 'done' : ehProx ? 'next' : aberta ? 'idle' : 'idle locked'}`}
                        style={{ '--node-c': u.cor }}
                        aria-label={`${l.titulo}${feito ? ' (concluída)' : aberta ? '' : ' (bloqueada)'}`}
                      >
                        {fraca ? <RotateCcw weight="bold" /> : feito ? <Check strokeWidth={3} /> : ehProx ? <Play fill="currentColor" /> : aberta ? <BookOpen /> : <Lock />}
                      </a>
                      {feito && (
                        <div className="stars" aria-label={`${feito.estrelas} estrelas`}>
                          {[1, 2, 3].map((s) => (
                            <Star key={s} fill={s <= feito.estrelas ? 'var(--warn)' : 'none'} style={{ color: s <= feito.estrelas ? 'var(--warn)' : 'var(--line-strong)' }} />
                          ))}
                        </div>
                      )}
                      <div className={`node-label ${lado}`}>
                        {l.titulo}
                        <small>
                          <span>{l.tempo} min</span>
                          {freq.vezes > 0 && (
                            <span style={{ color: 'var(--warn)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                              <Flame style={{ width: 12, height: 12 }} />
                              {freq.vezes}× nas provas
                            </span>
                          )}
                        </small>
                      </div>
                    </div>
                  </div>
                )
              })}
              <div className="node-row" style={{ height: 130 }}>
                <div className="node-wrap" style={{ transform: 'translateX(0)' }}>
                  {(() => {
                    const ok = desafioAprovado(state, u.id)
                    const livre = desafioLiberado(state, u.id).ok
                    const atual = passo?.tipo === 'desafio' && passo.unidade.id === u.id
                    const melhor = state.desafios?.[u.id]?.melhor
                    return (
                      <>
                        {atual && <span className="start-bubble">DESAFIO</span>}
                        <a href={`#/desafio/${u.id}`} className={`node boss ${ok ? 'done' : atual ? 'next' : livre ? '' : 'idle locked'}`} style={{ '--node-c': ok ? 'var(--warn)' : u.cor }} aria-label={`Desafio da unidade ${u.nome}${livre ? '' : ' (bloqueado)'}`}>
                          {livre ? <Trophy /> : <Lock />}
                        </a>
                        <div className="node-label right" style={{ top: 22 }}>
                          Desafio da unidade
                          <small>
                            <span>{ok ? `Aprovado · melhor ${Math.round(melhor * 100)}%` : typeof melhor === 'number' ? `Melhor ${Math.round(melhor * 100)}% · precisa de ${Math.round(NOTA_MINIMA * 100)}%` : livre ? `Passe com ${Math.round(NOTA_MINIMA * 100)}% para abrir a próxima unidade` : 'Abre ao concluir todas as lições'}</span>
                          </small>
                        </div>
                      </>
                    )
                  })()}
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <section className="cume glass">
        <svg viewBox="0 0 120 80" aria-hidden="true"><path d="M0 80 L44 22 L58 38 L72 14 L120 80Z" fill="var(--bg-2)"/><path d="M60 35 L72 14 L84 31 L77 28 L71 34 L65 29Z" fill="#fff" opacity=".85"/><line x1="72" y1="14" x2="72" y2="-2" stroke="var(--text)" stroke-width="1.6"/><path d="M72 -2 L92 3 L72 8Z" fill="#ffc53d"/></svg>
        <div><b>Cume: CRC</b><p className="muted">O fim da trilha é a aprovação no Exame de Suficiência e o seu registro.</p></div>
      </section>
    </div>
  )
}
