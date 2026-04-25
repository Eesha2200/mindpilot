'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm here for you. How are you feeling right now?" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showCrisis, setShowCrisis] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const crisisKeywords = ['hurt myself', 'suicide', 'kill myself', 'self harm', 'end it']

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user' as const, content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] })
      })

      const reader = response.body!.getReader()
      const decoder = new TextDecoder()

      setMessages(prev => [...prev, { role: 'assistant', content: '' }])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        setMessages(prev => {
          const newMessages = [...prev]
          newMessages[newMessages.length - 1].content += chunk
          return [...newMessages]
        })
      }

    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm having trouble connecting. Please try again. 🙏" 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  if (showCrisis) {
    return (
      <div className="min-h-screen bg-red-50 p-4 flex items-center justify-center">
        <div className="bg-white rounded-2xl p-6 max-w-sm">
          <h2 className="text-xl font-bold mb-3">I hear you. You matter. ❤️</h2>
          <p className="mb-4">Please reach out right now:</p>
          <button 
            onClick={() => window.location.href = 'tel:920033360'}
            className="bg-red-600 text-white p-3 rounded-xl w-full mb-3 font-semibold"
          >
            📞 Call 920033360
          </button>
          <button 
            onClick={() => router.push('/crisis')}
            className="bg-teal-600 text-white p-3 rounded-xl w-full mb-3 font-semibold"
          >
            🆘 Go to Crisis Center
          </button>
          <button 
            onClick={() => setShowCrisis(false)}
            className="border p-3 rounded-xl w-full"
          >
            ← Back to chat
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white p-4 border-b sticky top-0">
        <button onClick={() => router.back()} className="text-2xl mb-2">←</button>
        <div className="flex items-center gap-2">
          <h1 className="font-bold text-xl">MindPilot AI</h1>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-500">Online</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">Private • Not a therapist • Here to listen</p>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                <span>🧠</span>
              </div>
            )}
            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-teal-600 text-white' : 'bg-white shadow-sm'}`}>
              {msg.content || (isLoading && idx === messages.length - 1 ? '...' : '')}
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.content && (
          <div className="flex justify-start">
            <div className="bg-white shadow-sm rounded-2xl p-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies (first message only) */}
      {messages.length === 1 && (
        <div className="bg-white border-t p-4">
          <div className="flex flex-wrap gap-2">
            {["I'm stressed about exams", "I'm feeling lonely", "I just need to vent", "I'm not sure how I feel"].map(reply => (
              <button
                key={reply}
                onClick={() => {
                  setInput(reply)
                  sendMessage()
                }}
                className="px-4 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white p-4 border-t">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 p-3 border rounded-2xl focus:outline-none focus:border-teal-600"
            disabled={isLoading}
          />
          <button 
            onClick={sendMessage} 
            disabled={isLoading || !input.trim()}
            className="bg-teal-600 text-white px-6 rounded-2xl disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}