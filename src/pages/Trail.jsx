import { Check, Star, Trophy, BookOpen, Flame, Play } from 'lucide-react'
import { useStore } from '../lib/store.jsx'
import { UNIDADES, LICOES, proximaLicao } from '../data/index.js'
import { frequenciaLicao } from '../data/exams.js'
import { UnitIcon, Bar } from '../components/ui.jsx'

const OFFSETS = [0, 70, 105, 70, 0, -70, -105, -70]

export default function Trail() {
  const { state } = useStore()
  const feitas = state.licoes
  const prox = proximaLicao(feitas)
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
              {UNIDADES.length} unidades e {total} lições cobrindo todo o edital. Todas estão liberadas — o anel pulsante mostra a ordem recomendada.
            </p>
          </div>
          <div style={{ minWidth: 200, flex: '0 1 240px' }}>
            <div className="row between" style={{ marginBottom: 8, fontSize: 13 }}>
              <span className="muted">Progresso</span>
              <span className="mono" style={{ fontWeight: 650 }}>{nFeitas}/{total}</span>
            </div>
            <Bar value={nFeitas / total} color="linear-gradient(90deg,var(--accent),var(--accent-2))" />
          </div>
        </div>
      </div>

      {UNIDADES.map((u) => {
        const feitasU = u.licoes.filter((l) => feitas[l.id]).length
        return (
          <section key={u.id} id={`u-${u.id}`}>
            <div
              className="unit-banner"
              style={{
                background: `linear-gradient(135deg, color-mix(in srgb, ${u.cor} 92%, #000), color-mix(in srgb, ${u.cor} 45%, #0b0f1c))`,
                color: '#fff',
                boxShadow: `0 24px 50px -24px ${u.cor}`,
              }}
            >
              <div className="shine" style={{ background: 'radial-gradient(400px 160px at 85% 0%, #fff, transparent 70%)' }} />
              <div className="row" style={{ gap: 16, position: 'relative' }}>
                <UnitIcon unidade={u} size={54} />
                <div>
                  <div className="unit-num">Unidade {u.numero} · {u.disciplinaNome}</div>
                  <h2>{u.nome}</h2>
                  <p style={{ opacity: 0.85, fontSize: 14, marginTop: 2 }}>{u.descricao}</p>
                </div>
              </div>
              <div style={{ position: 'relative', textAlign: 'right', flex: 'none' }}>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{feitasU}/{u.licoes.length}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>lições</div>
              </div>
            </div>

            <div className="path">
              {u.licoes.map((l) => {
                const off = OFFSETS[idx % OFFSETS.length]
                idx++
                const feito = feitas[l.id]
                const ehProx = prox && prox.id === l.id
                const lado = off > 0 || (off === 0 && idx % 2 === 0) ? 'left' : 'right'
                const freq = frequenciaLicao(l.id)
                return (
                  <div className="node-row" key={l.id}>
                    <div className="node-wrap" style={{ transform: `translateX(calc(${off}px * var(--k, 1)))` }}>
                      {ehProx && <span className="start-bubble">{Object.keys(feitas).length ? 'CONTINUE' : 'COMECE AQUI'}</span>}
                      <a
                        href={`#/licao/${l.id}`}
                        className={`node ${feito ? 'done' : ehProx ? 'next' : 'idle'}`}
                        style={{ '--node-c': u.cor }}
                        aria-label={`${l.titulo}${feito ? ' (concluída)' : ''}`}
                      >
                        {feito ? <Check strokeWidth={3} /> : ehProx ? <Play fill="currentColor" /> : <BookOpen />}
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
                  <a href={`#/desafio/${u.id}`} className="node boss" style={{ '--node-c': feitasU === u.licoes.length ? 'var(--warn)' : u.cor }} aria-label={`Desafio da unidade ${u.nome}`}>
                    <Trophy />
                  </a>
                  <div className="node-label right" style={{ top: 22 }}>
                    Desafio da unidade
                    <small><span>Todas as questões de {u.nome}</span></small>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
