import { NavLink, Link } from 'react-router-dom'
import { useRadar } from '../context/RadarContext'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center">
        <span className="absolute h-9 w-9 rounded-full border border-accent/30" />
        <span className="absolute h-6 w-6 rounded-full border border-accent/50" />
        <span className="h-2 w-2 rounded-full bg-risk-critico" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">
        CredLeak <span className="text-accent">Radar</span>
      </span>
    </Link>
  )
}

const LINKS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/equipe', label: 'Equipe' },
  { to: '/scan', label: 'Verificação' },
  { to: '/resultado', label: 'Resultados' },
  { to: '/plano', label: 'Plano' },
  { to: '/relatorio', label: 'Relatório' },
]

export default function Layout({ children }) {
  const { ultimoScan } = useRadar()

  return (
    <div className="min-h-screen bg-graphite">
      <header className="no-print sticky top-0 z-20 border-b border-graphite-700 bg-graphite/95 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Logo />
            <span className="text-xs text-slate-500">
              {ultimoScan
                ? `Último scan: ${new Date(ultimoScan).toLocaleString('pt-BR')}`
                : 'Nenhum scan executado'}
            </span>
          </div>
          <nav className="mt-3 flex flex-wrap gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent/15 text-accent'
                      : 'text-slate-400 hover:bg-graphite-700 hover:text-slate-200'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  )
}
