export default function StatCard({ titulo, valor, sub, tom = 'neutro', icon }) {
  const tons = {
    neutro: 'text-white',
    perigo: 'text-risk-critico',
    alerta: 'text-risk-alto',
    ok: 'text-risk-baixo',
    accent: 'text-accent',
  }
  return (
    <div className="rounded-xl border border-graphite-600 bg-graphite-800 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{titulo}</p>
        {icon && <span className="text-slate-500">{icon}</span>}
      </div>
      <p className={`mt-2 text-3xl font-extrabold ${tons[tom]}`}>{valor}</p>
      {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
    </div>
  )
}
