import { Check, Star, Trophy, BookOpen, Flame, Play, Lock, RotateCcw } from '../components/icons.jsx'
import { useStore } from '../lib/store.jsx'
import { UNIDADES, LICOES } from '../data/index.js'
import TerrenoTrilha from '../components/TerrenoTrilha.jsx'
import { licaoLiberada, licaoAprovada, desafioLiberado, desafioAprovado, proximoPasso, NOTA_MINIMA } from '../lib/trava.js'
import { frequenciaLicao } from '../data/exams.js'
import { UnitIcon, Bar } from '../components/ui.jsx'


export default function Trail() {
  const { state } = useStore()
  const feitas = state.licoes
  const passo = proximoPasso(state)
  const prox = passo?.tipo === 'licao' ? passo.licao : null
  const total = LICOES.length
  const nFeitas = Object.keys(feitas).length
  let idx = 0
  const atualId = prox ? prox.id : passo?.tipo === 'desafio' ? `boss-${passo.unidade.id}` : null
  const kAtual = prox ? UNIDADES.findIndex((u) => u.licoes.some((l) => l.id === prox.id)) : passo?.tipo === 'desafio' ? UNIDADES.findIndex((u) => u.id === passo.unidade.id) : UNIDADES.length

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

      <div className="mapa-geral">
      {UNIDADES.map((u, k) => {
        const feitasU = u.licoes.filter((l) => feitas[l.id]).length
        const temAtual = u.licoes.some((l) => l.id === atualId) || atualId === `boss-${u.id}`
        const estado = temAtual ? 'atual' : k < kAtual ? 'feito' : 'futuro'
        return (
          <section key={u.id} id={`u-${u.id}`} className="trecho">
            <TerrenoTrilha indice={k} total={UNIDADES.length} avatar={state.avatar} atualId={temAtual ? atualId : null} estado={estado} />
            <i className="trilho-eixo" aria-hidden="true" />
            <header className="trecho-placa" style={{ '--uc': u.cor }}>
              <UnitIcon unidade={u} size={42} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="unit-num">Unidade {u.numero} · {u.disciplinaNome}{u.novidade && <span className="chip ok" style={{ marginLeft: 8, padding: '1px 8px', fontSize: 11 }}>Novo</span>}</div>
                <h2>{u.nome}</h2>
                <div className="placa-prog"><span style={{ width: `${(feitasU / u.licoes.length) * 100}%` }} /></div>
              </div>
              <b className="mono placa-n">{feitasU}/{u.licoes.length}</b>
            </header>

            {u.licoes.map((l) => {
              const off = Math.round(Math.sin(idx * 0.9) * 40)
              idx++
              const feito = feitas[l.id]
              const ehProx = prox && prox.id === l.id
              const aberta = licaoLiberada(state, l.id).ok
              const fraca = feito && !licaoAprovada(state, l.id)
              const freq = frequenciaLicao(l.id)
              return (
                <div className={`node-row ${ehProx ? 'eh-atual' : ''}`} key={l.id} style={{ '--off': off }}>
                  <a
                    href={`#/licao/${l.id}`}
                    data-id={l.id}
                    className={`node ${fraca ? `weak ${ehProx ? 'next' : ''}` : feito ? 'done' : ehProx ? 'next' : aberta ? 'idle' : 'idle locked'}`}
                    style={{ '--node-c': u.cor }}
                    aria-label={`${l.titulo}${feito ? ' (concluída)' : aberta ? '' : ' (bloqueada)'}`}
                  >
                    {fraca ? <RotateCcw weight="bold" /> : feito ? <Check strokeWidth={3} /> : ehProx ? <Play fill="currentColor" /> : aberta ? <BookOpen /> : <Lock />}
                  </a>
                  <a href={`#/licao/${l.id}`} className={`node-label ${aberta || feito ? '' : 'trancada'}`} tabIndex={-1}>
                    {ehProx && <span className="etapa">{fraca ? 'Refazer' : nFeitas ? 'Você está aqui' : 'Comece aqui'}</span>}
                    <span className="nl-titulo">{l.titulo}</span>
                    <small>
                      {feito && (
                        <span className="stars" aria-label={`${feito.estrelas} estrelas`}>
                          {[1, 2, 3].map((st) => (
                            <Star key={st} fill={st <= feito.estrelas ? 'var(--warn)' : 'none'} style={{ color: st <= feito.estrelas ? 'var(--warn)' : 'var(--line-strong)' }} />
                          ))}
                        </span>
                      )}
                      <span>{l.tempo} min</span>
                      {freq.vezes > 0 && (
                        <span style={{ color: 'var(--warn)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                          <Flame style={{ width: 12, height: 12 }} />
                          {freq.vezes}× nas provas
                        </span>
                      )}
                    </small>
                  </a>
                </div>
              )
            })}
            {(() => {
              const off = Math.round(Math.sin(idx * 0.9) * 40)
              idx++
              const ok = desafioAprovado(state, u.id)
              const livre = desafioLiberado(state, u.id).ok
              const atual = passo?.tipo === 'desafio' && passo.unidade.id === u.id
              const melhor = state.desafios?.[u.id]?.melhor
              return (
                <div className={`node-row boss-row ${atual ? 'eh-atual' : ''}`} style={{ '--off': off }}>
                  <a href={`#/desafio/${u.id}`} data-id={`boss-${u.id}`} className={`node boss ${ok ? 'done' : atual ? 'next' : livre ? '' : 'idle locked'}`} style={{ '--node-c': ok ? 'var(--warn)' : u.cor }} aria-label={`Desafio da unidade ${u.nome}${livre ? '' : ' (bloqueado)'}`}>
                    {livre ? <Trophy /> : <Lock />}
                  </a>
                  <a href={`#/desafio/${u.id}`} className={`node-label ${livre ? '' : 'trancada'}`} tabIndex={-1}>
                    {atual && <span className="etapa">Você está aqui</span>}
                    <span className="nl-titulo">Desafio da unidade</span>
                    <small><span>{ok ? `Aprovado · melhor ${Math.round(melhor * 100)}%` : typeof melhor === 'number' ? `Melhor ${Math.round(melhor * 100)}% · precisa de ${Math.round(NOTA_MINIMA * 100)}%` : livre ? `Passe com ${Math.round(NOTA_MINIMA * 100)}% para abrir a próxima unidade` : 'Abre ao concluir todas as lições'}</span></small>
                  </a>
                </div>
              )
            })()}
          </section>
        )
      })}
      </div>

      <section className="cume glass">
        <svg viewBox="0 0 120 80" aria-hidden="true"><path d="M0 80 L44 22 L58 38 L72 14 L120 80Z" fill="var(--bg-2)"/><path d="M60 35 L72 14 L84 31 L77 28 L71 34 L65 29Z" fill="#fff" opacity=".85"/><line x1="72" y1="14" x2="72" y2="-2" stroke="var(--text)" stroke-width="1.6"/><path d="M72 -2 L92 3 L72 8Z" fill="#ffc53d"/></svg>
        <div><b>Cume: CRC</b><p className="muted">O fim da trilha é a aprovação no Exame de Suficiência e o seu registro.</p></div>
      </section>
    </div>
  )
}
