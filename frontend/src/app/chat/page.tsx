'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTIONS = [
  '¿Qué es la Chancenkarte y cómo funciona?',
  '¿Cuánto dinero necesito para la cuenta bloqueada?',
  '¿Mi título de ingeniero está reconocido en Alemania?',
  '¿Cuándo debo hacer el Anmeldung al llegar?',
  '¿Puedo trabajar con la Chancenkarte?',
  '¿Qué pasa si me rechazan la visa?',
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || loading) return

    const userMessage: Message = { role: 'user', content: messageText }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })

      const data = await res.json()

      if (data.error) {
        setMessages([...newMessages, { role: 'assistant', content: `⚠️ ${data.error}` }])
      } else {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }])
      }
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: '⚠️ Error de conexión. Intenta de nuevo.' }])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-klar-sand/30 px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-xl font-bold text-klar-blue">💬 Pregúntale a Klar</h1>
          <p className="text-xs text-klar-gray-text">Tu asistente de migración a Alemania. Pregunta lo que quieras — como le preguntarías a un amigo.</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Empty state */}
          {messages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-4xl mb-4">🇩🇪</p>
              <p className="text-lg font-medium text-klar-blue mb-2">¿Qué quieres saber?</p>
              <p className="text-sm text-klar-gray-text mb-8">Pregúntame sobre visas, documentos, costos, trámites — lo que necesites.</p>

              {/* Suggestions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-left max-w-lg mx-auto">
                {SUGGESTIONS.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(suggestion)}
                    className="px-3 py-2 text-xs text-klar-gray-text border border-klar-sand/50 rounded-lg hover:border-klar-orange/50 hover:text-klar-orange transition-colors text-left"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-klar-orange text-white rounded-br-sm'
                  : 'bg-klar-cream/80 border border-klar-sand/30 text-klar-blue rounded-bl-sm'
              }`}>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-klar-cream/80 border border-klar-sand/30 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-klar-gray-text/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-klar-gray-text/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-klar-gray-text/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-klar-sand/30 px-6 py-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage() }}
            className="flex gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta..."
              disabled={loading}
              className="flex-1 px-4 py-3 border border-klar-sand/50 rounded-full text-sm focus:outline-none focus:border-klar-orange disabled:opacity-50 bg-klar-cream/30"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-5 py-3 bg-klar-orange text-white rounded-full text-sm font-medium hover:bg-orange-600 disabled:opacity-50 disabled:hover:bg-klar-orange transition-colors"
            >
              Enviar
            </button>
          </form>
          <p className="text-[10px] text-klar-gray-text text-center mt-2">
            Klar es una guía informativa, no asesoría legal. Verifica siempre con fuentes oficiales.
          </p>
        </div>
      </div>
    </main>
  )
}
