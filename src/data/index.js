import geral1 from './units/geral1.js'
import geral2 from './units/geral2.js'
import geral3 from './units/geral3.js'
import { teoria, nbc } from './units/teoria.js'
import { custos, gerencial } from './units/custos.js'
import { matfin, portugues } from './units/matfin.js'
import { etica, direito } from './units/etica.js'
import { publica, controladoria } from './units/publica.js'
import { auditoria, pericia } from './units/auditoria.js'
import reforma from './units/reforma.js'
import { DISCIPLINAS, disc } from './exams.js'
import EXTRAS from './extras/index.js'

// Ordem da trilha: alterna conteúdos pesados com leves, começando pela base.
const BRUTO = [
  { id: 'geral1', disciplina: 'geral', nome: 'Fundamentos e demonstrações', licoes: geral1, descricao: 'Patrimônio, débito e crédito, competência e as demonstrações contábeis.' },
  { id: 'teoria', disciplina: 'teoria', nome: 'Teoria da Contabilidade', licoes: teoria, descricao: 'A Estrutura Conceitual: objetivo, qualidades, elementos e mensuração.' },
  { id: 'geral2', disciplina: 'geral', nome: 'Ativos, passivos e transações', licoes: geral2, descricao: 'Estoques, imobilizado, impairment, provisões, receita e folha.' },
  { id: 'custos', disciplina: 'custos', nome: 'Contabilidade de Custos', licoes: custos, descricao: 'Terminologia, rateio, absorção × variável, ABC e custo padrão.' },
  { id: 'nbc', disciplina: 'nbc', nome: 'Princípios e NBC', licoes: nbc, descricao: 'Estrutura das normas, apresentação, eventos subsequentes e segmentos.' },
  { id: 'gerencial', disciplina: 'gerencial', nome: 'Contabilidade Gerencial', licoes: gerencial, descricao: 'Ponto de equilíbrio, decisões, índices e ciclos.' },
  { id: 'matfin', disciplina: 'matfin', nome: 'Matemática Financeira e Estatística', licoes: matfin, descricao: 'Juros, SAC, Price, VPL, probabilidade e normal.' },
  { id: 'geral3', disciplina: 'geral', nome: 'Investimentos e consolidação', licoes: geral3, descricao: 'Tributos diferidos, equivalência, goodwill e consolidação.' },
  { id: 'etica', disciplina: 'etica', nome: 'Legislação e Ética Profissional', licoes: etica, descricao: 'Código de Ética, princípios fundamentais, CFC/CRC e EPC.' },
  { id: 'portugues', disciplina: 'portugues', nome: 'Língua Portuguesa Aplicada', licoes: portugues, descricao: 'Interpretação, sentido e a gramática que mais cai.' },
  { id: 'direito', disciplina: 'direito', nome: 'Noções de Direito', licoes: direito, descricao: 'Administrativo, tributário, civil, empresarial e trabalhista.' },
  { id: 'reforma', disciplina: 'direito', nome: 'Reforma Tributária: IBS, CBS e IS', licoes: reforma, descricao: 'EC 132/2023 e LC 214/2025: IVA dual, transição até 2033 e impactos na contabilidade.', novidade: true },
  { id: 'publica', disciplina: 'publica', nome: 'Contabilidade do Setor Público', licoes: publica, descricao: 'Orçamento, receita e despesa, PCASP e demonstrações públicas.' },
  { id: 'controladoria', disciplina: 'controladoria', nome: 'Controladoria', licoes: controladoria, descricao: 'Controller, compliance, orçamento e avaliação de desempenho.' },
  { id: 'auditoria', disciplina: 'auditoria', nome: 'Auditoria Contábil', licoes: auditoria, descricao: 'Objetivo, risco, evidência, fraude e tipos de opinião.' },
  { id: 'pericia', disciplina: 'pericia', nome: 'Perícia Contábil', licoes: pericia, descricao: 'Perito × assistente, prazos do CPC, laudo e haveres.' },
]

export const UNIDADES = BRUTO.map((u, i) => {
  const d = disc(u.disciplina)
  return {
    ...u,
    numero: i + 1,
    cor: d.cor,
    disciplinaNome: d.nome,
    // cada lição fecha com 5 questões: as originais + as extras (as originais mantêm o id)
    licoes: u.licoes.map((l, j) => ({ ...l, questoes: [...(l.questoes || []), ...(EXTRAS[l.id] || [])], unidade: u.id, disciplina: u.disciplina, ordem: j })),
  }
})

export const LICOES = UNIDADES.flatMap((u) => u.licoes)
export const LICAO = Object.fromEntries(LICOES.map((l) => [l.id, l]))
export const UNIDADE = Object.fromEntries(UNIDADES.map((u) => [u.id, u]))

export const QUESTOES = LICOES.flatMap((l) =>
  (l.questoes || []).map((q, i) => ({ ...q, id: `${l.id}-q${i + 1}`, licao: l.id, disciplina: l.disciplina }))
)
export const QUESTAO = Object.fromEntries(QUESTOES.map((q) => [q.id, q]))

export const CARDS = LICOES.flatMap((l) =>
  (l.cards || []).map(([frente, verso], i) => ({ id: `${l.id}-c${i + 1}`, frente, verso, licao: l.id, disciplina: l.disciplina }))
)

export function proximaLicao(feitas) {
  return LICOES.find((l) => !feitas[l.id]) || null
}

export function licaoSeguinte(id) {
  const i = LICOES.findIndex((l) => l.id === id)
  return i >= 0 && i < LICOES.length - 1 ? LICOES[i + 1] : null
}

export { DISCIPLINAS, disc }
