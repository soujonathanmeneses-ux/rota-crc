// Converte **negrito** em <strong>, preservando o restante do texto.
export function Rich({ children }) {
  const txt = String(children ?? '')
  const parts = txt.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>))
}

export const brl = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })

export const pct = (n) => `${Math.round(n * 100)}%`

export const LETRAS = ['A', 'B', 'C', 'D']

export function embaralhar(arr, seed = Math.random) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(seed() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function saudacao() {
  const h = new Date().getHours()
  if (h < 5) return 'Boa madrugada'
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

export function diasAte(dataISO) {
  const alvo = new Date(dataISO + 'T10:00:00')
  return Math.max(0, Math.ceil((alvo - new Date()) / 86400000))
}
