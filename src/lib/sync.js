// Sincronização do progresso entre aparelhos via Google Planilhas (Apps Script).
// O link do app da web fica aqui; cada pessoa usa um código próprio gerado pelo app.
export const SYNC_URL = import.meta.env.VITE_SYNC_URL || 'https://script.google.com/macros/s/AKfycbwKgJsmTimgm3FhACmyW1dk5yQoi-qcPpCWyg3g0ymYUhnssBVq-UhNK4_V4tc4Yy6MOQ/exec'

const CFG = 'rotacrc:sync'

export function lerCfg() {
  try {
    return JSON.parse(localStorage.getItem(CFG) || 'null')
  } catch {
    return null
  }
}
export function salvarCfg(cfg) {
  try {
    if (cfg) localStorage.setItem(CFG, JSON.stringify(cfg))
    else localStorage.removeItem(CFG)
  } catch { /* sem armazenamento */ }
}

const ALFA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // sem 0/O e 1/I, para não confundir
export function novoCodigo() {
  const b = new Uint8Array(8)
  crypto.getRandomValues(b)
  const c = Array.from(b, (x) => ALFA[x % ALFA.length]).join('')
  return `RC-${c.slice(0, 4)}-${c.slice(4)}`
}
export const codigoValido = (c) => /^RC-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c || '')
export function normalizar(c) {
  const s = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '')
  const corpo = s.startsWith('RC') ? s.slice(2) : s
  return corpo.length === 8 ? `RC-${corpo.slice(0, 4)}-${corpo.slice(4)}` : String(c || '').toUpperCase().trim()
}

export async function puxar(codigo) {
  const r = await fetch(`${SYNC_URL}?codigo=${encodeURIComponent(codigo)}`, { cache: 'no-store' })
  const j = await r.json()
  if (!j.ok) throw new Error(j.erro || 'falha')
  return j.dados
}

export async function enviar(codigo, dados) {
  const r = await fetch(SYNC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ codigo, atualizado: dados.atualizado || Date.now(), dados }),
  })
  const j = await r.json()
  if (!j.ok) throw new Error(j.erro || 'falha')
}

// envio rápido quando o app vai para segundo plano (não espera resposta)
export function enviarAoSair(codigo, dados) {
  try {
    const body = JSON.stringify({ codigo, atualizado: dados.atualizado || Date.now(), dados })
    return navigator.sendBeacon?.(SYNC_URL, new Blob([body], { type: 'text/plain;charset=utf-8' }))
  } catch {
    return false
  }
}

// Junta o progresso de dois aparelhos sem perder nada que foi feito em qualquer um deles.
export function mesclar(local, remoto) {
  if (!remoto || typeof remoto !== 'object') return local
  if (!local) return remoto
  // se um aparelho apagou (ou importou) o progresso, o lado que ainda não viu isso é descartado
  const zl = local.zerado || 0
  const zr = remoto.zerado || 0
  if (zr > zl) return { ...remoto, tema: local.tema }
  if (zl > zr) return local
  const novo = (local.atualizado || 0) >= (remoto.atualizado || 0) ? local : remoto
  const outro = novo === local ? remoto : local
  const por = (a = {}, b = {}, melhor) => {
    const r = { ...a }
    for (const k of Object.keys(b)) r[k] = r[k] ? melhor(r[k], b[k]) : b[k]
    return r
  }
  const simKey = (s) => `${s.data}-${s.total}-${s.acertos}`
  const sims = new Map()
  ;[...(outro.simulados || []), ...(novo.simulados || [])].forEach((s) => sims.set(simKey(s), s))
  const tempo = { ...(outro.tempo || {}) }
  Object.entries(novo.tempo || {}).forEach(([d, m]) => (tempo[d] = Math.max(tempo[d] || 0, m)))

  return {
    ...outro,
    ...novo,
    tema: local.tema, // aparência é escolha de cada aparelho
    licoes: por(novo.licoes, outro.licoes, (a, b) => (b.estrelas > a.estrelas || (b.estrelas === a.estrelas && (b.data || 0) > (a.data || 0)) ? b : a)),
    respostas: por(novo.respostas, outro.respostas, (a, b) => (b.certas + b.erradas > a.certas + a.erradas ? b : a)),
    cards: por(novo.cards, outro.cards, (a, b) => ((b.proxima || 0) > (a.proxima || 0) ? b : a)),
    notas: { ...(outro.notas || {}), ...(novo.notas || {}) },
    desafios: por(novo.desafios, outro.desafios, (a, b) => ((b.melhor || 0) > (a.melhor || 0) ? b : a)),
    tempo,
    dias: [...new Set([...(outro.dias || []), ...(novo.dias || [])])].sort().slice(-400),
    simulados: [...sims.values()].sort((a, b) => (a.data || 0) - (b.data || 0)).slice(-60),
    xp: Math.max(local.xp || 0, remoto.xp || 0),
    streak: { ...novo.streak, melhor: Math.max(local.streak?.melhor || 0, remoto.streak?.melhor || 0) },
    atualizado: Math.max(local.atualizado || 0, remoto.atualizado || 0),
  }
}
