import { Link } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'
import { artigosLGPD } from '../data/lgpd'
import { resumoExecutivoEstatico } from '../data/recomendacoes'
import RiskBadge from '../components/RiskBadge'

export default function Relatorio() {
  const { resultados, agregado, ultimoScan } = useRadar()

  if (resultados.length === 0) {
    return (
      <div className="animate-fade-in rounded-xl border border-graphite-600 bg-graphite-800 p-8 text-center">
        <p className="text-slate-300">Execute uma verificação para gerar o relatório.</p>
        <Link
          to="/scan"
          className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Executar Verificação
        </Link>
      </div>
    )
  }

  const resumo = resumoExecutivoEstatico(agregado)
  const ordenados = [...resultados].sort((a, b) => b.score - a.score)

  return (
    <div className="animate-fade-in">
      <div className="no-print mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-white">Relatório Executivo</h1>
        <button
          onClick={() => window.print()}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Exportar / Imprimir
        </button>
      </div>

      <div className="rounded-xl border border-graphite-600 bg-graphite-800 p-6 print:border-0 print:bg-white print:text-black">
        <div className="mb-4 border-b border-graphite-700 pb-4 print:border-gray-300">
          <h2 className="text-xl font-bold text-white print:text-black">
            CredLeak Radar — Relatório de Exposição de Credenciais
          </h2>
          <p className="text-xs text-slate-400 print:text-gray-600">
            Gerado em {new Date().toLocaleString('pt-BR')}
            {ultimoScan && ` · Scan: ${new Date(ultimoScan).toLocaleString('pt-BR')}`}
          </p>
        </div>

        <section className="mb-6">
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">Sumário Executivo</h3>
          <p className="leading-relaxed text-slate-300 print:text-black">{resumo}</p>
        </section>

        <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ['Analisados', agregado.total],
            ['Expostos', agregado.expostos],
            ['Críticos', agregado.criticos],
            ['Score', `${agregado.scoreEquipe}/100`],
          ].map(([t, v]) => (
            <div key={t} className="rounded-lg bg-graphite-900 p-3 print:bg-gray-100">
              <p className="text-xs text-slate-400 print:text-gray-600">{t}</p>
              <p className="text-xl font-extrabold text-white print:text-black">{v}</p>
            </div>
          ))}
        </section>

        <section className="mb-6">
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">
            Detalhamento por Membro
          </h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-graphite-700 text-xs uppercase text-slate-400 print:text-gray-600">
                <th className="py-2">Membro</th>
                <th className="py-2 text-center">Senha vazada</th>
                <th className="py-2 text-center">Breaches</th>
                <th className="py-2 text-center">MFA</th>
                <th className="py-2">Risco</th>
              </tr>
            </thead>
            <tbody>
              {ordenados.map((r) => (
                <tr key={r.membro.id} className="border-b border-graphite-700 last:border-0 print:text-black">
                  <td className="py-2">
                    <span className="font-semibold text-white print:text-black">{r.membro.nome}</span>
                    <span className="block font-mono text-xs text-slate-400 print:text-gray-600">
                      {r.membro.email}
                    </span>
                  </td>
                  <td className="py-2 text-center">{r.senha?.vazada ? 'Sim' : 'Não'}</td>
                  <td className="py-2 text-center">{r.breaches.length}</td>
                  <td className="py-2 text-center">{r.membro.mfa ? 'Sim' : 'Não'}</td>
                  <td className="py-2">
                    <RiskBadge severidade={r.severidade} score={r.score} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-accent">
            Conformidade Regulatória (LGPD)
          </h3>
          <ul className="space-y-2">
            {artigosLGPD.map((a) => (
              <li key={a.artigo} className="rounded-lg bg-graphite-900 p-3 print:bg-gray-100">
                <p className="text-sm font-semibold text-white print:text-black">
                  {a.artigo} — {a.titulo}
                </p>
                <p className="text-xs text-slate-400 print:text-gray-700">{a.texto}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500 print:text-gray-600">
            A exposição de credenciais pode caracterizar incidente de segurança sujeito a comunicação
            à ANPD e aos titulares (Art. 48). Recomenda-se rotação imediata das credenciais
            comprometidas e ativação de MFA.
          </p>
        </section>
      </div>
    </div>
  )
}
