// Calculo de risco de credencial por membro e agregado da equipe.
// Score 0-100 (quanto maior, pior) combinando fatores ponderados.

const PESOS = {
  senhaVazada: 40,
  senhaTextoClaro: 20,
  porBreach: 8, // por vazamento de e-mail (limitado)
  semMFA: 15,
  admin: 12,
  senhaAntiga: 10, // > 365 dias
}

function diasDesde(dataISO) {
  if (!dataISO) return 9999
  const ms = Date.now() - new Date(dataISO).getTime()
  return Math.floor(ms / (1000 * 60 * 60 * 24))
}

export function classificar(score) {
  if (score >= 75) return 'Crítico'
  if (score >= 50) return 'Alto'
  if (score >= 25) return 'Médio'
  return 'Baixo'
}

/**
 * Calcula o risco de um membro.
 * @param {object} membro  item da equipe
 * @param {Array}  breaches  vazamentos do e-mail
 * @param {object} senha  resultado de verificarSenha()
 */
export function calcularRiscoMembro(membro, breaches, senha) {
  let score = 0

  if (senha?.vazada) score += PESOS.senhaVazada
  if (breaches.some((b) => b.senhaEmTextoClaro)) score += PESOS.senhaTextoClaro
  score += Math.min(breaches.length * PESOS.porBreach, 24)
  if (!membro.mfa) score += PESOS.semMFA
  if (membro.nivelAcesso === 'admin') score += PESOS.admin
  if (diasDesde(membro.ultimaTrocaSenha) > 365) score += PESOS.senhaAntiga

  score = Math.min(Math.round(score), 100)
  return { score, severidade: classificar(score) }
}

/**
 * Agrega o risco da equipe a partir dos resultados individuais.
 * @param {Array} resultados lista de { score, severidade, breaches, senha }
 */
export function calcularRiscoEquipe(resultados) {
  const total = resultados.length
  if (total === 0) {
    return { total: 0, expostos: 0, criticos: 0, scoreEquipe: 0, distribuicao: {} }
  }

  const expostos = resultados.filter(
    (r) => r.senha?.vazada || r.breaches.length > 0
  ).length
  const criticos = resultados.filter((r) => r.severidade === 'Crítico').length
  const scoreEquipe = Math.round(
    resultados.reduce((acc, r) => acc + r.score, 0) / total
  )

  const distribuicao = resultados.reduce((acc, r) => {
    acc[r.severidade] = (acc[r.severidade] || 0) + 1
    return acc
  }, {})

  return { total, expostos, criticos, scoreEquipe, distribuicao }
}
