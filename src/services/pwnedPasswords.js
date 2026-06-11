// Verificacao de senha vazada via API "Pwned Passwords" (Have I Been Pwned)
// usando k-anonymity: a senha NUNCA sai do navegador.
//
// Fluxo (privacy by design):
//  1. Calcula o SHA-1 da senha localmente (Web Crypto API).
//  2. Envia apenas os 5 PRIMEIROS caracteres do hash para a API.
//  3. A API devolve todos os sufixos de hash que comecam com aquele prefixo.
//  4. Comparamos o sufixo localmente e obtemos a contagem de vazamentos.
//
// Referencia: https://haveibeenpwned.com/API/v3#PwnedPasswords

const API_RANGE = 'https://api.pwnedpasswords.com/range/'

async function sha1Hex(texto) {
  const enc = new TextEncoder()
  const buffer = await crypto.subtle.digest('SHA-1', enc.encode(texto))
  const bytes = new Uint8Array(buffer)
  let hex = ''
  for (const b of bytes) hex += b.toString(16).padStart(2, '0')
  return hex.toUpperCase()
}

/**
 * Verifica quantas vezes uma senha apareceu em vazamentos conhecidos.
 * @param {string} senha
 * @returns {Promise<{vazada: boolean, contagem: number, online: boolean, prefixo: string}>}
 */
export async function verificarSenha(senha) {
  if (!senha) {
    return { vazada: false, contagem: 0, online: true, prefixo: '' }
  }

  const hash = await sha1Hex(senha)
  const prefixo = hash.slice(0, 5)
  const sufixo = hash.slice(5)

  try {
    const resp = await fetch(`${API_RANGE}${prefixo}`, {
      headers: { 'Add-Padding': 'true' },
    })
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    const texto = await resp.text()

    let contagem = 0
    for (const linha of texto.split('\n')) {
      const [suf, cont] = linha.trim().split(':')
      if (suf === sufixo) {
        contagem = parseInt(cont, 10) || 0
        break
      }
    }
    return { vazada: contagem > 0, contagem, online: true, prefixo }
  } catch {
    // Offline / API indisponivel: heuristica de fallback com senhas comuns.
    const comuns = new Set([
      '123456', '123456789', 'password', 'qwerty', 'abc123', '111111',
      '12345678', 'senha', 'senha123', 'admin', 'admin123', '12345',
      'iloveyou', '000000', '1234567', 'qwerty123', '123123',
    ])
    const vazada = comuns.has(senha.toLowerCase())
    return {
      vazada,
      contagem: vazada ? 999999 : 0,
      online: false,
      prefixo,
    }
  }
}
