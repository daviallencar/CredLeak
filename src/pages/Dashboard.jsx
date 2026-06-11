import { Link } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'
import StatCard from '../components/StatCard'
import RiskGauge from '../components/RiskGauge'
import RiskBadge from '../components/RiskBadge'
import CredAssist from '../components/CredAssist'

export default function Dashboard() {
  const { equipe, resultados, agregado, ultimoScan } = useRadar()
  const semScan = resultados.length === 0

  const topRiscos = [...resultados].sort((a, b) => b.score - a.score).slice(0, 3)

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-white">Painel de Exposição de Credenciais</h1>
        <p className="text-sm text-slate-400">
          Monitoramento de vazamentos da equipe e priorização de risco.
        </p>
      </div>

      {semScan ? (
        <div className="rounded-xl border border-graphite-600 bg-graphite-800 p-8 text-center">
          <p className="text-slate-300">
            Nenhuma verificação executada ainda. Você tem{' '}
            <strong className="text-white">{equipe.length}</strong> membros cadastrados.
          </p>
          <Link
            to="/scan"
            className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Executar Verificação
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard titulo="Membros analisados" valor={agregado.total} tom="accent" />
            <StatCard
              titulo="Credenciais expostas"
              valor={`${agregado.expostos} / ${agregado.total}`}
              tom={agregado.expostos > 0 ? 'alerta' : 'ok'}
            />
            <StatCard
              titulo="Risco crítico"
              valor={agregado.criticos}
              tom={agregado.criticos > 0 ? 'perigo' : 'ok'}
              sub="exigem ação imediata"
            />
            <StatCard titulo="Score da equipe" valor={`${agregado.scoreEquipe}`} sub="0 = seguro, 100 = crítico" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="flex items-center justify-center rounded-xl border border-graphite-600 bg-graphite-800 p-6">
              <RiskGauge score={agregado.scoreEquipe} />
            </div>

            <div className="lg:col-span-2 rounded-xl border border-graphite-600 bg-graphite-800 p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-bold text-white">Maiores riscos</h2>
                <Link to="/resultado" className="text-xs font-semibold text-accent hover:underline">
                  Ver todos
                </Link>
              </div>
              <ul className="space-y-2">
                {topRiscos.map((r) => (
                  <li
                    key={r.membro.id}
                    className="flex items-center justify-between rounded-lg bg-graphite-900 px-3 py-2.5"
                  >
                    <div>
                      <p className="font-semibold text-white">{r.membro.nome}</p>
                      <p className="font-mono text-xs text-slate-400">{r.membro.email}</p>
                    </div>
                    <RiskBadge severidade={r.severidade} score={r.score} />
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-2">
                <Link
                  to="/plano"
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  Ver plano de ação
                </Link>
                <Link
                  to="/relatorio"
                  className="rounded-lg border border-graphite-600 px-4 py-2 text-sm font-semibold text-slate-300 transition-colors hover:border-accent/50"
                >
                  Relatório executivo
                </Link>
              </div>
            </div>
          </div>

          {ultimoScan && (
            <p className="mt-4 text-xs text-slate-500">
              Última verificação: {new Date(ultimoScan).toLocaleString('pt-BR')}
            </p>
          )}
        </>
      )}

      <CredAssist agregado={agregado} resultados={resultados} />
    </div>
  )
}
