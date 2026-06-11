import RiskBadge from './RiskBadge'

// Linha de resultado por membro na tabela de Resultado.
export default function MemberRow({ resultado, onSelecionar, selecionado }) {
  const { membro, breaches, senha, score, severidade } = resultado
  return (
    <tr
      onClick={() => onSelecionar?.(resultado)}
      className={`cursor-pointer border-b border-graphite-700 transition-colors last:border-0 hover:bg-graphite-700/50 ${
        selecionado ? 'bg-graphite-700/60' : ''
      }`}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
            {membro.nome.charAt(0)}
          </span>
          <div>
            <p className="font-semibold text-white">{membro.nome}</p>
            <p className="font-mono text-xs text-slate-400">{membro.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-sm">
        <span className="text-slate-300">{membro.cargo}</span>
        {membro.nivelAcesso === 'admin' && (
          <span className="ml-2 rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
            ADMIN
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-center">
        {senha?.vazada ? (
          <span className="text-risk-critico" title={`${senha.contagem?.toLocaleString('pt-BR')} ocorrências`}>
            Vazada
          </span>
        ) : (
          <span className="text-risk-baixo">OK</span>
        )}
      </td>
      <td className="px-4 py-3 text-center text-slate-300">{breaches.length}</td>
      <td className="px-4 py-3 text-center">
        {membro.mfa ? (
          <span className="text-risk-baixo">Sim</span>
        ) : (
          <span className="text-risk-alto">Não</span>
        )}
      </td>
      <td className="px-4 py-3">
        <RiskBadge severidade={severidade} score={score} />
      </td>
    </tr>
  )
}
