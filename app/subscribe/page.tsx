'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const MONTHLY_PRICE_ID = 'price_REPLACE_WITH_MONTHLY_ID'
const YEARLY_PRICE_ID = 'price_REPLACE_WITH_YEARLY_ID'

type Plan = 'free' | 'monthly' | 'yearly'

export default function SubscribePage() {
  const router = useRouter()
  const [selected, setSelected] = useState<Plan>('free')
  const [loading, setLoading] = useState<'monthly' | 'yearly' | null>(null)

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    const priceId = plan === 'monthly' ? MONTHLY_PRICE_ID : YEARLY_PRICE_ID
    setLoading(plan)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        console.error('No checkout URL returned', data)
        setLoading(null)
      }
    } catch (error) {
      console.error('Checkout error:', error)
      setLoading(null)
    }
  }

  const plans = {
    free: {
      name: 'Free',
      price: 'SAR 0',
      period: '',
      features: ['Basic AI Chat', 'Journal entries', 'Crisis support', 'Mood tracking'],
    },
    monthly: {
      name: 'Monthly',
      price: 'SAR 29',
      period: '/month',
      features: ['Unlimited AI Chat', 'Advanced insights', 'Export journal', 'Priority support'],
    },
    yearly: {
      name: 'Yearly',
      price: 'SAR 199',
      period: '/year',
      features: ['Everything in Monthly', 'Save 40%', 'Weekly summaries'],
    },
  }

  const PlanCard = ({ id }: { id: Plan }) => {
    const plan = plans[id]
    const isSelected = selected === id
    return (
      <button
        onClick={() => setSelected(id)}
        className={`w-full bg-white rounded-2xl p-4 border-2 mb-3 text-left transition-colors ${
          isSelected ? 'border-teal-600' : 'border-gray-200'
        }`}
      >
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg">{plan.name}</h3>
            <p className="text-2xl font-bold">
              {plan.price}
              {plan.period && <span className="text-sm font-normal">{plan.period}</span>}
            </p>
            {id === 'yearly' && (
              <p className="text-xs text-green-600 font-medium mt-0.5">Save 40%</p>
            )}
          </div>
          <div
            className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 transition-colors ${
              isSelected ? 'border-teal-600 bg-teal-600' : 'border-gray-300'
            }`}
          />
        </div>
        <div className="mt-3 space-y-1">
          {plan.features.map((f) => (
            <p key={f} className="text-sm text-gray-600">
              + {f}
            </p>
          ))}
        </div>
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-sm mx-auto">
        <button onClick={() => router.back()} className="text-2xl mb-4">
          &larr;
        </button>

        <h1 className="text-2xl font-bold mb-2">Choose your plan</h1>
        <p className="text-gray-600 mb-6">Start free, upgrade anytime</p>

        <PlanCard id="free" />
        <PlanCard id="monthly" />
        <div className="mb-3">
          <PlanCard id="yearly" />
        </div>

        {selected === 'free' ? (
          <button
            onClick={() => {
              localStorage.setItem('subscription', 'free')
              router.push('/home')
            }}
            className="w-full bg-teal-600 text-white py-3 rounded-2xl font-semibold"
          >
            Continue with Free
          </button>
        ) : (
          <button
            onClick={() => handleSubscribe(selected)}
            disabled={loading !== null}
            className="w-full bg-teal-600 text-white py-3 rounded-2xl font-semibold disabled:opacity-60"
          >
            {loading === selected
              ? 'Redirecting...'
              : `Subscribe - ${plans[selected].price}${plans[selected].period}`}
          </button>
        )}

        <p className="text-center text-xs text-gray-400 mt-4">
          Cancel anytime. No commitment.
        </p>
      </div>
    </div>
  )
}
