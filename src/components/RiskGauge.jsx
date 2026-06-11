// Medidor de score 0-100 em arco semicircular (SVG, sem dependencia).
function corPorScore(score) {
  if (score >= 75) return '#EF4444'
  if (score >= 50) return '#F97316'
  if (score >= 25) return '#FACC15'
  return '#22C55E'
}

export default function RiskGauge({ score = 0, label = 'Risco da equipe' }) {
  const raio = 80
  const circ = Math.PI * raio // meia circunferencia
  const offset = circ * (1 - score / 100)
  const cor = corPorScore(score)

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 200 110" className="w-full max-w-[220px]">
        <path
          d="M20 100 A80 80 0 0 1 180 100"
          fill="none"
          stroke="#26313F"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M20 100 A80 80 0 0 1 180 100"
          fill="none"
          stroke={cor}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s ease' }}
        />
        <text x="100" y="88" textAnchor="middle" className="fill-white" fontSize="34" fontWeight="800">
          {score}
        </text>
        <text x="100" y="104" textAnchor="middle" className="fill-slate-400" fontSize="11">
          / 100
        </text>
      </svg>
      <p className="mt-1 text-sm font-medium text-slate-400">{label}</p>
    </div>
  )
}
