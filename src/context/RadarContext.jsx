import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react'
import { equipeExemplo } from '../data/equipeExemplo'
import { buscarBreaches } from '../data/breachesMock'
import { verificarSenha } from '../services/pwnedPasswords'
import { calcularRiscoMembro, calcularRiscoEquipe } from '../services/risco'

const STORAGE_KEY = 'credleak-radar-estado'

function carregar() {
  try {
    const bruto = localStorage.getItem(STORAGE_KEY)
    if (!bruto) return null
    return JSON.parse(bruto)
  } catch {
    return null
  }
}

const RadarContext = createContext(null)

let seq = 100

export function RadarProvider({ children }) {
  const salvo = carregar()
  const [equipe, setEquipe] = useState(salvo?.equipe ?? equipeExemplo)
  const [resultados, setResultados] = useState(salvo?.resultados ?? [])
  const [ultimoScan, setUltimoScan] = useState(salvo?.ultimoScan ?? null)
  const [scanOnline, setScanOnline] = useState(salvo?.scanOnline ?? true)
  const [escaneando, setEscaneando] = useState(false)
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ equipe, resultados, ultimoScan, scanOnline })
      )
    } catch {
      /* armazenamento indisponivel */
    }
  }, [equipe, resultados, ultimoScan, scanOnline])

  const adicionarMembro = useCallback((membro) => {
    setEquipe((prev) => [
      ...prev,
      {
        id: `u${++seq}`,
        nivelAcesso: 'padrao',
        mfa: false,
        ultimaTrocaSenha: new Date().toISOString().slice(0, 10),
        senhaTeste: '',
        ...membro,
      },
    ])
  }, [])

  const removerMembro = useCallback((id) => {
    setEquipe((prev) => prev.filter((m) => m.id !== id))
    setResultados((prev) => prev.filter((r) => r.membro.id !== id))
  }, [])

  const importarCSV = useCallback((linhas) => {
    setEquipe((prev) => [
      ...prev,
      ...linhas.map((l) => ({
        id: `u${++seq}`,
        nome: l.nome || l.email,
        email: l.email,
        cargo: l.cargo || '—',
        nivelAcesso: (l.nivelAcesso || 'padrao').toLowerCase() === 'admin' ? 'admin' : 'padrao',
        mfa: String(l.mfa).toLowerCase() === 'true' || String(l.mfa) === 'sim',
        ultimaTrocaSenha: l.ultimaTrocaSenha || '2023-01-01',
        senhaTeste: l.senhaTeste || '',
      })),
    ])
  }, [])

  const executarScan = useCallback(async () => {
    setEscaneando(true)
    setProgresso(0)
    const novos = []
    let online = true

    for (let i = 0; i < equipe.length; i++) {
      const membro = equipe[i]
      const breaches = buscarBreaches(membro.email)
      const senha = membro.senhaTeste
        ? await verificarSenha(membro.senhaTeste)
        : { vazada: false, contagem: 0, online: true }
      if (senha.online === false) online = false

      const { score, severidade } = calcularRiscoMembro(membro, breaches, senha)
      novos.push({ membro, breaches, senha, score, severidade })
      setProgresso(Math.round(((i + 1) / equipe.length) * 100))
    }

    setResultados(novos)
    setScanOnline(online)
    setUltimoScan(new Date().toISOString())
    setEscaneando(false)
    return novos
  }, [equipe])

  const reiniciar = useCallback(() => {
    setEquipe(equipeExemplo)
    setResultados([])
    setUltimoScan(null)
    setScanOnline(true)
  }, [])

  const agregado = useMemo(() => calcularRiscoEquipe(resultados), [resultados])

  const valor = useMemo(
    () => ({
      equipe,
      resultados,
      ultimoScan,
      scanOnline,
      escaneando,
      progresso,
      agregado,
      adicionarMembro,
      removerMembro,
      importarCSV,
      executarScan,
      reiniciar,
    }),
    [
      equipe,
      resultados,
      ultimoScan,
      scanOnline,
      escaneando,
      progresso,
      agregado,
      adicionarMembro,
      removerMembro,
      importarCSV,
      executarScan,
      reiniciar,
    ]
  )

  return <RadarContext.Provider value={valor}>{children}</RadarContext.Provider>
}

export function useRadar() {
  const ctx = useContext(RadarContext)
  if (!ctx) throw new Error('useRadar deve ser usado dentro de RadarProvider')
  return ctx
}
