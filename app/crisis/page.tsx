'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function CrisisPage() {
  const router = useRouter()
  const [breathPhase, setBreathPhase] = useState<'in' | 'hold' | 'out'>('in')
  const [breathText, setBreathText] = useState('Breathe in...')
  const [scale, setScale] = useState(1)

  // Breathing exercise animation
  useEffect(() => {
    const interval = setInterval(() => {
      setBreathPhase(prev => {
        if (prev === 'in') {
          setBreathText('Hold...')
          setScale(1.5)
          return 'hold'
        }
        if (prev === 'hold') {
          setBreathText('Breathe out...')
          setScale(1)
          return 'out'
        }
        setBreathText('Breathe in...')
        setScale(1.2)
        return 'in'
      })
    }, 4000)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-sm mx-auto">
        {/* Back button */}
        <button onClick={() => router.back()} className="text-2xl mb-4">←</button>

        {/* Header */}
        <h1 className="text-2xl font-bold mb-2">You reached out.</h1>
        <p className="text-gray-600 mb-8">That takes courage. You're not alone.</p>

        {/* Breathing Exercise */}
        <div className="bg-gradient-to-br from-teal-100 to-teal-50 rounded-2xl p-6 mb-6 text-center">
          <div 
            className="w-32 h-32 mx-auto rounded-full bg-teal-200 flex items-center justify-center mb-4 transition-all duration-1000"
            style={{ transform: `scale(${scale})` }}
          >
            <div className="w-20 h-20 rounded-full bg-teal-400"></div>
          </div>
          <p className="text-xl font-semibold mb-2">{breathText}</p>
          <p className="text-sm text-gray-600">Box breathing — takes 60 seconds</p>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="text-3xl">📞</div>
            <div className="flex-1">
              <h3 className="font-bold text-red-700">Saudi Crisis & Suicide Prevention</h3>
              <p className="text-2xl font-bold text-red-600 my-2">920033360</p>
              <p className="text-xs text-gray-600 mb-3">Available 24/7 in Arabic and English</p>
              <button 
                onClick={() => window.location.href = 'tel:920033360'}
                className="w-full bg-red-600 text-white py-2 rounded-xl font-semibold"
              >
                Call Now
              </button>
            </div>
          </div>
        </div>

        {/* University Support */}
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 mb-4">
          <div className="flex items-start gap-3">
            <div className="text-3xl">🏛️</div>
            <div className="flex-1">
              <h3 className="font-bold text-teal-700">Campus Counseling Center</h3>
              <p className="text-sm text-gray-600 mb-3">Free, confidential, for students</p>
              <select 
                onChange={(e) => alert(`Contact: ${e.target.value}`)}
                className="w-full p-2 border rounded-xl bg-white"
                defaultValue=""
              >
                <option value="" disabled>Select your university</option>
                <option value="011 467 0000">King Saud University</option>
                <option value="012 640 0000">King Abdulaziz University</option>
                <option value="011 823 4444">Princess Nourah University</option>
              </select>
            </div>
          </div>
        </div>

        {/* Online Support */}
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="text-3xl">💬</div>
            <div className="flex-1">
              <h3 className="font-bold text-purple-700">Tadawi Mental Health Platform</h3>
              <p className="text-sm text-gray-600 mb-3">Saudi-based professional support</p>
              <button 
                onClick={() => window.open('https://tadawi.com', '_blank')}
                className="w-full bg-purple-600 text-white py-2 rounded-xl font-semibold"
              >
                Visit Website
              </button>
            </div>
          </div>
        </div>

        {/* Coping Tools */}
        <h3 className="font-bold mb-3">Quick Coping Tools</h3>
        <div className="flex gap-3 overflow-x-auto pb-4">
          {[
            { name: '5-4-3-2-1', emoji: '👁️', action: () => alert('Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste') },
            { name: 'Write it out', emoji: '✍️', action: () => router.push('/journal') },
            { name: 'Call a friend', emoji: '👥', action: () => alert('Reach out to someone you trust') },
          ].map(tool => (
            <button
              key={tool.name}
              onClick={tool.action}
              className="bg-white rounded-2xl p-4 text-center min-w-[120px] shadow-sm"
            >
              <div className="text-3xl mb-2">{tool.emoji}</div>
              <p className="text-sm font-medium">{tool.name}</p>
            </button>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-400 text-xs mt-8">
          This screen is always free. Always accessible. ♡
        </p>
      </div>
    </div>
  )
}