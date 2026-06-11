import { useNavigate } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'

export default function Scan() {
  const navigate = useNavigate()
  const { equipe, executarScan, escaneando, progresso, scanOnline, ultimoScan } = useRadar()

  const iniciar = async () => {
    await executarScan()
    navigate('/resultado')
  }

  return (
    <div className="mx-auto max-w-2xl animate-fade-in">
      <h1 className="text-2xl font-extrabold text-white">Verificação de Credenciais</h1>
      <p className="mt-1 text-sm text-slate-400">
        Checa e-mails contra a base de vazamentos e senhas de teste contra a API Pwned Passwords.
      </p>

      <div className="mt-6 rounded-xl border border-graphite-600 bg-graphite-800 p-6">
        <div className="relative mx-auto mb-6 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border border-graphite-600">
          <span className="absolute h-24 w-24 rounded-full border border-accent/30" />
          <span className="absolute h-16 w-16 rounded-full border border-accent/50" />
          <span className="h-3 w-3 rounded-full bg-risk-critico" />
          {escaneando && (
            <span className="pointer-events-none absolute inset-x-0 h-1/2 animate-scan bg-gradient-to-b from-accent/30 to-transparent" />
          )}
          {escaneando && <span className="absolute h-32 w-32 animate-pulse-ring rounded-full border border-accent/40" />}
        </div>

        {escaneando ? (
          <div>
            <div className="mb-2 flex justify-between text-sm text-slate-300">
              <span>Verificando {equipe.length} credenciais...</span>
              <span className="text-accent">{progresso}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-graphite-700">
              <div
                className="h-full rounded-full bg-accent transition-all duration-200"
                style={{ width: `${progresso}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-slate-300">
              Pronto para verificar <strong className="text-white">{equipe.length}</strong> membros.
            </p>
            <button
              onClick={iniciar}
              disabled={equipe.length === 0}
              className="mt-4 rounded-lg bg-accent px-6 py-2.5 font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-40"
            >
              Iniciar Verificação
            </button>
            {ultimoScan && (
              <p className="mt-3 text-xs text-slate-500">
                Último scan: {new Date(ultimoScan).toLocaleString('pt-BR')}
                {scanOnline ? '' : ' (modo offline / fallback)'}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 rounded-lg border border-graphite-700 bg-graphite-900 p-4 text-xs leading-relaxed text-slate-400">
        <p className="mb-1 font-semibold text-slate-300">Como funciona (privacy by design)</p>
        A senha de teste é convertida em hash SHA-1 localmente; apenas os 5 primeiros caracteres do
        hash são enviados à API (k-anonymity). A senha em si nunca trafega pela rede. A verificação
        de e-mail usa uma base fictícia para fins didáticos.
      </div>
    </div>
  )
}
