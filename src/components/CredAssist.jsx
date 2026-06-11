import { useState, useRef, useEffect } from 'react'
import { responderPergunta } from '../data/recomendacoes'

function BotIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="8" width="16" height="11" rx="3" />
      <path d="M12 8V4M9 4h6" strokeLinecap="round" />
      <circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9.5 16h5" strokeLinecap="round" />
    </svg>
  )
}

export default function CredAssist({ agregado, resultados }) {
  const [aberto, setAberto] = useState(false)
  const [input, setInput] = useState('')
  const [mensagens, setMensagens] = useState([
    {
      autor: 'bot',
      texto:
        'Olá! Sou o CredAssist — assistente baseado em regras de segurança. Posso priorizar riscos, explicar exposições e sugerir ações. Tente: "quem é prioridade?", "resumo da equipe" ou "Diego Souza".',
    },
  ])
  const fimRef = useRef(null)

  useEffect(() => {
    fimRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensagens])

  function enviar(e) {
    e?.preventDefault()
    const pergunta = input.trim()
    if (!pergunta) return

    const resposta = responderPergunta(pergunta, agregado, resultados)
    setMensagens((prev) =>
      [...prev, { autor: 'user', texto: pergunta }, { autor: 'bot', texto: resposta }].slice(-8)
    )
    setInput('')
  }

  return (
    <>
      {!aberto && (
        <button
          onClick={() => setAberto(true)}
          className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-accent px-4 py-3 font-semibold text-white shadow-xl shadow-accent/20 transition-transform hover:scale-105"
        >
          <BotIcon className="h-6 w-6" />
          CredAssist
        </button>
      )}

      {aberto && (
        <div className="no-print fixed bottom-5 right-5 z-40 flex h-[30rem] w-80 max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-graphite-600 bg-graphite-800 shadow-2xl animate-slide-in">
          <div className="flex items-center justify-between border-b border-graphite-700 bg-graphite-900 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
                <BotIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">CredAssist</p>
                <p className="text-[10px] text-slate-400">Assistente por regras (expert system)</p>
              </div>
            </div>
            <button
              onClick={() => setAberto(false)}
              className="text-slate-400 transition-colors hover:text-white"
              aria-label="Fechar"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {mensagens.map((m, i) => (
              <div key={i} className={`flex ${m.autor === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm ${
                    m.autor === 'user'
                      ? 'rounded-br-sm bg-accent text-white'
                      : 'rounded-bl-sm bg-graphite-700 text-slate-200'
                  }`}
                >
                  {m.texto}
                </div>
              </div>
            ))}
            <div ref={fimRef} />
          </div>

          <form onSubmit={enviar} className="border-t border-graphite-700 p-3">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pergunte sobre os riscos..."
                className="flex-1 rounded-lg border border-graphite-600 bg-graphite-900 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-accent"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white transition-colors hover:bg-accent-dark disabled:opacity-40"
                aria-label="Enviar"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m22 2-7 20-4-9-9-4 20-7z" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
