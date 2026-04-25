'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function HomePage() {
  const router = useRouter()
  const [todayMood, setTodayMood] = useState<string | null>(null)
  const [greeting, setGreeting] = useState('')

  const moodEmojis = ['😔', '😕', '😐', '🙂', '😊']

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Morning 🌤')
    else if (hour < 17) setGreeting('Afternoon ☀️')
    else setGreeting('Evening 🌙')
    
    const today = new Date().toDateString()
    const savedMood = localStorage.getItem(`mood_${today}`)
    if (savedMood) setTodayMood(savedMood)
  }, [])

  const handleMoodSelect = (emoji: string) => {
    const today = new Date().toDateString()
    localStorage.setItem(`mood_${today}`, emoji)
    setTodayMood(emoji)
  }

  const features = [
    { emoji: '💬', title: 'AI Chat', color: 'from-teal-500 to-teal-600', route: '/chat' },
    { emoji: '📓', title: 'Journal', color: 'from-purple-500 to-purple-600', route: '/journal' },
    { emoji: '📊', title: 'Insights', color: 'from-blue-500 to-blue-600', route: '/insights' },
    { emoji: '🆘', title: 'Crisis', color: 'from-red-500 to-red-600', route: '/crisis' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50 pb-24">
      <div className="max-w-mobile mx-auto p-6">
        
        {/* Header with Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent">
              Good {greeting}
            </h1>
            <p className="text-gray-500 text-sm">How's your mind today, Eesha?</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="w-12 h-12 bg-gradient-to-r from-teal-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg"
          >
            <span className="text-white text-xl">🧠</span>
          </motion.div>
        </motion.div>

        {/* Mood Card - Animated */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-teal-500 to-purple-600 rounded-3xl p-6 mb-6 shadow-xl"
        >
          <h3 className="text-white font-semibold mb-4 text-lg">How are you feeling today?</h3>
          {todayMood ? (
            <div className="text-center py-4">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-6xl mb-3"
              >
                {todayMood}
              </motion.div>
              <p className="text-white/80 font-medium">✓ Checked in</p>
              <button 
                onClick={() => setTodayMood(null)}
                className="text-white/60 text-sm mt-2 underline"
              >
                Update mood
              </button>
            </div>
          ) : (
            <div className="flex justify-around">
              {moodEmojis.map((emoji, i) => (
                <motion.button
                  key={emoji}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleMoodSelect(emoji)}
                  className="text-4xl bg-white/20 rounded-full p-3 backdrop-blur-sm transition-all"
                >
                  {emoji}
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => router.push(feature.route)}
              className={`bg-gradient-to-br ${feature.color} rounded-2xl p-5 text-white cursor-pointer shadow-lg`}
            >
              <div className="text-4xl mb-2">{feature.emoji}</div>
              <h3 className="font-bold text-lg">{feature.title}</h3>
              <p className="text-white/70 text-sm mt-1">Tap to open →</p>
            </motion.div>
          ))}
        </div>

        {/* Daily Inspiration */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 shadow-sm border border-white/40"
        >
          <div className="flex gap-3">
            <div className="text-3xl">✨</div>
            <div>
              <p className="font-semibold text-gray-800 mb-1">Daily Inspiration</p>
              <p className="text-gray-600 text-sm">"You're doing better than you think. One step at a time."</p>
            </div>
          </div>
        </motion.div>

        {/* Subscribe Banner */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <button 
            onClick={() => router.push('/subscribe')}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 rounded-2xl font-semibold shadow-lg flex items-center justify-between"
          >
            <span>⭐ Upgrade to Premium</span>
            <span className="text-sm bg-white/20 px-3 py-1 rounded-full">SAR 29/mo</span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}