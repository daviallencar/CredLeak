// Recomendacoes e motor de respostas do CredAssist — baseado em regras
// (sistema especialista), sem API externa de IA.

// Acoes priorizadas por membro, conforme os achados do scan.
export function recomendarAcoes(resultado) {
  const acoes = []
  const { breaches, senha, membro } = resultado

  if (senha?.vazada) {
    acoes.push({
      prioridade: 'imediata',
      titulo: 'Rotacionar senha agora',
      detalhe: `A senha deste usuário aparece em vazamentos conhecidos${
        senha.contagem ? ` (${senha.contagem.toLocaleString('pt-BR')} ocorrências)` : ''
      }. Trocar imediatamente por uma senha forte e única.`,
    })
  }

  const senhaTextoClaro = breaches.some((b) => b.senhaEmTextoClaro)
  if (senhaTextoClaro) {
    acoes.push({
      prioridade: 'imediata',
      titulo: 'Assumir credencial comprometida',
      detalhe:
        'Houve vazamento com senha em texto claro. Considere a credencial comprometida e revise sessões/acessos ativos.',
    })
  }

  if (!membro.mfa) {
    acoes.push({
      prioridade: membro.nivelAcesso === 'admin' ? 'imediata' : 'alta',
      titulo: 'Ativar autenticação multifator (MFA)',
      detalhe:
        membro.nivelAcesso === 'admin'
          ? 'Conta administrativa sem MFA é alvo prioritário. Habilitar MFA reduz drasticamente o risco de account takeover.'
          : 'Habilitar MFA mitiga o impacto mesmo que a senha seja comprometida.',
    })
  }

  if (breaches.length > 0 && !senha?.vazada && !senhaTextoClaro) {
    acoes.push({
      prioridade: 'media',
      titulo: 'Monitorar e orientar o usuário',
      detalhe:
        'E-mail presente em vazamentos, mas sem evidência direta de senha utilizável. Monitorar e reforçar boas práticas.',
    })
  }

  if (acoes.length === 0) {
    acoes.push({
      prioridade: 'baixa',
      titulo: 'Manter monitoramento',
      detalhe: 'Nenhuma exposição relevante detectada. Manter rotina de verificação periódica.',
    })
  }

  return acoes
}

export function explicarRisco(resultado) {
  const { breaches, senha, membro, severidade } = resultado
  const partes = []

  if (senha?.vazada) partes.push('a senha consta em bases de vazamento')
  if (breaches.length) partes.push(`o e-mail aparece em ${breaches.length} vazamento(s)`)
  if (!membro.mfa) partes.push('a conta não possui MFA')
  if (membro.nivelAcesso === 'admin') partes.push('trata-se de acesso administrativo')

  const motivo = partes.length ? partes.join('; ') : 'nenhuma exposição relevante foi encontrada'
  return `Risco ${severidade.toLowerCase()}: ${motivo}.`
}

export function resumoExecutivoEstatico({ total, expostos, criticos, scoreEquipe }) {
  return (
    `Foram analisadas ${total} credenciais da equipe. ` +
    `${expostos} apresentam algum nível de exposição em vazamentos e ${criticos} exigem ação imediata. ` +
    `O índice de risco agregado da equipe é ${scoreEquipe}/100. ` +
    `Recomenda-se priorizar a rotação de senhas comprometidas e a ativação de MFA nas contas administrativas, ` +
    `em conformidade com o princípio de segurança da LGPD (Art. 6º, VII e Art. 46).`
  )
}

function listarPrioridades(resultados) {
  const criticos = [...resultados]
    .filter((r) => r.severidade === 'Crítico' || r.severidade === 'Alto')
    .sort((a, b) => b.score - a.score)

  if (criticos.length === 0) {
    return 'Nenhum membro em risco crítico ou alto. Mantenha MFA ativo e verificações periódicas.'
  }

  const lista = criticos
    .slice(0, 5)
    .map((r) => {
      const acao = recomendarAcoes(r).find((a) => a.prioridade === 'imediata')
      return `• ${r.membro.nome} (${r.severidade}, score ${r.score})${acao ? ` → ${acao.titulo}` : ''}`
    })
    .join('\n')

  return `Prioridades de ação:\n${lista}\n\nComece pelas contas admin sem MFA e senhas já vazadas.`
}

function buscarMembroPorNome(pergunta, resultados) {
  const q = pergunta.toLowerCase()
  return resultados.find((r) => {
    const nome = r.membro.nome.toLowerCase()
    const primeiro = nome.split(' ')[0]
    return q.includes(nome) || q.includes(primeiro)
  })
}

// Responde perguntas do CredAssist com regras + contexto do scan.
export function responderPergunta(pergunta, agregado, resultados) {
  if (resultados.length === 0) {
    return 'Ainda não há resultados. Execute um scan na aba "Verificação" para eu analisar a equipe.'
  }

  const q = pergunta.toLowerCase()

  if (/prioridade|quem|primeiro|urgente|crític|critico/.test(q)) {
    return listarPrioridades(resultados)
  }

  if (/resumo|executivo|geral|equipe/.test(q)) {
    return resumoExecutivoEstatico(agregado)
  }

  if (/mfa|multifator|2fa/.test(q)) {
    const semMfa = resultados.filter((r) => !r.membro.mfa)
    if (semMfa.length === 0) return 'Todos os membros analisados possuem MFA ativo.'
    const lista = semMfa.map((r) => `• ${r.membro.nome} (${r.severidade})`).join('\n')
    return `${semMfa.length} membro(s) sem MFA:\n${lista}\n\nPriorize contas administrativas.`
  }

  if (/lgpd|conformidade|regulat|anpd/.test(q)) {
    return (
      'Exposição de credenciais pode violar o Art. 46 (segurança dos dados) e, se houver risco relevante, ' +
      'exige comunicação à ANPD e titulares (Art. 48). Ações imediatas: rotacionar senhas comprometidas, ' +
      'ativar MFA e documentar o incidente no relatório executivo.'
    )
  }

  if (/senha|password|pwned|k-anonym/.test(q)) {
    const vazadas = resultados.filter((r) => r.senha?.vazada)
    if (vazadas.length === 0) return 'Nenhuma senha de teste consta em vazamentos conhecidos.'
    const lista = vazadas
      .map(
        (r) =>
          `• ${r.membro.nome}: ${r.senha.contagem?.toLocaleString('pt-BR') || '?'} ocorrências na base Pwned Passwords`
      )
      .join('\n')
    return `Senhas vazadas detectadas:\n${lista}\n\nA verificação usa k-anonymity: a senha nunca sai do navegador.`
  }

  const membro = buscarMembroPorNome(pergunta, resultados)
  if (membro) {
    const acoes = recomendarAcoes(membro)
      .map((a) => `→ ${a.titulo}: ${a.detalhe}`)
      .join('\n')
    return `${explicarRisco(membro)}\n\nAções sugeridas:\n${acoes}`
  }

  if (/plano|ação|acao|fazer/.test(q)) {
    return listarPrioridades(resultados)
  }

  return (
    listarPrioridades(resultados) +
    '\n\nVocê também pode perguntar: "resumo da equipe", "quem está sem MFA?", "LGPD" ou o nome de um membro.'
  )
}
