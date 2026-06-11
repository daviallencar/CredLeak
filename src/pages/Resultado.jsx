import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'
import MemberRow from '../components/MemberRow'
import RiskBadge from '../components/RiskBadge'
import { explicarRisco, recomendarAcoes } from '../data/recomendacoes'

function DetalheMembro({ resultado }) {
  const { membro, breaches, senha } = resultado
  const acoes = recomendarAcoes(resultado)
  return (
    <div className="rounded-xl border border-graphite-600 bg-graphite-800 p-5 animate-fade-in">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="font-bold text-white">{membro.nome}</p>
          <p className="font-mono text-xs text-slate-400">{membro.email}</p>
        </div>
        <RiskBadge severidade={resultado.severidade} score={resultado.score} />
      </div>

      <p className="mb-4 rounded-lg bg-graphite-900 p-3 text-sm text-slate-300">
        {explicarRisco(resultado)}
      </p>

      <div className="mb-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">Senha</p>
        {senha?.vazada ? (
          <p className="text-sm text-risk-critico">
            Encontrada em vazamentos
            {senha.contagem ? ` (${senha.contagem.toLocaleString('pt-BR')} ocorrências)` : ''}
            {senha.online === false && ' — verificação offline (fallback)'}
          </p>
        ) : (
          <p className="text-sm text-risk-baixo">Não encontrada em vazamentos conhecidos</p>
        )}
      </div>

      <div className="mb-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">
          Vazamentos do e-mail ({breaches.length})
        </p>
        {breaches.length === 0 ? (
          <p className="text-sm text-slate-500">Nenhum vazamento registrado.</p>
        ) : (
          <ul className="space-y-1.5">
            {breaches.map((b, i) => (
              <li key={i} className="rounded-lg bg-graphite-900 px-3 py-2 text-sm">
                <span className="font-semibold text-white">{b.nome}</span>
                <span className="text-slate-500"> · {b.ano}</span>
                <p className="text-xs text-slate-400">
                  {b.tiposDados.join(', ')}
                  {b.senhaEmTextoClaro && (
                    <span className="ml-1 font-semibold text-risk-critico">· senha em texto claro</span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400">
          Ações recomendadas
        </p>
        <ul className="space-y-1.5">
          {acoes.map((a, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-300">
              <span className="text-accent">→</span>
              <span>
                <strong className="text-white">{a.titulo}.</strong> {a.detalhe}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Resultado() {
  const { resultados } = useRadar()
  const [selecionado, setSelecionado] = useState(null)

  if (resultados.length === 0) {
    return (
      <div className="animate-fade-in rounded-xl border border-graphite-600 bg-graphite-800 p-8 text-center">
        <p className="text-slate-300">Nenhum resultado disponível.</p>
        <Link
          to="/scan"
          className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Executar Verificação
        </Link>
      </div>
    )
  }

  const ordenados = [...resultados].sort((a, b) => b.score - a.score)

  return (
    <div className="animate-fade-in">
      <h1 className="mb-1 text-2xl font-extrabold text-white">Resultados da Verificação</h1>
      <p className="mb-6 text-sm text-slate-400">Clique em um membro para ver detalhes e recomendações.</p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 overflow-hidden rounded-xl border border-graphite-600 bg-graphite-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-graphite-700 text-xs uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Membro</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3 text-center">Senha</th>
                  <th className="px-4 py-3 text-center">Breaches</th>
                  <th className="px-4 py-3 text-center">MFA</th>
                  <th className="px-4 py-3">Risco</th>
                </tr>
              </thead>
              <tbody>
                {ordenados.map((r) => (
                  <MemberRow
                    key={r.membro.id}
                    resultado={r}
                    onSelecionar={setSelecionado}
                    selecionado={selecionado?.membro.id === r.membro.id}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          {selecionado ? (
            <DetalheMembro resultado={selecionado} />
          ) : (
            <div className="rounded-xl border border-dashed border-graphite-600 bg-graphite-800/50 p-8 text-center text-sm text-slate-500">
              Selecione um membro para ver detalhes.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
