// Edições do Exame do CFC. As de 2026 são oficiais; as seguintes são estimadas
// pelo padrão de 2026 (domingos de maio, setembro e dezembro) até o CFC publicar os editais.
export const EDICOES = [
  { id: '2026.3', label: '3ª edição de 2026', data: '2026-12-13', oficial: true },
  { id: '2027.1', label: '1ª edição de 2027', data: '2027-05-23' },
  { id: '2027.2', label: '2ª edição de 2027', data: '2027-09-26' },
  { id: '2027.3', label: '3ª edição de 2027', data: '2027-12-12' },
  { id: '2028.1', label: '1ª edição de 2028', data: '2028-05-28' },
  { id: '2028.2', label: '2ª edição de 2028', data: '2028-09-24' },
  { id: '2028.3', label: '3ª edição de 2028', data: '2028-12-10' },
  { id: '2029.1', label: '1ª edição de 2029', data: '2029-05-27' },
]

export const notaEdicao = (e) => (e.oficial ? 'data oficial (edital publicado)' : 'data estimada — confirme quando sair o edital')

const hojeISO = () => new Date().toISOString().slice(0, 10)

export function proximasEdicoes(n = 4) {
  const h = hojeISO()
  return EDICOES.filter((e) => e.data >= h).slice(0, n)
}

export function edicaoPadrao() {
  return proximasEdicoes(1)[0] || EDICOES[EDICOES.length - 1]
}
