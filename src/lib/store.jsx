import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback, useRef } from 'react'
import { SYNC_URL, lerCfg, salvarCfg, novoCodigo, puxar, enviar, enviarAoSair, mesclar } from './sync.js'

import { edicaoPadrao } from '../data/edicoes.js'

const KEY = 'rotacrc:v1'
const KEY_ANTIGA = 'suficiente:v1' // nome antigo do app: migra o progresso salvo
const DIA = 86400000
// Intervalos da revisão espaçada (caixas de Leitner), em dias
export const INTERVALOS = [0, 1, 3, 7, 16, 35]

export const hoje = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const inicial = {
  versao: 1,
  tema: 'dark',
  meta: { edicao: edicaoPadrao().id, data: edicaoPadrao().data, diasSemana: 5, horasSemana: 6 },
  licoes: {}, // id -> { estrelas, acertos, total, data }
  respostas: {}, // questaoId -> { certas, erradas, ultima: bool, quando }
  cards: {}, // cardId -> { caixa, proxima }
  xp: 0,
  streak: { atual: 0, melhor: 0, ultimoDia: null },
  dias: [], // dias com atividade (YYYY-MM-DD)
  simulados: [],
  ultimaLicao: null,
  tempo: {}, // YYYY-MM-DD -> minutos de estudo
  notas: {}, // licaoId -> texto
  treino: null, // sessão de questões em andamento
  desafios: {}, // unidadeId -> { melhor, ultima, data }
  zerado: 0, // quando o progresso foi apagado ou importado (vale para todos os aparelhos)
}

function carregar() {
  try {
    let raw = localStorage.getItem(KEY)
    if (!raw) {
      raw = localStorage.getItem(KEY_ANTIGA)
      if (raw) { localStorage.setItem(KEY, raw); localStorage.removeItem(KEY_ANTIGA) }
    }
    if (!raw) return inicial
    const s = JSON.parse(raw)
    return { ...inicial, ...s, tempo: s.tempo || {}, notas: s.notas || {}, meta: { ...inicial.meta, ...(s.meta || {}) }, streak: { ...inicial.streak, ...(s.streak || {}) } }
  } catch {
    return inicial
  }
}

function marcarDia(s) {
  const d = hoje()
  if (s.streak.ultimoDia === d) return s
  const ontem = new Date(Date.now() - DIA)
  const ontemStr = `${ontem.getFullYear()}-${String(ontem.getMonth() + 1).padStart(2, '0')}-${String(ontem.getDate()).padStart(2, '0')}`
  const atual = s.streak.ultimoDia === ontemStr ? s.streak.atual + 1 : 1
  const dias = s.dias.includes(d) ? s.dias : [...s.dias, d].slice(-400)
  return { ...s, dias, streak: { atual, melhor: Math.max(atual, s.streak.melhor), ultimoDia: d } }
}

function reducer(s, a) {
  switch (a.type) {
    case 'tema':
      return { ...s, tema: a.tema }
    case 'meta':
      return { ...s, meta: { ...s.meta, ...a.meta } }
    case 'avatar':
      return { ...s, avatar: a.avatar }
    case 'nome':
      return { ...s, nome: a.nome }
    case 'resposta': {
      const r = s.respostas[a.id] || { certas: 0, erradas: 0 }
      const n = { ...r, certas: r.certas + (a.certo ? 1 : 0), erradas: r.erradas + (a.certo ? 0 : 1), ultima: a.certo, quando: Date.now() }
      return marcarDia({ ...s, respostas: { ...s.respostas, [a.id]: n }, xp: s.xp + (a.certo ? 10 : 2) })
    }
    case 'licao': {
      const ant = s.licoes[a.id]
      const estrelas = Math.max(ant?.estrelas || 0, a.estrelas)
      const bonus = ant ? 5 : 25
      const cards = { ...s.cards }
      ;(a.cardIds || []).forEach((cid) => {
        if (!cards[cid]) cards[cid] = { caixa: 0, proxima: Date.now() }
      })
      const taxa = a.total ? a.acertos / a.total : 1
      const melhor = Math.max(taxa, ant ? (typeof ant.melhor === 'number' ? ant.melhor : ant.total ? ant.acertos / ant.total : 1) : 0)
      return marcarDia({
        ...s,
        cards,
        licoes: { ...s.licoes, [a.id]: { estrelas, acertos: a.acertos, total: a.total, melhor, data: Date.now() } },
        xp: s.xp + bonus,
        ultimaLicao: a.id,
      })
    }
    case 'tempo': {
      const d = hoje()
      return { ...s, tempo: { ...s.tempo, [d]: (s.tempo?.[d] || 0) + (a.min || 1) } }
    }
    case 'vistoNovidades':
      return { ...s, vistoNovidades: a.data }
    case 'nota':
      return { ...s, notas: { ...s.notas, [a.id]: a.texto } }
    case 'treino':
      return { ...s, treino: a.treino }
    case 'treinoAcerto':
      return s.treino ? { ...s, treino: { ...s.treino, acertos: s.treino.acertos + 1 } } : s
    case 'treinoAvancar':
      return s.treino ? { ...s, treino: { ...s.treino, i: s.treino.i + 1 } } : s
    case 'visitar':
      return { ...s, ultimaLicao: a.id }
    case 'card': {
      const c = s.cards[a.id] || { caixa: 0 }
      const caixa = a.acertou ? Math.min(c.caixa + 1, INTERVALOS.length - 1) : 0
      const proxima = Date.now() + INTERVALOS[caixa] * DIA
      return marcarDia({ ...s, cards: { ...s.cards, [a.id]: { caixa, proxima } }, xp: s.xp + (a.acertou ? 3 : 1) })
    }
    case 'adicionarCards': {
      const cards = { ...s.cards }
      a.ids.forEach((cid) => {
        if (!cards[cid]) cards[cid] = { caixa: 0, proxima: Date.now() }
      })
      return { ...s, cards }
    }
    case 'simulado':
      return marcarDia({ ...s, simulados: [...s.simulados, a.dados].slice(-60), xp: s.xp + a.dados.acertos * 4 })
    case 'desafio': {
      const ant = s.desafios?.[a.id]
      return marcarDia({ ...s, desafios: { ...(s.desafios || {}), [a.id]: { melhor: Math.max(a.taxa, ant?.melhor ?? 0), ultima: a.taxa, data: Date.now() } } })
    }
    case 'importar':
      return { ...inicial, ...a.estado, zerado: Date.now() }
    case 'sincronizado':
      return { ...inicial, ...a.estado }
    case 'resetar':
      return { ...inicial, tema: s.tema, nome: s.nome, zerado: Date.now() }
    default:
      return s
  }
}

// toda mudança de progresso ganha a hora em que aconteceu (usada na sincronização)
function reducerComData(s, a) {
  const n = reducer(s, a)
  if (n === s || a.type === 'sincronizado') return n
  return { ...n, atualizado: Date.now() }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducerComData, undefined, carregar)
  const [toast, setToast] = useState(null)

  // pede ao navegador para não apagar o progresso sozinho (Safari limpa dados de sites pouco visitados)
  useEffect(() => {
    try { navigator.storage?.persist?.() } catch { /* sem suporte */ }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* armazenamento indisponível: segue em memória */
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    const aplicar = () => {
      const t = state.tema === 'system' ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark') : state.tema
      root.setAttribute('data-theme', t)
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', t === 'light' ? '#f6f5f2' : '#090c12')
    }
    aplicar()
    if (state.tema === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: light)')
      mq.addEventListener('change', aplicar)
      return () => mq.removeEventListener('change', aplicar)
    }
  }, [state.tema])

  const avisar = useCallback((msg) => {
    setToast(msg)
    window.clearTimeout(avisar._t)
    avisar._t = window.setTimeout(() => setToast(null), 2600)
  }, [])

  // ---------- sincronização entre aparelhos ----------
  const [cfg, setCfgState] = useState(lerCfg)
  const [sync, setSync] = useState({ status: 'parado', quando: null, erro: null })
  const ref = useRef({ state, cfg, rodando: false })
  ref.current.state = state
  ref.current.cfg = cfg
  const setCfg = useCallback((c) => { salvarCfg(c); setCfgState(c); ref.current.cfg = c }, [])

  const sincronizar = useCallback(async (codigoForcado) => {
    const c = codigoForcado ? { codigo: codigoForcado } : ref.current.cfg
    if (!SYNC_URL || !c?.codigo || ref.current.rodando) return
    ref.current.rodando = true
    setSync((x) => ({ ...x, status: 'sincronizando' }))
    try {
      const remoto = await puxar(c.codigo)
      const local = ref.current.state
      const junto = mesclar(local, remoto)
      if (JSON.stringify(junto) !== JSON.stringify(local)) dispatch({ type: 'sincronizado', estado: junto })
      if (!remoto || JSON.stringify(junto) !== JSON.stringify({ ...remoto, tema: junto.tema })) await enviar(c.codigo, junto)
      setCfg({ ...c, enviado: junto.atualizado || Date.now() })
      setSync({ status: 'ok', quando: Date.now(), erro: null })
      return true
    } catch (e) {
      setSync((x) => ({ ...x, status: 'erro', erro: navigator.onLine ? 'Não foi possível falar com a planilha.' : 'Sem internet agora.' }))
      return false
    } finally {
      ref.current.rodando = false
    }
  }, [setCfg])

  // ao abrir o app, ao voltar para ele e ao reconectar
  useEffect(() => {
    if (!cfg?.codigo) return
    sincronizar()
    const vis = () => {
      const c = ref.current.cfg
      if (document.visibilityState === 'visible') sincronizar()
      else if (c?.codigo && (ref.current.state.atualizado || 0) > (c.enviado || 0)) enviarAoSair(c.codigo, ref.current.state)
    }
    document.addEventListener('visibilitychange', vis)
    window.addEventListener('online', vis)
    return () => { document.removeEventListener('visibilitychange', vis); window.removeEventListener('online', vis) }
  }, [cfg?.codigo, sincronizar])

  // depois de estudar, envia alguns segundos após a última mudança
  useEffect(() => {
    if (!cfg?.codigo || (state.atualizado || 0) <= (cfg.enviado || 0)) return
    const t = window.setTimeout(() => sincronizar(), 5000)
    return () => window.clearTimeout(t)
  }, [state.atualizado, cfg?.codigo, cfg?.enviado, sincronizar])

  const syncApi = useMemo(() => ({
    disponivel: !!SYNC_URL,
    codigo: cfg?.codigo || null,
    ...sync,
    async ativar() {
      const codigo = novoCodigo()
      setCfg({ codigo, enviado: 0 })
      const ok = await sincronizar(codigo)
      if (!ok) setCfg(null)
      return ok
    },
    async conectar(codigo) {
      try {
        const remoto = await puxar(codigo)
        if (!remoto) return 'nao-encontrado'
      } catch {
        return 'erro'
      }
      setCfg({ codigo, enviado: 0 })
      return (await sincronizar(codigo)) ? 'ok' : 'erro'
    },
    agora: () => sincronizar(),
    desativar() { setCfg(null); setSync({ status: 'parado', quando: null, erro: null }) },
  }), [cfg?.codigo, sync, sincronizar, setCfg])

  const value = useMemo(() => ({ state, dispatch, avisar, sync: syncApi }), [state, avisar, syncApi])
  return (
    <Ctx.Provider value={value}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  )
}

export function useStore() {
  return useContext(Ctx)
}

// Escada de carreira: cada nível é um degrau da profissão até o registro.
export const NIVEIS = [
  { xp: 0, nome: 'Calouro' },
  { xp: 150, nome: 'Estagiário' },
  { xp: 400, nome: 'Auxiliar contábil' },
  { xp: 800, nome: 'Assistente contábil' },
  { xp: 1400, nome: 'Analista júnior' },
  { xp: 2200, nome: 'Analista pleno' },
  { xp: 3200, nome: 'Analista sênior' },
  { xp: 4500, nome: 'Coordenador contábil' },
  { xp: 6000, nome: 'Controller' },
  { xp: 8000, nome: 'Contador registrado' },
]

export function nivel(xp) {
  let i = 0
  while (i < NIVEIS.length - 1 && xp >= NIVEIS[i + 1].xp) i++
  const atual = NIVEIS[i]
  const prox = NIVEIS[i + 1] || null
  const precisa = prox ? prox.xp - atual.xp : 1
  const resto = prox ? xp - atual.xp : 1
  return { n: i + 1, nome: atual.nome, resto, precisa, prox }
}

// Minutos estudados nos últimos n dias (do mais antigo para hoje)
export function ultimosDias(tempo = {}, n = 7) {
  const out = []
  for (let k = n - 1; k >= 0; k--) {
    const d = new Date(Date.now() - k * DIA)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    out.push({ key, dia: d, min: tempo[key] || 0 })
  }
  return out
}

export const STORAGE_KEY = KEY
