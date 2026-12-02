import { ArrowRight, Layers, Timer, Flame, Target, CircleCheck, Clock, Calculator, FileText, ChartColumn, Sparkles } from 'lucide-react'
import { useStore, hoje } from '../lib/store.jsx'
import { LICOES, LICAO, UNIDADE, QUESTOES, CARDS, proximaLicao } from '../data/index.js'
import { PROVAS, mediaPorDisciplina } from '../data/exams.js'
import { Ring, UnitIcon } from '../components/ui.jsx'
import { saudacao, diasAte, pct } from '../lib/text.jsx'
import { edicaoLabel } from './Plan.jsx'

export function assuntosCampeoes(n = 10) {
  const cont = {}
  PROVAS.forEach((p) => p.q.forEach(([, , , l]) => (cont[l] = (cont[l] || 0) + 1)))
  return Object.entries(cont)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([id, vezes]) => ({ licao: LICAO[id], vezes }))
}

export default function Home() {
  const { state } = useStore()
  const feitas = state.licoes
  const nFeitas = Object.keys(feitas).length
  const prox = proximaLicao(feitas)
  const unid = prox ? UNIDADE[prox.unidade] : null
  const resp = Object.values(state.respostas)
  const certas = resp.reduce((s, r) => s + r.certas, 0)
  const tentativas = resp.reduce((s, r) => s + r.certas + r.erradas, 0)
  const agora = Date.now()
  const devidos = CARDS.filter((c) => state.cards[c.id] && state.cards[c.id].proxima <= agora).length
  const dias = diasAte(state.meta.data)
  const media = mediaPorDisciplina()
  const campeoes = assuntosCampeoes(8)
  const estudouHoje = state.streak.ultimoDia === hoje()
  const nome = state.nome ?? 'Jonathan'

  return (
    <div className="page">
      <section className="hero glass">
        <div className="row between wrap gap-l" style={{ alignItems: 'center' }}>
          <div className="stack" style={{ gap: 14, flex: '1 1 380px' }}>
            <span className="eyebrow">{saudacao()}{nome ? `, ${nome}` : ''}</span>
            <h1>
              Faltam <span className="countdown grad-text">{dias}</span> dias
            </h1>
            <p className="muted" style={{ maxWidth: 520 }}>
              até a sua prova-alvo: <strong>{edicaoLabel(state.meta)}</strong>. Cada lição concluída é um passo a menos. Hoje,{' '}
              {estudouHoje ? 'você já marcou presença — bora manter o ritmo.' : 'uma lição já mantém sua sequência viva.'}
            </p>
            <div className="row wrap" style={{ gap: 10, marginTop: 6 }}>
              {prox ? (
                <a href={`#/licao/${prox.id}`} className="btn btn-primary btn-lg">
                  {nFeitas ? 'Continuar a trilha' : 'Começar agora'} <ArrowRight />
                </a>
              ) : (
                <a href="#/simulado" className="btn btn-primary btn-lg">Fazer um simulado <ArrowRight /></a>
              )}
              <a href="#/plano" className="btn btn-lg">Ajustar meu plano</a>
            </div>
          </div>
          <div className="row gap-l wrap" style={{ alignItems: 'center' }}>
            <Ring value={nFeitas / LICOES.length} size={150} stroke={12} gradient>
              <div>
                <div className="mono" style={{ fontSize: 30, fontWeight: 700 }}>{Math.round((nFeitas / LICOES.length) * 100)}%</div>
                <div className="muted" style={{ fontSize: 12 }}>da trilha</div>
              </div>
            </Ring>
          </div>
        </div>
        <div className="grid g4" style={{ marginTop: 26 }}>
          <div className="kpi"><b className="mono">{nFeitas}<span className="muted" style={{ fontSize: 15 }}>/{LICOES.length}</span></b><span>lições concluídas</span></div>
          <div className="kpi"><b className="mono">{tentativas}</b><span>questões respondidas</span></div>
          <div className="kpi"><b className="mono">{tentativas ? pct(certas / tentativas) : '—'}</b><span>de acerto geral</span></div>
          <div className="kpi"><b className="mono" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Flame style={{ width: 22, color: 'var(--warn)' }} />{state.streak.atual}</b><span>dias seguidos (recorde {state.streak.melhor})</span></div>
        </div>
      </section>

      <div className="grid g3" style={{ marginTop: 18 }}>
        {prox && unid && (
          <a href={`#/licao/${prox.id}`} className="continue glass hover-lift">
            <span className="stripe" style={{ background: unid.cor }} />
            <UnitIcon unidade={unid} />
            <div style={{ minWidth: 0 }}>
              <div className="eyebrow">Próxima lição · {unid.nome}</div>
              <div style={{ fontWeight: 650, fontSize: 16, marginTop: 2 }}>{prox.titulo}</div>
              <div className="muted" style={{ fontSize: 13 }}>{prox.tempo} min · {prox.questoes.length} questões</div>
            </div>
          </a>
        )}
        <a href="#/revisao" className="continue glass hover-lift">
          <span className="stripe" style={{ background: 'var(--accent-2)' }} />
          <div className="unit-icon" style={{ background: 'linear-gradient(135deg,var(--accent-2),#3b2a99)' }}><Layers style={{ color: '#fff' }} /></div>
          <div>
            <div className="eyebrow">Revisão espaçada</div>
            <div style={{ fontWeight: 650, fontSize: 16, marginTop: 2 }}>{devidos ? `${devidos} cartões para hoje` : 'Nada pendente hoje'}</div>
            <div className="muted" style={{ fontSize: 13 }}>{CARDS.length} flashcards no total</div>
          </div>
        </a>
        <a href="#/simulado" className="continue glass hover-lift">
          <span className="stripe" style={{ background: 'var(--accent)' }} />
          <div className="unit-icon" style={{ background: 'linear-gradient(135deg,var(--accent),#0a6b4f)' }}><Timer style={{ color: '#fff' }} /></div>
          <div>
            <div className="eyebrow">Simulado estilo FGV</div>
            <div style={{ fontWeight: 650, fontSize: 16, marginTop: 2 }}>{state.simulados.length ? `Último: ${state.simulados.at(-1).acertos}/${state.simulados.at(-1).total}` : 'Teste seu nível'}</div>
            <div className="muted" style={{ fontSize: 13 }}>{QUESTOES.length} questões no banco</div>
          </div>
        </a>
      </div>

      <div className="grid g2" style={{ marginTop: 18 }}>
        <section className="glass card-lg">
          <div className="row between" style={{ marginBottom: 16 }}>
            <div>
              <div className="eyebrow">Raio-x · média das 5 últimas provas</div>
              <h2 style={{ fontSize: 19, marginTop: 4 }}>O que mais cai</h2>
            </div>
            <a href="#/provas" className="btn btn-ghost"><ChartColumn /> Ver tudo</a>
          </div>
          <div className="stack" style={{ gap: 10 }}>
            {media.slice(0, 8).map((d) => (
              <div className="hbar" key={d.id}>
                <span style={{ color: 'var(--text-2)' }}>{d.curto}</span>
                <div className="track"><span style={{ width: `${(d.media / 17.2) * 100}%`, background: d.cor }} /></div>
                <span className="mono" style={{ textAlign: 'right', fontWeight: 650 }}>{d.media.toFixed(1)}</span>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>
            Questões por prova (de 50). Contabilidade Geral sozinha vale cerca de um terço da nota.
          </p>
        </section>

        <section className="glass card-lg">
          <div className="eyebrow">Caiu em várias edições</div>
          <h2 style={{ fontSize: 19, margin: '4px 0 16px' }}>Assuntos campeões</h2>
          <div className="stack" style={{ gap: 8 }}>
            {campeoes.map(({ licao, vezes }) => {
              const u = UNIDADE[licao.unidade]
              const ok = feitas[licao.id]
              return (
                <a key={licao.id} href={`#/licao/${licao.id}`} className="q-row" style={{ padding: '10px 12px' }}>
                  <span className="n" style={{ background: `color-mix(in srgb, ${u.cor} 18%, transparent)`, color: u.cor }}>{vezes}×</span>
                  <span style={{ fontWeight: 560, fontSize: 14.5 }}>{licao.titulo}</span>
                  {ok ? <CircleCheck style={{ width: 18, color: 'var(--ok)' }} /> : <ArrowRight style={{ width: 16, color: 'var(--muted)' }} />}
                </a>
              )
            })}
          </div>
        </section>
      </div>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="row between wrap" style={{ gap: 16 }}>
          <div>
            <div className="eyebrow">Como é a prova</div>
            <h2 style={{ fontSize: 19, marginTop: 4 }}>Exame de Suficiência CFC · banca FGV</h2>
          </div>
          <span className="chip ok"><Sparkles /> Estudante a partir do 5º semestre já pode prestar</span>
        </div>
        <div className="grid g4" style={{ marginTop: 18 }}>
          <div className="row" style={{ gap: 12 }}><FileText style={{ color: 'var(--accent-3)' }} /><div><strong>50 questões</strong><div className="muted" style={{ fontSize: 13 }}>4 alternativas (A–D)</div></div></div>
          <div className="row" style={{ gap: 12 }}><Target style={{ color: 'var(--accent)' }} /><div><strong>25 acertos</strong><div className="muted" style={{ fontSize: 13 }}>para ser aprovado</div></div></div>
          <div className="row" style={{ gap: 12 }}><Clock style={{ color: 'var(--accent-2)' }} /><div><strong>4 horas</strong><div className="muted" style={{ fontSize: 13 }}>das 10h às 14h</div></div></div>
          <div className="row" style={{ gap: 12 }}><Calculator style={{ color: 'var(--warn)' }} /><div><strong>Calculadora</strong><div className="muted" style={{ fontSize: 13 }}>HP 12C e Casio FX-82 permitidas</div></div></div>
        </div>
      </section>
    </div>
  )
}
