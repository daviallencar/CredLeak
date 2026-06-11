import { useState } from 'react'

// Importacao simples de CSV: cabecalho com colunas
// nome,email,cargo,nivelAcesso,mfa,ultimaTrocaSenha,senhaTeste
function parseCSV(texto) {
  const linhas = texto.trim().split(/\r?\n/)
  if (linhas.length < 2) return []
  const cabecalho = linhas[0].split(',').map((c) => c.trim())
  return linhas.slice(1).map((linha) => {
    const valores = linha.split(',')
    const obj = {}
    cabecalho.forEach((col, i) => {
      obj[col] = (valores[i] || '').trim()
    })
    return obj
  })
}

export default function CSVImport({ onImportar }) {
  const [erro, setErro] = useState('')

  const handleArquivo = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const linhas = parseCSV(String(reader.result)).filter((l) => l.email)
        if (linhas.length === 0) {
          setErro('Nenhuma linha válida encontrada (verifique a coluna "email").')
          return
        }
        setErro('')
        onImportar(linhas)
      } catch {
        setErro('Não foi possível ler o arquivo CSV.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div>
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-graphite-500 bg-graphite-900 px-4 py-3 text-sm text-slate-300 transition-colors hover:border-accent/60 hover:text-white">
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3v12m0-12 4 4m-4-4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" strokeLinecap="round" />
        </svg>
        Importar CSV da equipe
        <input type="file" accept=".csv,text/csv" onChange={handleArquivo} className="hidden" />
      </label>
      <p className="mt-1.5 text-[11px] text-slate-500">
        Colunas: nome, email, cargo, nivelAcesso, mfa, ultimaTrocaSenha, senhaTeste
      </p>
      {erro && <p className="mt-1 text-xs text-risk-critico">{erro}</p>}
    </div>
  )
}
