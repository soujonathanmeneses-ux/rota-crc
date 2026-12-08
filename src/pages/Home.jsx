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

  const novidade = NOVIDADES[0] && (state.vistoNovidades || '') < NOVIDADES[0].data
  const faltam = LICOES.length - nFeitas
  const ctaTxt = contRetomar ? 'Continuar lição' : cont && feitas[cont.id] && !licaoAprovada(state, cont.id) ? 'Refazer o quiz' : nFeitas ? 'Iniciar lição' : 'Começar a trilha'

  // Início enxuto: o resto mora nos menus. A parte de baixo da tela fica livre para o fundo,
  // onde o seu personagem caminha rumo ao CRC.
  return (
    <div className="page home-clean">
      <header className="hc-topo">
        <span className="hc-oi">{saudacao()}{nome ? `, ${nome}` : ''}</span>
        <h1>
          {dias > 0 ? <>Prova em <span className="grad-text">{dias}</span> dia{dias > 1 ? 's' : ''}</> : dias === 0 ? <>A prova é <span className="grad-text">hoje</span></> : <>Defina sua prova-alvo</>}
        </h1>
        <div className="hc-meta">
          <span><b className="mono">{nFeitas}</b> de {LICOES.length} lições</span>
          <span><Flame /> <b className="mono">{state.streak.atual}</b> dias seguidos</span>
          {tentativas > 0 && <span><Target /> <b className="mono">{pct(certas / tentativas)}</b> de acerto</span>}
        </div>
        <div className="bar route-bar hc-bar"><span style={{ width: `${Math.max(2, pctTrilha * 100)}%`, background: 'var(--grad-brand)' }} /></div>
      </header>

      {cont && contU ? (
        <a href={`#/licao/${cont.id}`} className="glass hc-next hover-lift">
          <UnitIcon unidade={contU} size={44} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow">{contRetomar ? 'Continue de onde parou' : 'Próxima parada'} · Unidade {contU.numero}</div>
            <div className="hc-titulo">{cont.titulo}</div>
          </div>
          <span className="btn btn-primary hc-cta">{ctaTxt} <ArrowRight /></span>
        </a>
      ) : passo?.tipo === 'desafio' ? (
        <a href={`#/desafio/${passo.unidade.id}`} className="glass hc-next hover-lift">
          <UnitIcon unidade={passo.unidade} size={44} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow">Fim da unidade {passo.unidade.numero}</div>
            <div className="hc-titulo">Desafio: {passo.unidade.nome}</div>
          </div>
          <span className="btn btn-primary hc-cta">Fazer o desafio <ArrowRight /></span>
        </a>
      ) : (
        <a href="#/simulado" className="glass hc-next hover-lift">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="eyebrow">Trilha concluída</div>
            <div className="hc-titulo">Agora é ritmo de prova</div>
          </div>
          <span className="btn btn-primary hc-cta">Fazer um simulado <ArrowRight /></span>
        </a>
      )}

      <div className="hc-atalhos">
        {devidos > 0 && <a href="#/revisao" className="hc-chip"><Layers /> {devidos} cartões para hoje</a>}
        {nErros > 0 && <a href="#/revisao/erros" className="hc-chip"><NotebookPen /> {nErros} erros para refazer</a>}
        {dias <= 21 && dias >= 0 && <a href="#/simulado" className="hc-chip"><Timer /> Reta final: simulado</a>}
        {novidade && <a href="#/novidades" className="hc-chip novo"><Megaphone /> Novidade no conteúdo</a>}
      </div>

      <div className="hc-palco" aria-label={`Faltam ${faltam} lições até o CRC`} />
    </div>
  )
}
