'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SetupPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedMood, setSelectedMood] = useState('')
  
  const moods = ['😔', '😕', '😐', '🙂', '😊']
  
  const handleNext = () => {
    if (step === 1 && selectedMood) {
      setStep(2)
    } else if (step === 2) {
      localStorage.setItem('onboarding_complete', 'true')
      router.push('/home')
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-sm mx-auto">
        <div className="bg-gray-200 h-2 rounded-full mb-8">
          <div className="bg-teal-600 h-2 rounded-full" style={{ width: step === 1 ? '33%' : '66%' }} />
        </div>
        
        {step === 1 ? (
          <>
            <h2 className="text-2xl font-bold mb-6">How are you feeling lately?</h2>
            <div className="flex justify-around">
              {moods.map(emoji => (
                <button
                  key={emoji}
                  onClick={() => setSelectedMood(emoji)}
                  className={`text-3xl p-3 rounded-full ${selectedMood === emoji ? 'bg-teal-100 ring-2 ring-teal-600' : ''}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6">What's your name? (optional)</h2>
            <input 
              type="text" 
              placeholder="e.g. Reem, Ahmed"
              className="w-full p-3 border rounded-2xl mb-4"
            />
          </>
        )}
        
        <button 
          onClick={handleNext}
          className="bg-teal-600 text-white px-6 py-3 rounded-2xl w-full font-semibold mt-8"
          disabled={step === 1 && !selectedMood}
        >
          {step === 1 ? 'Next' : 'Start my journey'}
        </button>
      </div>
    </div>
  )
}