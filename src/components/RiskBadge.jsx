const ESTILOS = {
  'Crítico': 'bg-risk-critico/15 text-risk-critico border-risk-critico/40',
  'Alto': 'bg-risk-alto/15 text-risk-alto border-risk-alto/40',
  'Médio': 'bg-risk-medio/15 text-risk-medio border-risk-medio/40',
  'Baixo': 'bg-risk-baixo/15 text-risk-baixo border-risk-baixo/40',
}

export default function RiskBadge({ severidade, score }) {
  const classe = ESTILOS[severidade] || 'bg-graphite-500/30 text-slate-300 border-graphite-500'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${classe}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {severidade}
      {typeof score === 'number' && <span className="opacity-70">({score})</span>}
    </span>
  )
}
