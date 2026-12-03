import { Lock, Check } from 'lucide-react'
import { useStore, nivel, NIVEIS } from '../lib/store.jsx'
import { LICOES, UNIDADES } from '../data/index.js'

export function conquistas(state) {
  const tentativas = Object.values(state.respostas).reduce((a, r) => a + r.certas + r.erradas, 0)
  const nLic = Object.keys(state.licoes).length
  const unidadesOk = UNIDADES.filter((u) => u.licoes.every((l) => state.licoes[l.id])).length
  const cardsVistos = Object.values(state.cards).filter((c) => c.caixa > 0 || c.proxima > Date.now()).length
  const memorizados = Object.values(state.cards).filter((c) => c.caixa >= 4).length
  const melhorSim = state.simulados.filter((s) => s.total >= 10).reduce((m, s) => Math.max(m, s.acertos / s.total), 0)
  const minutos = Object.values(state.tempo || {}).reduce((a, b) => a + b, 0)
  const seq = state.streak.melhor

  const g = (titulo, itens) => ({ titulo, itens })
  const c = (emoji, nome, desc, atual, alvo) => ({ emoji, nome, desc, atual: Math.min(atual, alvo), alvo, ok: atual >= alvo })

  return [
    g('Primeiros passos', [
      c('👣', 'Pé na estrada', 'Concluiu a primeira lição', nLic, 1),
      c('✏️', 'Primeira marcação', 'Respondeu a primeira questão', tentativas, 1),
      c('🃏', 'Cartão virado', 'Revisou o primeiro flashcard', cardsVistos, 1),
      c('⏱️', 'Ensaio geral', 'Terminou o primeiro simulado', state.simulados.length, 1),
    ]),
    g('Trilha', [
      c('🧱', 'Base firme', '10 lições concluídas', nLic, 10),
      c('🛣️', 'Meio do caminho', `${Math.round(LICOES.length / 2)} lições concluídas`, nLic, Math.round(LICOES.length / 2)),
      c('🏁', 'Trilha completa', `Todas as ${LICOES.length} lições`, nLic, LICOES.length),
      c('📦', 'Unidade fechada', 'Concluiu todas as lições de uma unidade', unidadesOk, 1),
      c('🗺️', 'Cinco unidades', 'Fechou 5 unidades inteiras', unidadesOk, 5),
    ]),
    g('Questões', [
      c('🎯', 'Aquecimento', '50 respostas', tentativas, 50),
      c('💯', 'Centena', '100 respostas', tentativas, 100),
      c('📚', 'Maratonista', '250 respostas', tentativas, 250),
      c('🏋️', 'Fôlego de prova', '500 respostas', tentativas, 500),
    ]),
    g('Simulados', [
      c('🥉', 'Linha de corte', 'Fez 50% num simulado (mín. 10 questões)', Math.round(melhorSim * 100), 50),
      c('🥈', 'Folga confortável', 'Fez 70% num simulado', Math.round(melhorSim * 100), 70),
      c('🥇', 'Gabaritando', 'Fez 90% num simulado', Math.round(melhorSim * 100), 90),
    ]),
    g('Constância', [
      c('🔥', 'Três em sequência', '3 dias seguidos estudando', seq, 3),
      c('📅', 'Semana cheia', '7 dias seguidos', seq, 7),
      c('🗓️', 'Quinzena de ferro', '15 dias seguidos', seq, 15),
      c('🏆', 'Hábito formado', '30 dias seguidos', seq, 30),
    ]),
    g('Tempo e memória', [
      c('⌛', '5 horas de estudo', 'Tempo ativo nas lições, questões e revisão', Math.floor(minutos / 60), 5),
      c('🕰️', '20 horas de estudo', 'Tempo ativo acumulado', Math.floor(minutos / 60), 20),
      c('🧠', 'Memória de elefante', '30 flashcards memorizados (caixa 4+)', memorizados, 30),
    ]),
  ]
}

const GANHOS = [
  ['✅', 'Questão certa', '+10 XP'],
  ['✍️', 'Questão errada (tentou!)', '+2 XP'],
  ['📖', 'Lição concluída pela 1ª vez', '+25 XP'],
  ['🔁', 'Refazer uma lição', '+5 XP'],
  ['🃏', 'Flashcard lembrado', '+3 XP'],
  ['🤔', 'Flashcard esquecido', '+1 XP'],
  ['⏱️', 'Simulado concluído', '+4 XP por acerto'],
]

export default function Conquistas() {
  const { state } = useStore()
  const lv = nivel(state.xp)
  const grupos = conquistas(state)
  const total = grupos.flatMap((g) => g.itens)
  const ganhas = total.filter((x) => x.ok).length

  return (
    <div className="page">
      <section className="hero glass">
        <div className="row wrap" style={{ gap: 22, alignItems: 'center' }}>
          <div className="lv-big">{lv.emoji}</div>
          <div style={{ flex: '1 1 280px', minWidth: 0 }}>
            <span className="eyebrow">Nível {lv.n} de {NIVEIS.length}</span>
            <h1 style={{ marginTop: 4 }}>{lv.nome}</h1>
            <div className="bar" style={{ marginTop: 14, height: 10, maxWidth: 520 }}>
              <span style={{ width: `${(lv.resto / lv.precisa) * 100}%`, background: 'var(--accent)' }} />
            </div>
            <p className="muted" style={{ marginTop: 8, fontSize: 14 }}>
              <strong className="mono">{state.xp} XP</strong>
              {lv.prox ? ` · faltam ${lv.precisa - lv.resto} XP para ${lv.prox.emoji} ${lv.prox.nome}` : ' · você chegou ao topo da carreira!'}
            </p>
          </div>
          <div className="grid g3" style={{ flex: '1 1 300px', gap: 12 }}>
            <div className="kpi"><b className="mono">{state.streak.atual}</b><span>dias seguidos</span></div>
            <div className="kpi"><b className="mono">{ganhas}/{total.length}</b><span>conquistas</span></div>
            <div className="kpi"><b className="mono">{Object.keys(state.licoes).length}</b><span>lições feitas</span></div>
          </div>
        </div>
      </section>

      <div className="section-head"><h2>A escada até o registro</h2></div>
      <div className="ladder">
        {NIVEIS.map((n, i) => {
          const st = i + 1 < lv.n ? 'done' : i + 1 === lv.n ? 'now' : 'next'
          return (
            <div key={n.nome} className={`rung ${st}`}>
              <span className="rung-emoji">{n.emoji}</span>
              <div style={{ minWidth: 0 }}>
                <div className="rung-n">N{i + 1}</div>
                <div className="rung-name">{n.nome}</div>
                <div className="muted mono" style={{ fontSize: 12 }}>{n.xp} XP</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid conq-layout" style={{ marginTop: 26, alignItems: 'start' }}>
        <div className="stack" style={{ gap: 22 }}>
          {grupos.map((g) => (
            <section key={g.titulo}>
              <div className="row between" style={{ marginBottom: 10 }}>
                <h3 style={{ fontSize: 17 }}>{g.titulo}</h3>
                <span className="chip mono">{g.itens.filter((x) => x.ok).length}/{g.itens.length}</span>
              </div>
              <div className="badges">
                {g.itens.map((x) => (
                  <div key={x.nome} className={`badge glass ${x.ok ? 'ok' : ''}`}>
                    <span className="badge-emoji">{x.ok ? x.emoji : <Lock />}</span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="row between" style={{ gap: 8 }}>
                        <b>{x.nome}</b>
                        {x.ok && <Check style={{ width: 16, color: 'var(--ok)', flex: 'none' }} />}
                      </div>
                      <div className="muted" style={{ fontSize: 12.5, lineHeight: 1.35 }}>{x.desc}</div>
                      {!x.ok && (
                        <div className="row" style={{ gap: 8, marginTop: 8 }}>
                          <div className="bar" style={{ flex: 1, height: 6 }}><span style={{ width: `${(x.atual / x.alvo) * 100}%`, background: 'var(--accent)' }} /></div>
                          <span className="mono muted" style={{ fontSize: 11.5 }}>{x.atual}/{x.alvo}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <aside className="glass card" style={{ position: 'sticky', top: 20 }}>
          <div className="eyebrow">Como ganhar XP</div>
          <p className="muted" style={{ fontSize: 13.5, margin: '6px 0 12px' }}>Todo estudo conta. XP nunca diminui.</p>
          <div className="stack" style={{ gap: 2 }}>
            {GANHOS.map(([e, t, v]) => (
              <div key={t} className="xp-row">
                <span>{e}</span>
                <span style={{ flex: 1 }}>{t}</span>
                <b className="mono" style={{ color: 'var(--accent-text)' }}>{v}</b>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
