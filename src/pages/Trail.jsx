import { Check, Star, Trophy, Flame, Play, ArrowRight } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { UNIDADES, LICOES, proximaLicao } from '../data/index.js'
import { frequenciaLicao } from '../data/exams.js'
import { UnitIcon, Bar } from '../components/ui.jsx'

export default function Trail() {
  const { state } = useStore()
  const feitas = state.licoes
  const prox = proximaLicao(feitas)
  const total = LICOES.length
  const nFeitas = Object.keys(feitas).length

  return (
    <div className="page narrow">
      <div className="glass card-lg" style={{ marginBottom: 8 }}>
        <div className="row between wrap" style={{ gap: 16 }}>
          <div>
            <div className="eyebrow">Sua trilha completa</div>
            <h1 style={{ fontSize: 28, marginTop: 6 }}>Do zero ao CRC</h1>
            <p className="muted" style={{ marginTop: 6, maxWidth: 480 }}>
              {UNIDADES.length} unidades e {total} lições cobrindo todo o edital. Todas estão liberadas; o marcador pulsante mostra a ordem recomendada.
            </p>
          </div>
          <div style={{ minWidth: 200, flex: '0 1 240px' }}>
            <div className="row between" style={{ marginBottom: 8, fontSize: 13 }}>
              <span className="muted">Progresso</span>
              <span className="mono" style={{ fontWeight: 650 }}>{nFeitas}/{total}</span>
            </div>
            <Bar value={nFeitas / total} />
          </div>
        </div>
      </div>

      {UNIDADES.map((u) => {
        const feitasU = u.licoes.filter((l) => feitas[l.id]).length
        return (
          <section key={u.id} id={`u-${u.id}`}>
            <div
              className="unit-banner glass"
              style={{ '--uc': u.cor }}
            >
              <div className="row" style={{ gap: 16, position: 'relative' }}>
                <UnitIcon unidade={u} size={54} />
                <div>
                  <div className="unit-num">Unidade {u.numero} · {u.disciplinaNome}</div>
                  <h2>{u.nome}</h2>
                  <p className="muted" style={{ fontSize: 14, marginTop: 2 }}>{u.descricao}</p>
                </div>
              </div>
              <div style={{ position: 'relative', textAlign: 'right', flex: 'none' }}>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{feitasU}/{u.licoes.length}</div>
                <div className="muted" style={{ fontSize: 12 }}>lições</div>
              </div>
            </div>

            <ol className="rail">
              {u.licoes.map((l) => {
                const feito = feitas[l.id]
                const ehProx = prox && prox.id === l.id
                const st = feito ? 'done' : ehProx ? 'now' : 'idle'
                const freq = frequenciaLicao(l.id)
                return (
                  <li key={l.id} className={`stop ${st}`}>
                    <span className="stop-pin" aria-hidden="true">
                      {feito ? <Check /> : ehProx ? <Play weight="fill" /> : null}
                    </span>
                    <a href={`#/licao/${l.id}`} className="stop-card" aria-label={`${l.titulo}${feito ? ' (concluída)' : ''}`}>
                      <span className="stop-body">
                        {ehProx && <span className="stop-tag">{Object.keys(feitas).length ? 'Você está aqui' : 'Comece aqui'}</span>}
                        <b>{l.titulo}</b>
                        <small>
                          <span>{l.tempo} min</span>
                          {freq.vezes > 0 && (
                            <span className="hot"><Flame />{freq.vezes}× nas provas</span>
                          )}
                          {feito && (
                            <span className="stop-stars" aria-label={`${feito.estrelas} de 3 estrelas`}>
                              {[1, 2, 3].map((k) => <Star key={k} weight={k <= feito.estrelas ? 'fill' : 'regular'} className={k <= feito.estrelas ? 'on' : ''} />)}
                            </span>
                          )}
                        </small>
                      </span>
                      {ehProx ? <span className="btn btn-primary btn-sm">{Object.keys(feitas).length ? 'Iniciar' : 'Começar'}</span> : <ArrowRight className="stop-go" />}
                    </a>
                  </li>
                )
              })}
              <li className={`stop boss ${feitasU === u.licoes.length ? 'ready' : ''}`}>
                <span className="stop-pin" aria-hidden="true"><Trophy weight="duotone" /></span>
                <a href={`#/desafio/${u.id}`} className="stop-card" aria-label={`Desafio da unidade ${u.nome}`}>
                  <span className="stop-body">
                    <b>Desafio da unidade</b>
                    <small><span>Todas as questões de {u.nome}</span></small>
                  </span>
                  <ArrowRight className="stop-go" />
                </a>
              </li>
            </ol>
          </section>
        )
      })}
    </div>
  )
}
