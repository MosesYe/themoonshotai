'use client'

import { useState } from 'react'
import { MoonshotBlueprint } from '@/lib/types'

const EXAMPLE_CHALLENGES = [
  "End hunger for 800 million people using AI and vertical farming",
  "Cure all forms of cancer within a decade using personalized medicine",
  "Make clean energy cheaper than fossil fuels everywhere on Earth",
  "Give every child on Earth a world-class education through AI tutors",
  "Reverse climate change by removing 1 trillion tons of CO2 from the atmosphere",
]

interface Props {
  onBlueprintGenerated: (blueprint: MoonshotBlueprint, challenge: string) => void
}

export default function MoonshotForm({ onBlueprintGenerated }: Props) {
  const [challenge, setChallenge] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [loadingPhase, setLoadingPhase] = useState(0)

  const loadingMessages = [
    'Scanning the cosmos for inspiration...',
    'Consulting the great minds of history...',
    'Calculating impact trajectories...',
    'Assembling your blueprint...',
    'Polishing your moonshot...',
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!challenge.trim() || loading) return

    setLoading(true)
    setError('')
    setLoadingPhase(0)

    // Cycle through loading messages
    const interval = setInterval(() => {
      setLoadingPhase(prev => (prev + 1) % loadingMessages.length)
    }, 1800)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ challenge: challenge.trim() }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate blueprint')
      }

      onBlueprintGenerated(data.blueprint, challenge.trim())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      clearInterval(interval)
      setLoading(false)
    }
  }

  const fillExample = (example: string) => {
    setChallenge(example)
    setError('')
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-8">
      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={challenge}
            onChange={e => setChallenge(e.target.value)}
            placeholder="Describe the grand challenge you want to shoot for the moon on..."
            rows={4}
            disabled={loading}
            className="w-full rounded-2xl p-6 text-white placeholder-gray-600 resize-none outline-none transition-all duration-300 focus:ring-2"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              fontSize: '16px',
              lineHeight: '1.6',
              '--tw-ring-color': '#00d4ff',
            } as React.CSSProperties}
            onFocus={e => {
              e.target.style.borderColor = 'rgba(0, 212, 255, 0.4)'
              e.target.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.08)'
            }}
            onBlur={e => {
              e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'
              e.target.style.boxShadow = 'none'
            }}
          />
          <div className="absolute bottom-4 right-4 text-xs text-gray-600">
            {challenge.length} chars
          </div>
        </div>

        {error && (
          <div
            className="rounded-xl px-5 py-4 text-sm"
            style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#fca5a5',
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !challenge.trim()}
          className="w-full py-5 rounded-2xl font-bold text-lg text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden"
          style={{
            background: loading || !challenge.trim()
              ? 'rgba(255,255,255,0.08)'
              : 'linear-gradient(135deg, #00d4ff, #a855f7)',
            boxShadow: !loading && challenge.trim()
              ? '0 0 30px rgba(0, 212, 255, 0.3), 0 0 60px rgba(168, 85, 247, 0.1)'
              : 'none',
            transform: !loading && challenge.trim() ? 'translateY(0)' : undefined,
          }}
          onMouseEnter={e => {
            if (!loading && challenge.trim()) {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(0, 212, 255, 0.5), 0 0 80px rgba(168, 85, 247, 0.2)'
            }
          }}
          onMouseLeave={e => {
            ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
            ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.3), 0 0 60px rgba(168, 85, 247, 0.1)'
          }}
        >
          {loading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <div
                      key={i}
                      className="loading-dot w-2 h-2 rounded-full bg-white"
                    />
                  ))}
                </div>
                <span className="text-base font-medium">
                  {loadingMessages[loadingPhase]}
                </span>
              </div>
            </div>
          ) : (
            <span>🚀 Generate My Moonshot Blueprint</span>
          )}
        </button>
      </form>

      {/* Example Challenges */}
      <div className="space-y-3">
        <p className="text-center text-xs text-gray-600 uppercase tracking-widest">
          — or try one of these —
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {EXAMPLE_CHALLENGES.map((example, i) => (
            <button
              key={i}
              onClick={() => fillExample(example)}
              disabled={loading}
              className="text-xs px-4 py-2 rounded-full transition-all duration-200 hover:bg-white/10 text-left"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#9ca3af',
              }}
              onMouseEnter={e => {
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(0,212,255,0.3)'
                ;(e.currentTarget as HTMLElement).style.color = '#00d4ff'
              }}
              onMouseLeave={e => {
                ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'
                ;(e.currentTarget as HTMLElement).style.color = '#9ca3af'
              }}
            >
              {example.length > 60 ? example.slice(0, 57) + '...' : example}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
