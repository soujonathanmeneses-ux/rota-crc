import { useRef } from 'react'
import { HeroSeal } from '../components/ui.jsx'
import SyncCard from '../components/SyncCard.jsx'
import { CalendarDays, Download, Upload, Trash2, Sun, Moon, Monitor, CircleCheck, BookOpen, Timer, Layers, Flag } from '../components/icons.jsx'
import { useStore, STORAGE_KEY } from '../lib/store.jsx'
import { LICOES, UNIDADE } from '../data/index.js'
import { diasAte } from '../lib/text.jsx'

import { EDICOES as LISTA, notaEdicao } from '../data/edicoes.js'

export const EDICOES = [...LISTA.map((e) => ({ ...e, nota: notaEdicao(e) })), { id: 'custom', label: 'Data personalizada', data: null, nota: '' }]

export function edicaoLabel(meta) {
  const e = EDICOES.find((x) => x.id === meta.edicao)
  const dt = new Date(meta.data + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
  if (!e || e.id === 'custom') return dt
  return `${e.label} (${dt}${e.oficial ? '' : ', data estimada'})`
}

export default function Plan({ codigoLink }) {
  const { state, dispatch, avisar, sync } = useStore()
  const arquivo = useRef(null)
  const dias = diasAte(state.meta.data)
  // semanas que faltam (fracionadas, para não perder dias), mínimo de 1
  const semanas = Math.max(1, dias / 7)
  const restantes = LICOES.filter((l) => !state.licoes[l.id])
  // com tempo sobrando, 60% das semanas vão para a trilha e o resto para revisão e simulados;
  // com menos de 4 semanas, a trilha usa o tempo todo
  const semanasTrilha = semanas >= 4 ? semanas * 0.6 : semanas
  const porSemana = restantes.length ? Math.max(1, Math.ceil(restantes.length / semanasTrilha)) : 0
  // cada lição: tempo de leitura + ~10 min para as 5 questões
  const minLicao = restantes.length ? restantes.reduce((s, l) => s + l.tempo + 10, 0) / restantes.length : 0
  const minLicoesSemana = Math.round(porSemana * minLicao)
  const diasSem = state.meta.diasSemana || 5
  const metaMin = (state.meta.horasSemana || 6) * 60
  // o tempo por dia vem da meta de horas; as lições ocupam uma parte, o resto é revisão e questões
  const porDia = Math.round(metaMin / diasSem)
  const licoesDia = Math.round(minLicoesSemana / diasSem)
  const revisaoDia = Math.max(0, porDia - licoesDia)
  const faltaTempo = minLicoesSemana > metaMin
  const horasNecessarias = Math.ceil(minLicoesSemana / 60)
  const fmtMin = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}` : `${m} min`)

  const blocos = []
  for (let w = 0; w < Math.min(8, Math.ceil(restantes.length / porSemana)); w++) {
    blocos.push(restantes.slice(w * porSemana, (w + 1) * porSemana))
  }
  const inicioSemana = (w) => {
    const d = new Date()
    d.setDate(d.getDate() + w * 7)
    return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  }

  const fase1 = new Date(Date.now() + semanasTrilha * 7 * 86400000)
  const fase3 = new Date(new Date(state.meta.data + 'T12:00:00').getTime() - 6 * 7 * 86400000)

  function exportar() {
    const blob = new Blob([localStorage.getItem(STORAGE_KEY) || '{}'], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `rota-crc-progresso-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }
  function importar(e) {
    const f = e.target.files?.[0]
    if (!f) return
    f.text().then((t) => {
      try {
        const est = JSON.parse(t)
        if (typeof est !== 'object' || !est.licoes) throw new Error()
        dispatch({ type: 'importar', estado: est })
        avisar('Progresso importado com sucesso')
      } catch {
        avisar('Arquivo inválido')
      }
    })
    e.target.value = ''
  }

  return (
    <div className="page">
      <section className="hero glass">
        <HeroSeal />
        <span className="eyebrow">Plano de estudos</span>
        <h1 style={{ marginTop: 6 }}>Seu cronograma até a prova</h1>
        <p className="muted" style={{ marginTop: 8, maxWidth: 640 }}>
          Escolha a edição em que vai prestar o exame e quantos dias por semana quer estudar — o plano se recalcula sozinho.
        </p>
        <div className="grid g4" style={{ marginTop: 22 }}>
          <div className="stack" style={{ gap: 6 }}>
            <label className="eyebrow" htmlFor="ed">Prova-alvo</label>
            <select id="ed" value={state.meta.edicao} onChange={(e) => {
              const ed = EDICOES.find((x) => x.id === e.target.value)
              dispatch({ type: 'meta', meta: { edicao: ed.id, data: ed.data || state.meta.data } })
            }}>
              {EDICOES.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
            </select>
            <span className="muted" style={{ fontSize: 12.5 }}>{EDICOES.find((x) => x.id === state.meta.edicao)?.nota}</span>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <label className="eyebrow" htmlFor="dt">Data da prova</label>
            <input id="dt" type="date" value={state.meta.data} onChange={(e) => e.target.value && dispatch({ type: 'meta', meta: { data: e.target.value, edicao: 'custom' } })} />
            <span className="muted" style={{ fontSize: 12.5 }}>Ajuste quando o CFC publicar o edital.</span>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <label className="eyebrow" htmlFor="ds">Dias de estudo por semana</label>
            <select id="ds" value={state.meta.diasSemana} onChange={(e) => dispatch({ type: 'meta', meta: { diasSemana: Number(e.target.value) } })}>
              {[2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} dias</option>)}
            </select>
          </div>
          <div className="stack" style={{ gap: 6 }}>
            <label className="eyebrow" htmlFor="hs">Meta de horas por semana</label>
            <select id="hs" value={state.meta.horasSemana || 6} onChange={(e) => dispatch({ type: 'meta', meta: { horasSemana: Number(e.target.value) } })}>
              {[2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((n) => <option key={n} value={n}>{n} horas</option>)}
            </select>
          </div>
        </div>
      </section>

      <div className="grid g4" style={{ marginTop: 18 }}>
        <div className="glass card kpi"><b className="mono">{dias}</b><span>dias até a prova</span></div>
        <div className="glass card kpi"><b className="mono">{restantes.length}</b><span>lições restantes</span></div>
        <div className="glass card kpi"><b className="mono">{porSemana}</b><span>lições por semana</span></div>
        <div className="glass card kpi"><b className="mono">~{fmtMin(porDia)}</b><span>por dia de estudo ({state.meta.horasSemana || 6}h em {diasSem} dias)</span></div>
      </div>

      <div className={`glass card plan-split ${faltaTempo ? 'warn' : ''}`} style={{ marginTop: 12 }}>
        {faltaTempo ? (
          <p>
            <b>Sua meta não cabe na trilha.</b> Para fazer {porSemana} lições por semana são necessárias cerca de <b>{horasNecessarias}h semanais</b>, e a sua meta é de {state.meta.horasSemana || 6}h. Aumente a meta de horas, estude mais dias ou escolha uma edição posterior.
          </p>
        ) : (
          <p>
            Em cada dia de estudo: <b>~{fmtMin(licoesDia)}</b> para as lições da trilha ({porSemana} por semana, ~{Math.round(minLicao)} min cada, contando as 5 questões) e <b>~{fmtMin(revisaoDia)}</b> para flashcards, caderno de erros, banco de questões e simulados.
          </p>
        )}
      </div>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 16 }}>As três fases</div>
        <div className="timeline" style={{ gridAutoColumns: 'minmax(200px,1fr)' }}>
          <div className="tl-item" style={{ '--uc': 'var(--accent-3)' }}><b><BookOpen style={{ width: 15, verticalAlign: -2 }} /> Base — até {fase1.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}</b><span>Toda a trilha, na ordem recomendada: {porSemana} {porSemana === 1 ? 'lição' : 'lições'} por semana + revisão dos cartões.</span></div>
          <div className="tl-item" style={{ '--uc': 'var(--accent-2)' }}><b><Layers style={{ width: 15, verticalAlign: -2 }} /> Consolidação</b><span>Desafios de unidade, caderno de erros e um simulado de 25 questões a cada 15 dias.</span></div>
          <div className="tl-item" style={{ '--uc': 'var(--accent)' }}><b><Timer style={{ width: 15, verticalAlign: -2 }} /> Reta final — desde {fase3.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}</b><span>Um simulado completo de 4h por semana, revisão das pegadinhas e foco nas disciplinas mais fracas.</span></div>
          <div className="tl-item" style={{ '--uc': 'var(--warn)' }}><b><Flag style={{ width: 15, verticalAlign: -2 }} /> Dia da prova</b><span>{edicaoLabel(state.meta)}. Leve HP 12C ou Casio FX-82 e documento original com foto.</span></div>
        </div>
      </section>

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="row between" style={{ marginBottom: 14 }}>
          <div>
            <div className="eyebrow">Próximas semanas</div>
            <h2 style={{ fontSize: 19, marginTop: 4 }}>O que estudar em cada semana</h2>
          </div>
          <CalendarDays style={{ color: 'var(--muted)' }} />
        </div>
        {blocos.length ? (
          <div className="grid g2">
            {blocos.map((b, w) => (
              <div key={w} className="glass card" style={{ background: 'var(--glass-soft)' }}>
                <div className="row between" style={{ marginBottom: 10 }}>
                  <strong>Semana {w + 1}</strong>
                  <span className="muted" style={{ fontSize: 13 }}>a partir de {inicioSemana(w)}</span>
                </div>
                <div className="stack" style={{ gap: 6 }}>
                  {b.map((l) => {
                    const u = UNIDADE[l.unidade]
                    return (
                      <a key={l.id} href={`#/licao/${l.id}`} className="row" style={{ gap: 10, fontSize: 14 }}>
                        <span className="dot" style={{ background: u.cor }} />
                        <span style={{ flex: 1 }}>{l.titulo}</span>
                        <span className="muted mono" style={{ fontSize: 12 }}>{l.tempo}′</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty"><CircleCheck /><p>Trilha concluída! Agora é simulado, revisão e caderno de erros até a prova.</p></div>
        )}
      </section>

      <SyncCard codigoLink={codigoLink} />

      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 14 }}>Ajustes</div>
        <div className="grid g2">
          <div className="stack" style={{ gap: 8 }}>
            <label className="eyebrow" htmlFor="nome">Como te chamamos</label>
            <input id="nome" type="text" value={state.nome ?? 'Jonathan'} onChange={(e) => dispatch({ type: 'nome', nome: e.target.value })} placeholder="Seu nome" />
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <span className="eyebrow">Aparência</span>
            <div className="seg">
              <button className={state.tema === 'dark' ? 'on' : ''} onClick={() => dispatch({ type: 'tema', tema: 'dark' })}><Moon style={{ width: 15, verticalAlign: -3 }} /> Escuro</button>
              <button className={state.tema === 'light' ? 'on' : ''} onClick={() => dispatch({ type: 'tema', tema: 'light' })}><Sun style={{ width: 15, verticalAlign: -3 }} /> Claro</button>
              <button className={state.tema === 'system' ? 'on' : ''} onClick={() => dispatch({ type: 'tema', tema: 'system' })}><Monitor style={{ width: 15, verticalAlign: -3 }} /> Sistema</button>
            </div>
          </div>
        </div>
        <div className="row wrap" style={{ gap: 10, marginTop: 20 }}>
          <button className="btn" onClick={exportar}><Download /> Exportar progresso</button>
          <button className="btn" onClick={() => arquivo.current?.click()}><Upload /> Importar progresso</button>
          <input ref={arquivo} type="file" accept="application/json" hidden onChange={importar} />
          <button className="btn btn-ghost" style={{ color: 'var(--bad)' }} onClick={() => { if (window.confirm(sync.codigo ? 'Apagar todo o progresso? Isso zera também os outros aparelhos sincronizados e não pode ser desfeito.' : 'Apagar todo o progresso? Isso não pode ser desfeito.')) { dispatch({ type: 'resetar' }); try { localStorage.removeItem('rotacrc:sim') } catch { /* ok */ } avisar('Progresso apagado') } }}><Trash2 /> Apagar progresso</button>
        </div>
        <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>
          Seu progresso fica salvo neste navegador. O arquivo exportado serve de cópia de segurança.
        </p>
      </section>
    </div>
  )
}
