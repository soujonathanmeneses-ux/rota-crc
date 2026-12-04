import { ArrowRight, Layers, Timer, Flame, Target, CircleCheck, Clock, Calculator, FileText, ChartColumn, Sparkles, ListChecks, NotebookPen, Megaphone } from '../components/icons.jsx'
import { useStore, hoje, ultimosDias } from '../lib/store.jsx'
import { LICOES, LICAO, UNIDADE, QUESTOES, CARDS } from '../data/index.js'
import { proximoPasso, licaoLiberada, licaoAprovada } from '../lib/trava.js'
import { NOVIDADES } from '../data/novidades.js'
import { PROVAS, mediaPorDisciplina } from '../data/exams.js'
import { HeroSeal, UnitIcon } from '../components/ui.jsx'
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
  const passo = proximoPasso(state)
  const prox = passo?.tipo === 'licao' ? passo.licao : null
  const unid = prox ? UNIDADE[prox.unidade] : null
  const resp = Object.values(state.respostas)
  const certas = resp.reduce((s, r) => s + r.certas, 0)
  const tentativas = resp.reduce((s, r) => s + r.certas + r.erradas, 0)
  const agora = Date.now()
  const devidos = CARDS.filter((c) => state.cards[c.id] && state.cards[c.id].proxima <= agora).length
  const dias = diasAte(state.meta.data)
  const ult = state.ultimaLicao && LICAO[state.ultimaLicao]
  const contRetomar = !!(ult && !feitas[ult.id] && licaoLiberada(state, ult.id).ok)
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

  const pctTrilha = nFeitas / LICOES.length
  const kpis = [
    [tentativas ? pct(certas / tentativas) : '—', 'de acerto geral', Target],
    [tentativas, 'questões respondidas', ListChecks],
    [state.streak.atual, `dias seguidos · recorde ${state.streak.melhor}`, Flame],
    [`${nFeitas}/${LICOES.length}`, 'lições concluídas', CircleCheck],
  ]

  return (
    <div className="page">
      <section className="hero glass cockpit">
        <HeroSeal />
        <div className="ck-main">
          <span className="eyebrow">{saudacao()}{nome ? `, ${nome}` : ''}</span>
          <h1>
            {dias > 0 ? <>Prova em <span className="countdown grad-text">{dias}</span> dia{dias > 1 ? 's' : ''}</> : dias === 0 ? <>A prova é <span className="grad-text">hoje</span></> : <>Defina sua <span className="grad-text">prova-alvo</span></>}
          </h1>
          <p className="muted ck-sub">{edicaoLabel(state.meta)} · {estudouHoje ? 'presença de hoje marcada' : 'uma lição mantém a sequência'}</p>
          <div className="ck-progress">
            <div className="row between" style={{ gap: 10 }}>
              <span>Sua rota está <b className="mono">{Math.round(pctTrilha * 100)}%</b> concluída</span>
              <span className="mono muted">{nFeitas}/{LICOES.length}</span>
            </div>
            <div className="bar route-bar"><span style={{ width: `${Math.max(2, pctTrilha * 100)}%`, background: 'var(--grad-brand)' }} /></div>
          </div>
        </div>

        {cont && contU ? (
          <div className="ck-next">
            <div className="eyebrow">{contRetomar ? 'Continue de onde parou' : 'Próxima parada'} · Unidade {contU.numero}</div>
            <div className="row" style={{ gap: 14, alignItems: 'flex-start', marginTop: 10 }}>
              <UnitIcon unidade={contU} size={46} />
              <div style={{ minWidth: 0 }}>
                <div className="ck-title">{cont.titulo}</div>
                <div className="muted" style={{ fontSize: 13.5, marginTop: 4 }}>{contU.nome} · {cont.tempo} min · {QUESTOES.filter((q) => q.licao === cont.id).length} questões</div>
              </div>
            </div>
            <a href={`#/licao/${cont.id}`} className="btn btn-primary btn-lg btn-block" style={{ marginTop: 16 }}>
              {contRetomar ? 'Continuar lição' : feitas[cont.id] && !licaoAprovada(state, cont.id) ? 'Refazer o quiz' : nFeitas ? 'Iniciar lição' : 'Começar a trilha'} <ArrowRight />
            </a>
          </div>
        ) : passo?.tipo === 'desafio' ? (
          <div className="ck-next">
            <div className="eyebrow">Fim da unidade {passo.unidade.numero} · desafio liberado</div>
            <div className="row" style={{ gap: 14, alignItems: 'flex-start', marginTop: 10 }}>
              <UnitIcon unidade={passo.unidade} size={46} />
              <div style={{ minWidth: 0 }}>
                <div className="ck-title">Desafio: {passo.unidade.nome}</div>
                <div className="muted" style={{ fontSize: 13.5, marginTop: 4 }}>10 questões ou mais, de todas as lições · passe com 60% para abrir a próxima unidade</div>
              </div>
            </div>
            <a href={`#/desafio/${passo.unidade.id}`} className="btn btn-primary btn-lg btn-block" style={{ marginTop: 16 }}>Fazer o desafio <ArrowRight /></a>
          </div>
        ) : (
          <div className="ck-next">
            <div className="eyebrow">Trilha concluída</div>
            <div className="ck-title" style={{ marginTop: 8 }}>Agora é ritmo de prova</div>
            <p className="muted" style={{ marginTop: 4, fontSize: 14 }}>Faça simulados completos e limpe o caderno de erros.</p>
            <a href="#/simulado" className="btn btn-primary btn-lg btn-block" style={{ marginTop: 16 }}>Fazer um simulado <ArrowRight /></a>
          </div>
        )}
      </section>

      <div className="kpi-strip">
        {kpis.map(([v, l, I]) => (
          <div key={l} className="glass kpi-card">
            <I className="kpi-ic" />
            <b className="mono">{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>

      {NOVIDADES[0] && (state.vistoNovidades || '') < NOVIDADES[0].data && (
        <a href="#/novidades" className="glass nov-banner hover-lift">
          <span className="nov-ic"><Megaphone weight="duotone" /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow" style={{ color: 'var(--accent-text)' }}>Atualização do conteúdo</div>
            <b style={{ display: 'block', marginTop: 2 }}>{NOVIDADES[0].titulo}</b>
          </div>
          <ArrowRight style={{ width: 18, color: 'var(--muted)', flex: 'none' }} />
        </a>
      )}

      {dias <= 21 && dias >= 0 && (
        <div className="reta glass">
          <span className="reta-ic"><Flame /></span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 650, fontFamily: 'var(--font-display)', fontSize: 17 }}>Reta final: {dias === 0 ? 'é hoje!' : `${dias} dia${dias > 1 ? 's' : ''}`}</div>
            <div className="muted" style={{ fontSize: 14 }}>Agora é revisão: assuntos campeões, caderno de erros e um simulado por dia para pegar ritmo de prova.</div>
          </div>
          <div className="row wrap" style={{ gap: 8 }}>
            <a className="btn" href="#/revisao/erros">Meus erros</a>
            <a className="btn" href="#/simulado">Simulado <ArrowRight /></a>
          </div>
        </div>
      )}

      <div className="grid home-split" style={{ marginTop: 16 }}>
        <section className="glass card-lg">
          <div className="row between" style={{ gap: 10, alignItems: 'flex-end' }}>
            <div>
              <h2 style={{ fontSize: 18 }}>Sua semana</h2>
              <div className="muted" style={{ fontSize: 13.5, marginTop: 2 }}><b className="mono" style={{ color: 'var(--text)' }}>{horas(minSemana)}</b> de {metaH}h na meta</div>
            </div>
            <span className="chip mono">{Math.min(100, Math.round((minSemana / (metaH * 60)) * 100))}%</span>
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

      <div className="quick-grid">
        {[
          ['#/questoes', ListChecks, 'Questões', `${QUESTOES.length} no banco`],
          ['#/revisao', Layers, 'Flashcards', devidos ? `${devidos} para hoje` : 'Nada pendente'],
          ['#/revisao/erros', NotebookPen, 'Caderno de erros', nErros ? `${nErros} para refazer` : 'Tudo limpo'],
          ['#/simulado', Timer, 'Simulado', state.simulados.length ? `Último: ${state.simulados.at(-1).acertos}/${state.simulados.at(-1).total}` : 'Teste seu nível'],
        ].map(([href, I, t, sub]) => (
          <a key={t} href={href} className="glass quick-card hover-lift">
            <span className="qc-ic"><I weight="duotone" /></span>
            <span style={{ minWidth: 0 }}>
              <b>{t}</b>
              <span className="muted">{sub}</span>
            </span>
          </a>
        ))}
      </div>
      </div>

      <div className="grid g2" style={{ marginTop: 16 }}>
        <section className="glass card-lg">
          <div className="row between" style={{ marginBottom: 16 }}>
            <div>
              <h2 style={{ fontSize: 18 }}>O que mais cai</h2>
              <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>Média das 5 últimas provas</div>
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
          <h2 style={{ fontSize: 18 }}>Assuntos campeões</h2>
          <div className="muted" style={{ fontSize: 13, margin: '2px 0 14px' }}>Caíram em várias edições</div>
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
        <h2 style={{ fontSize: 18 }}>Como é a prova</h2>
        <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>Exame do CFC · banca FGV</div>
        <div className="notice">
          <Sparkles />
          <p>Estudantes a partir do <strong>5º semestre</strong> já podem prestar o exame.</p>
        </div>
        <div className="facts">
          {[
            [FileText, 'var(--text-2)', '50 questões', 'Alternativas A a D'],
            [Target, 'var(--accent-text)', '25 acertos', 'Nota para aprovar'],
            [Clock, 'var(--text-2)', '4 horas', 'Das 10h às 14h'],
            [Calculator, 'var(--text-2)', 'Calculadora', 'HP 12C ou FX-82'],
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
