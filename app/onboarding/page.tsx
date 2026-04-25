'use client'

import { useRouter } from 'next/navigation'

export default function OnboardingPage() {
  const router = useRouter()
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-teal-100 flex items-center justify-center p-4">
      <div className="max-w-sm w-full text-center">
        <div className="text-6xl mb-4">🧠</div>
        <h1 className="text-3xl font-bold mb-2">MindPilot</h1>
        <h2 className="text-xl font-bold mb-3">You don't have to face it alone</h2>
        <p className="mb-8 text-gray-600">A private space for university students</p>
        <button 
          onClick={() => router.push('/onboarding/setup')}
          className="bg-teal-600 text-white px-6 py-3 rounded-2xl w-full font-semibold"
        >
          Get Started
        </button>
        <p className="text-sm text-gray-500 mt-4">100% anonymous</p>
      </div>
    </div>
  )
}