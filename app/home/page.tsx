'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()
  const [todayMood, setTodayMood] = useState<string | null>(null)
  const [moodHistory, setMoodHistory] = useState<number[]>([])

  const moodEmojis = ['😔', '😕', '😐', '🙂', '😊']
  const moodValues = [1, 2, 3, 4, 5]

  // Load mood history on start
  useEffect(() => {
    const saved = localStorage.getItem('mood_history')
    if (saved) {
      setMoodHistory(JSON.parse(saved))
    }
    
    const today = new Date().toDateString()
    const savedMood = localStorage.getItem(`mood_${today}`)
    if (savedMood) {
      setTodayMood(savedMood)
    }
  }, [])

  // Save mood when selected
  const handleMoodSelect = (emoji: string, value: number) => {
    const today = new Date().toDateString()
    localStorage.setItem(`mood_${today}`, emoji)
    setTodayMood(emoji)
    
    // Update history (keep last 7 days)
    const newHistory = [...moodHistory, value].slice(-7)
    setMoodHistory(newHistory)
    localStorage.setItem('mood_history', JSON.stringify(newHistory))
  }

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'morning 🌤'
    if (hour < 17) return 'afternoon ☀️'
    return 'evening 🌙'
  }

  // Daily tips
  const tips = [
    "Take 3 deep breaths. In through nose, out through mouth.",
    "Name 5 things you can see around you right now.",
    "Drink a glass of water. You deserve to stay hydrated.",
    "Close your eyes for 60 seconds. Just rest.",
    "Write down one thing you're grateful for today."
  ]
  const [dailyTip] = useState(tips[new Date().getDay() % tips.length])

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-sm mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Good {getGreeting()}</h1>
          <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
            <span className="text-teal-600 font-bold">👤</span>
          </div>
        </div>

        {/* Mood Check-in Card */}
        <div className="bg-gradient-to-br from-teal-100 to-teal-50 rounded-2xl p-6 mb-6">
          <h3 className="font-semibold mb-3">How are you feeling today?</h3>
          {todayMood ? (
            <div className="text-center py-4">
              <div className="text-4xl mb-2">{todayMood}</div>
              <p className="text-teal-600 font-semibold">✓ Checked in today</p>
            </div>
          ) : (
            <div className="flex justify-around">
              {moodEmojis.map((emoji, i) => (
                <button
                  key={emoji}
                  onClick={() => handleMoodSelect(emoji, moodValues[i])}
                  className="text-3xl hover:scale-110 transition-transform"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div onClick={() => window.location.href = '/chat'} className="bg-white rounded-2xl p-4 text-center shadow-sm cursor-pointer hover:shadow-md transition">
            <div className="text-3xl mb-2">💬</div>
            <p className="font-medium">Talk to AI</p>
          </div>
          <div onClick={() => window.location.href = '/journal'} className="bg-white rounded-2xl p-4 text-center shadow-sm cursor-pointer hover:shadow-md transition">
            <div className="text-3xl mb-2">📓</div>
            <p className="font-medium">Journal</p>
          </div>
        </div>

        {/* Mood Chart */}
        {moodHistory.length > 0 && (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
            <h3 className="font-semibold mb-3">Your week at a glance</h3>
            <div className="flex items-end justify-around h-32">
              {moodHistory.map((value, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div 
                    className="w-8 bg-teal-500 rounded-t-lg transition-all"
                    style={{ height: `${value * 12}px` }}
                  />
                  <span className="text-xs text-gray-500">
                    {['M','T','W','T','F','S','S'][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Daily Tip */}
        <div className="bg-purple-50 rounded-2xl p-4">
          <div className="flex gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <p className="font-semibold mb-1">Today's micro-tip</p>
              <p className="text-sm text-gray-600">{dailyTip}</p>
            </div>
          </div>
        </div>

        {/* Crisis Support Button */}
        <div className="mt-6">
          <button 
            onClick={() => window.location.href = '/crisis'}
            className="w-full bg-red-50 text-red-600 p-3 rounded-2xl font-semibold border border-red-200"
          >
            🆘 Need immediate support?
          </button>
        </div>
      </div>
    </div>
  )
}