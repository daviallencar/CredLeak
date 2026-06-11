import { useState } from 'react'
import { useRadar } from '../context/RadarContext'
import CSVImport from '../components/CSVImport'

export default function Equipe() {
  const { equipe, adicionarMembro, removerMembro, importarCSV, reiniciar } = useRadar()
  const [form, setForm] = useState({
    nome: '',
    email: '',
    cargo: '',
    nivelAcesso: 'padrao',
    mfa: false,
    senhaTeste: '',
  })

  const submeter = (e) => {
    e.preventDefault()
    if (!form.email) return
    adicionarMembro({ ...form, nome: form.nome || form.email })
    setForm({ nome: '', email: '', cargo: '', nivelAcesso: 'padrao', mfa: false, senhaTeste: '' })
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Equipe Monitorada</h1>
          <p className="text-sm text-slate-400">{equipe.length} membros cadastrados.</p>
        </div>
        <button
          onClick={reiniciar}
          className="rounded-lg border border-graphite-600 px-3 py-1.5 text-xs font-semibold text-slate-400 hover:border-accent/50 hover:text-slate-200"
        >
          Restaurar equipe de exemplo
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 overflow-hidden rounded-xl border border-graphite-600 bg-graphite-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-graphite-700 text-xs uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3">Membro</th>
                <th className="px-4 py-3">Cargo</th>
                <th className="px-4 py-3 text-center">Acesso</th>
                <th className="px-4 py-3 text-center">MFA</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {equipe.map((m) => (
                <tr key={m.id} className="border-b border-graphite-700 last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-white">{m.nome}</p>
                    <p className="font-mono text-xs text-slate-400">{m.email}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{m.cargo}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-semibold ${
                        m.nivelAcesso === 'admin'
                          ? 'bg-accent/15 text-accent'
                          : 'bg-graphite-600 text-slate-300'
                      }`}
                    >
                      {m.nivelAcesso}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {m.mfa ? (
                      <span className="text-risk-baixo">Sim</span>
                    ) : (
                      <span className="text-risk-alto">Não</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => removerMembro(m.id)}
                      className="text-xs text-slate-500 hover:text-risk-critico"
                    >
                      Remover
                    </button>
                  </td>
                </tr>
              ))}
              {equipe.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    Nenhum membro. Adicione manualmente ou importe um CSV.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="space-y-5">
          <form onSubmit={submeter} className="rounded-xl border border-graphite-600 bg-graphite-800 p-4">
            <h2 className="mb-3 font-bold text-white">Adicionar membro</h2>
            <div className="space-y-3">
              <input
                placeholder="Nome"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="w-full rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none focus:border-accent"
              />
              <input
                placeholder="E-mail *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none focus:border-accent"
              />
              <input
                placeholder="Cargo"
                value={form.cargo}
                onChange={(e) => setForm({ ...form, cargo: e.target.value })}
                className="w-full rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none focus:border-accent"
              />
              <input
                placeholder="Senha de teste (opcional)"
                value={form.senhaTeste}
                onChange={(e) => setForm({ ...form, senhaTeste: e.target.value })}
                className="w-full rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none focus:border-accent"
              />
              <div className="flex items-center gap-3">
                <select
                  value={form.nivelAcesso}
                  onChange={(e) => setForm({ ...form, nivelAcesso: e.target.value })}
                  className="flex-1 rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none focus:border-accent"
                >
                  <option value="padrao">Padrão</option>
                  <option value="admin">Admin</option>
                </select>
                <label className="flex items-center gap-2 text-sm text-slate-300">
                  <input
                    type="checkbox"
                    checked={form.mfa}
                    onChange={(e) => setForm({ ...form, mfa: e.target.checked })}
                    className="h-4 w-4 accent-accent"
                  />
                  MFA
                </label>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-accent py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                Adicionar
              </button>
            </div>
          </form>

          <CSVImport onImportar={importarCSV} />

          <p className="rounded-lg bg-graphite-900 p-3 text-[11px] leading-relaxed text-slate-500">
            A "senha de teste" é usada apenas para a verificação via Pwned Passwords (k-anonymity):
            ela nunca sai do navegador. Use senhas fictícias.
          </p>
        </div>
      </div>
    </div>
  )
}
