import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react'

const KEY = 'suficiente:v1'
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
  meta: { edicao: '2028.1', data: '2028-05-28', diasSemana: 5 },
  licoes: {}, // id -> { estrelas, acertos, total, data }
  respostas: {}, // questaoId -> { certas, erradas, ultima: bool, quando }
  cards: {}, // cardId -> { caixa, proxima }
  xp: 0,
  streak: { atual: 0, melhor: 0, ultimoDia: null },
  dias: [], // dias com atividade (YYYY-MM-DD)
  simulados: [],
  ultimaLicao: null,
}

function carregar() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return inicial
    const s = JSON.parse(raw)
    return { ...inicial, ...s, meta: { ...inicial.meta, ...(s.meta || {}) }, streak: { ...inicial.streak, ...(s.streak || {}) } }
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
      return marcarDia({
        ...s,
        cards,
        licoes: { ...s.licoes, [a.id]: { estrelas, acertos: a.acertos, total: a.total, data: Date.now() } },
        xp: s.xp + bonus,
        ultimaLicao: a.id,
      })
    }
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
    case 'importar':
      return { ...inicial, ...a.estado }
    case 'resetar':
      return { ...inicial, tema: s.tema }
    default:
      return s
  }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, carregar)
  const [toast, setToast] = useState(null)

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
      if (meta) meta.setAttribute('content', t === 'light' ? '#f3f1ec' : '#06080f')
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

  const value = useMemo(() => ({ state, dispatch, avisar }), [state, avisar])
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

export function nivel(xp) {
  // nível cresce suavemente: 100, 250, 450, 700...
  let n = 1
  let precisa = 100
  let resto = xp
  while (resto >= precisa) {
    resto -= precisa
    n++
    precisa += 50 * n
  }
  return { n, resto, precisa }
}

export const STORAGE_KEY = KEY
