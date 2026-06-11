import { Link } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'
import { recomendarAcoes } from '../data/recomendacoes'

const PRIORIDADE_ORDEM = { imediata: 0, alta: 1, media: 2, baixa: 3 }
const PRIORIDADE_ESTILO = {
  imediata: 'border-risk-critico/40 bg-risk-critico/10 text-risk-critico',
  alta: 'border-risk-alto/40 bg-risk-alto/10 text-risk-alto',
  media: 'border-risk-medio/40 bg-risk-medio/10 text-risk-medio',
  baixa: 'border-risk-baixo/40 bg-risk-baixo/10 text-risk-baixo',
}
const PRIORIDADE_LABEL = {
  imediata: 'Imediata',
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
}

export default function Plano() {
  const { resultados } = useRadar()

  if (resultados.length === 0) {
    return (
      <div className="animate-fade-in rounded-xl border border-graphite-600 bg-graphite-800 p-8 text-center">
        <p className="text-slate-300">Execute uma verificação para gerar o plano de ação.</p>
        <Link
          to="/scan"
          className="mt-4 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Executar Verificação
        </Link>
      </div>
    )
  }

  // Achata todas as acoes de todos os membros e ordena por prioridade.
  const itens = []
  for (const r of resultados) {
    for (const a of recomendarAcoes(r)) {
      itens.push({ ...a, membro: r.membro })
    }
  }
  itens.sort(
    (a, b) => (PRIORIDADE_ORDEM[a.prioridade] ?? 9) - (PRIORIDADE_ORDEM[b.prioridade] ?? 9)
  )

  const imediatas = itens.filter((i) => i.prioridade === 'imediata').length

  return (
    <div className="animate-fade-in">
      <h1 className="mb-1 text-2xl font-extrabold text-white">Plano de Ação Priorizado</h1>
      <p className="mb-6 text-sm text-slate-400">
        {itens.length} ações recomendadas · {imediatas} de prioridade imediata.
      </p>

      <ol className="space-y-3">
        {itens.map((item, i) => (
          <li
            key={i}
            className={`flex items-start gap-3 rounded-xl border bg-graphite-800 p-4 ${
              PRIORIDADE_ESTILO[item.prioridade] || ''
            }`}
          >
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-graphite-900 text-xs font-bold text-slate-300">
              {i + 1}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-white">{item.titulo}</span>
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${PRIORIDADE_ESTILO[item.prioridade]}`}>
                  {PRIORIDADE_LABEL[item.prioridade]}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{item.detalhe}</p>
              <p className="mt-1 text-xs text-slate-500">
                Membro: {item.membro.nome} ({item.membro.email})
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <Link
          to="/relatorio"
          className="inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          Gerar relatório executivo
        </Link>
      </div>
    </div>
  )
}
