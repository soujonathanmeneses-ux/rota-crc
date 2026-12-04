// Trava da trilha: só avança quem foi bem no quiz.
// - Lição: libera a próxima com pelo menos NOTA_MINIMA de acerto na prática.
// - Unidade: a próxima unidade abre quando o desafio da unidade atual tem pelo menos NOTA_MINIMA.
// Lições que a pessoa já tinha feito antes da trava continuam abertas.
import { UNIDADES, LICOES, UNIDADE } from '../data/index.js'

export const NOTA_MINIMA = 0.6 // 3 de 5 no quiz da lição

export function taxaLicao(reg) {
  if (!reg) return null
  if (typeof reg.melhor === 'number') return reg.melhor
  return reg.total ? reg.acertos / reg.total : 1
}
export const licaoAprovada = (state, id) => {
  const t = taxaLicao(state.licoes[id])
  return t !== null && t >= NOTA_MINIMA
}
export const desafioAprovado = (state, uid) => (state.desafios?.[uid]?.melhor ?? -1) >= NOTA_MINIMA

// devolve { ok, motivo, alvo } — alvo é o link do que falta fazer
export function licaoLiberada(state, id) {
  if (state.licoes[id]) return { ok: true }
  const i = LICOES.findIndex((l) => l.id === id)
  if (i <= 0) return { ok: true }
  const l = LICOES[i]
  const ant = LICOES[i - 1]
  if (ant.unidade === l.unidade) {
    if (licaoAprovada(state, ant.id)) return { ok: true }
    return { ok: false, motivo: `Conclua "${ant.titulo}" com pelo menos ${Math.round(NOTA_MINIMA * 100)}% de acerto para liberar esta lição.`, alvo: `#/licao/${ant.id}` }
  }
  // primeira lição da unidade: precisa do desafio da unidade anterior
  const uAnt = UNIDADE[ant.unidade]
  const uAtual = UNIDADE[l.unidade]
  if (desafioAprovado(state, uAnt.id) || uAtual.licoes.some((x) => state.licoes[x.id])) return { ok: true }
  if (!uAnt.licoes.every((x) => licaoAprovada(state, x.id))) {
    const falta = uAnt.licoes.find((x) => !licaoAprovada(state, x.id))
    return { ok: false, motivo: `Termine a unidade ${uAnt.numero} (${uAnt.nome}) e passe no desafio dela.`, alvo: `#/licao/${falta.id}` }
  }
  return { ok: false, motivo: `Faça o desafio da unidade ${uAnt.numero} com pelo menos ${Math.round(NOTA_MINIMA * 100)}% de acerto para abrir esta unidade.`, alvo: `#/desafio/${uAnt.id}` }
}

export function desafioLiberado(state, uid) {
  const u = UNIDADE[uid]
  const falta = u.licoes.find((x) => !licaoAprovada(state, x.id))
  if (!falta) return { ok: true }
  return { ok: false, motivo: `O desafio abre quando todas as lições da unidade ${u.numero} tiverem pelo menos ${Math.round(NOTA_MINIMA * 100)}% de acerto.`, alvo: `#/licao/${falta.id}` }
}

// próximo passo recomendado na trilha
export function proximoPasso(state) {
  for (let k = 0; k < UNIDADES.length; k++) {
    const u = UNIDADES[k]
    const falta = u.licoes.find((l) => !licaoAprovada(state, l.id))
    if (falta) return { tipo: 'licao', licao: falta, unidade: u }
    const prox = UNIDADES[k + 1]
    if (prox && !desafioAprovado(state, u.id) && !prox.licoes.some((l) => state.licoes[l.id])) return { tipo: 'desafio', unidade: u }
  }
  return null
}
