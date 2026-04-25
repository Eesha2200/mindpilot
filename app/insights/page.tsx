'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function InsightsPage() {
  const router = useRouter()
  const [moodData, setMoodData] = useState<number[]>([3, 4, 2, 5, 3, 4, 3])
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const avgMood = (moodData.reduce((a,b) => a+b,0) / moodData.length).toFixed(1)
  const bestMood = Math.max(...moodData)
  const bestDay = weekDays[moodData.indexOf(bestMood)]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-purple-50 p-6">
      <div className="max-w-mobile mx-auto">
        <button onClick={() => router.back()} className="text-2xl mb-6">←</button>
        
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-purple-600 bg-clip-text text-transparent mb-2"
        >
          Your Insights
        </motion.h1>
        <p className="text-gray-500 mb-8">Track your emotional journey</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl p-5 text-center shadow-sm"
          >
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-teal-600">{avgMood}</div>
            <p className="text-gray-500 text-sm">Avg. Mood</p>
          </motion.div>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-5 text-center shadow-sm"
          >
            <div className="text-3xl mb-2">⭐</div>
            <div className="text-2xl font-bold text-purple-600">{bestDay}</div>
            <p className="text-gray-500 text-sm">Best Day</p>
          </motion.div>
        </div>

        {/* Mood Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-5 shadow-sm mb-6"
        >
          <h3 className="font-semibold mb-4">Weekly Mood Trend</h3>
          <div className="flex items-end justify-around h-40">
            {moodData.map((value, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: value * 12 }}
                  className="w-10 bg-gradient-to-t from-teal-400 to-purple-500 rounded-t-xl"
                  style={{ height: value * 12 }}
                />
                <span className="text-sm text-gray-500">{weekDays[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* AI Insight */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-teal-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg"
        >
          <div className="flex gap-3">
            <div className="text-3xl">🤖</div>
            <div>
              <p className="font-semibold mb-2">AI Insight</p>
              <p className="text-sm opacity-90">Your mood has been stable this week. Mid-week seems to be your happiest time. Keep going! ✨</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}