'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SubscribePage() {
  const router = useRouter()
  const [selected, setSelected] = useState('free')

  const plans = {
    free: {
      name: 'Free',
      price: 'SAR 0',
      features: ['✅ Basic AI Chat', '✅ Journal entries', '✅ Crisis support', '✅ Mood tracking']
    },
    monthly: {
      name: 'Monthly',
      price: 'SAR 29',
      period: '/month',
      features: ['✅ Unlimited AI Chat', '✅ Advanced insights', '✅ Export journal', '✅ Priority support']
    },
    yearly: {
      name: 'Yearly',
      price: 'SAR 199',
      period: '/year',
      features: ['✅ Everything in Monthly', '✅ Save 40%', '✅ Weekly summaries']
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-sm mx-auto">
        <button onClick={() => router.back()} className="text-2xl mb-4">←</button>
        
        <h1 className="text-2xl font-bold mb-2">Choose your plan</h1>
        <p className="text-gray-600 mb-6">Start free, upgrade anytime</p>

        {/* Free Plan */}
        <div className={`bg-white rounded-2xl p-4 border-2 mb-3 ${selected === 'free' ? 'border-teal-600' : 'border-gray-200'}`}>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{plans.free.name}</h3>
              <p className="text-2xl font-bold">{plans.free.price}</p>
            </div>
            <input type="radio" checked={selected === 'free'} onChange={() => setSelected('free')} className="w-5 h-5" />
          </div>
          <div className="mt-3">
            {plans.free.features.map(f => <p key={f} className="text-sm text-gray-600">{f}</p>)}
          </div>
        </div>

        {/* Monthly Plan */}
        <div className={`bg-white rounded-2xl p-4 border-2 mb-3 ${selected === 'monthly' ? 'border-teal-600' : 'border-gray-200'}`}>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{plans.monthly.name}</h3>
              <p className="text-2xl font-bold">{plans.monthly.price}<span className="text-sm">{plans.monthly.period}</span></p>
            </div>
            <input type="radio" checked={selected === 'monthly'} onChange={() => setSelected('monthly')} className="w-5 h-5" />
          </div>
          <div className="mt-3">
            {plans.monthly.features.map(f => <p key={f} className="text-sm text-gray-600">{f}</p>)}
          </div>
        </div>

        {/* Yearly Plan */}
        <div className={`bg-white rounded-2xl p-4 border-2 mb-6 ${selected === 'yearly' ? 'border-teal-600' : 'border-gray-200'}`}>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg">{plans.yearly.name}</h3>
              <p className="text-2xl font-bold">{plans.yearly.price}<span className="text-sm">{plans.yearly.period}</span></p>
              <p className="text-xs text-green-600">Save 40%</p>
            </div>
            <input type="radio" checked={selected === 'yearly'} onChange={() => setSelected('yearly')} className="w-5 h-5" />
          </div>
          <div className="mt-3">
            {plans.yearly.features.map(f => <p key={f} className="text-sm text-gray-600">{f}</p>)}
          </div>
        </div>

        <button 
          onClick={() => {
            if (selected === 'free') {
              localStorage.setItem('subscription', 'free')
              router.push('/home')
            } else {
              alert('Premium ' + selected + ' plan selected! In production, this would process payment.')
            }
          }}
          className="w-full bg-teal-600 text-white py-3 rounded-2xl font-semibold"
        >
          {selected === 'free' ? 'Continue with Free' : 'Subscribe - ' + plans[selected].price}
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">Cancel anytime. No commitment.</p>
      </div>
    </div>
  )
}