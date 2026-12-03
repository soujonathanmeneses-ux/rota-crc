import { ArrowRight, Layers, Timer, Flame, Target, CircleCheck, Clock, Calculator, FileText, ChartColumn, Sparkles, ListChecks, NotebookPen } from 'lucide-react'
import { useStore, hoje, ultimosDias } from '../lib/store.jsx'
import { LICOES, LICAO, UNIDADE, QUESTOES, CARDS, proximaLicao } from '../data/index.js'
import { PROVAS, mediaPorDisciplina } from '../data/exams.js'
import { Ring, UnitIcon } from '../components/ui.jsx'
import { saudacao, diasAte, pct } from '../lib/text.jsx'
import { edicaoLabel } from './Plan.jsx'

const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
export const horas = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`)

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
  const ult = state.ultimaLicao && LICAO[state.ultimaLicao]
  const contRetomar = !!(ult && !feitas[ult.id])
  const cont = contRetomar ? ult : prox
  const contU = cont ? UNIDADE[cont.unidade] : null
  const semana = ultimosDias(state.tempo, 7)
  const minSemana = semana.reduce((a, d) => a + d.min, 0)
  const maxDia = Math.max(30, ...semana.map((d) => d.min))
  const metaH = state.meta.horasSemana || 6
  const nErros = Object.values(state.respostas).filter((r) => r.ultima === false).length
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
            <Ring value={nFeitas / LICOES.length} size={150} stroke={12}>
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

      {dias <= 21 && dias >= 0 && (
        <div className="reta glass">
          <span className="reta-ic"><Flame /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontFamily: 'var(--font-display)', fontSize: 18 }}>Reta final: {dias === 0 ? 'é hoje!' : `${dias} dia${dias > 1 ? 's' : ''}`}</div>
            <div className="muted" style={{ fontSize: 14 }}>Agora é revisão: assuntos campeões, caderno de erros e um simulado por dia para pegar ritmo de prova.</div>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <a className="btn" href="#/revisao/erros">Meus erros</a>
            <a className="btn btn-primary" href="#/simulado">Simulado <ArrowRight /></a>
          </div>
        </div>
      )}

      <div className="grid home-split" style={{ marginTop: 18 }}>
        {cont && contU ? (
          <a href={`#/licao/${cont.id}`} className="glass card-lg cont-card hover-lift">
            <div className="eyebrow">{contRetomar ? 'Continue de onde parou' : 'Próxima lição da trilha'}</div>
            <div className="row" style={{ gap: 16, marginTop: 14, alignItems: 'flex-start' }}>
              <UnitIcon unidade={contU} size={56} />
              <div style={{ minWidth: 0 }}>
                <div className="muted" style={{ fontSize: 13 }}>Unidade {contU.numero} · {contU.nome}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 750, fontSize: 21, lineHeight: 1.2, marginTop: 2 }}>{cont.titulo}</div>
                <div className="muted" style={{ fontSize: 13.5, marginTop: 6 }}>{cont.tempo} min de leitura · {QUESTOES.filter((q) => q.licao === cont.id).length} questões</div>
              </div>
            </div>
            <div className="row between" style={{ marginTop: 18, gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div className="bar" style={{ height: 6 }}><span style={{ width: `${(contU.licoes.filter((x) => feitas[x.id]).length / contU.licoes.length) * 100}%`, background: contU.cor }} /></div>
                <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>{contU.licoes.filter((x) => feitas[x.id]).length} de {contU.licoes.length} lições da unidade</div>
              </div>
              <span className="btn btn-primary">{contRetomar ? 'Continuar' : 'Começar'} <ArrowRight /></span>
            </div>
          </a>
        ) : (
          <a href="#/simulado" className="glass card-lg cont-card hover-lift">
            <div className="eyebrow">Trilha concluída</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 750, fontSize: 22, marginTop: 10 }}>Agora é ritmo de prova</div>
            <p className="muted" style={{ marginTop: 6 }}>Faça simulados completos e limpe o caderno de erros.</p>
          </a>
        )}

        <section className="glass card-lg">
          <div className="row between" style={{ gap: 10 }}>
            <div>
              <div className="eyebrow">Sua semana</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, marginTop: 4 }} className="mono">{horas(minSemana)}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="muted" style={{ fontSize: 12.5 }}>Meta semanal</div>
              <div style={{ fontWeight: 700 }} className="mono">{metaH}h · {Math.min(100, Math.round((minSemana / (metaH * 60)) * 100))}%</div>
            </div>
          </div>
          <div className="week">
            {semana.map((d) => (
              <div key={d.key} className={`wk ${d.key === hoje() ? 'today' : ''}`}>
                <span className="wk-bar"><span style={{ height: `${Math.min(100, (d.min / maxDia) * 100)}%` }} /></span>
                <span className="wk-l">{DIAS[d.dia.getDay()]}</span>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 12.5 }}>Conta o tempo ativo em lições, questões, revisão e simulados.</p>
        </section>
      </div>

      <div className="grid g4 quick" style={{ marginTop: 16 }}>
        {[
          ['#/questoes', ListChecks, 'Questões', `${QUESTOES.length} no banco`, 'var(--accent-2)'],
          ['#/revisao', Layers, 'Flashcards', devidos ? `${devidos} para hoje` : 'Nada pendente', 'var(--ok)'],
          ['#/revisao/erros', NotebookPen, 'Caderno de erros', nErros ? `${nErros} para refazer` : 'Tudo limpo', 'var(--bad)'],
          ['#/simulado', Timer, 'Simulado', state.simulados.length ? `Último: ${state.simulados.at(-1).acertos}/${state.simulados.at(-1).total}` : 'Teste seu nível', 'var(--accent-text)'],
        ].map(([href, I, t, sub, c]) => (
          <a key={t} href={href} className="glass quick-card hover-lift">
            <span className="qc-ic" style={{ color: c, background: `color-mix(in srgb, ${c} 14%, transparent)` }}><I /></span>
            <span style={{ minWidth: 0 }}>
              <b>{t}</b>
              <span className="muted">{sub}</span>
            </span>
          </a>
        ))}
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
        <div className="eyebrow">Como é a prova</div>
        <h2 style={{ fontSize: 19, marginTop: 4 }}>Exame do CFC · banca FGV</h2>
        <div className="notice">
          <Sparkles />
          <p>Estudantes a partir do <strong>5º semestre</strong> já podem prestar o exame.</p>
        </div>
        <div className="facts">
          {[
            [FileText, 'var(--accent-3)', '50 questões', 'Alternativas A a D'],
            [Target, 'var(--accent)', '25 acertos', 'Nota para aprovar'],
            [Clock, 'var(--accent-2)', '4 horas', 'Das 10h às 14h'],
            [Calculator, 'var(--warn)', 'Calculadora', 'HP 12C ou FX-82'],
          ].map(([I, c, t, s]) => (
            <div className="fact" key={t}>
              <span className="fact-ic" style={{ color: c, background: `color-mix(in srgb, ${c} 14%, transparent)` }}><I /></span>
              <div><strong>{t}</strong><span>{s}</span></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
