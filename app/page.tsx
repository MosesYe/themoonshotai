'use client'

import { useState } from 'react'
import StarField from '@/components/StarField'
import MoonOrb from '@/components/MoonOrb'
import MoonshotForm from '@/components/MoonshotForm'
import MoonshotBlueprintView from '@/components/MoonshotBlueprint'
import { MoonshotBlueprint } from '@/lib/types'

export default function Home() {
  const [blueprint, setBlueprint] = useState<MoonshotBlueprint | null>(null)
  const [challenge, setChallenge] = useState('')

  const handleBlueprintGenerated = (bp: MoonshotBlueprint, ch: string) => {
    setBlueprint(bp)
    setChallenge(ch)
  }

  const handleReset = () => {
    setBlueprint(null)
    setChallenge('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="relative min-h-screen" style={{ background: '#020208' }}>
      <StarField />

      {/* Ambient background glows */}
      <div
        className="fixed pointer-events-none"
        style={{
          top: '-10%',
          left: '-10%',
          width: '50%',
          height: '50%',
          background: 'radial-gradient(ellipse, rgba(0, 212, 255, 0.04) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          bottom: '-10%',
          right: '-10%',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(ellipse, rgba(168, 85, 247, 0.04) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center px-6 pt-20 pb-16 text-center">
          {/* Nav */}
          <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
            <div
              className="flex items-center gap-2 text-sm font-semibold tracking-wider"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontFamily: "'Cinzel', serif",
              }}
            >
              ◐ MOONSHOT AI
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-400 transition-colors text-xs uppercase tracking-wider"
              >
                GitHub
              </a>
              <a
                href="#generate"
                className="text-xs uppercase tracking-wider px-4 py-2 rounded-lg transition-all duration-200"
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
                Generate →
              </a>
            </div>
          </nav>

          {/* Moon + Hero Text */}
          <div className="flex flex-col items-center gap-8 mb-16 mt-12">
            <MoonOrb />

            <div className="space-y-4 max-w-4xl">
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.5))' }} />
                <span className="text-xs tracking-widest text-gray-500 uppercase">Powered by Claude AI</span>
                <div className="h-px w-16" style={{ background: 'linear-gradient(90deg, rgba(0,212,255,0.5), transparent)' }} />
              </div>

              <h1
                className="text-5xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                <span className="text-white">Dream</span>{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #00d4ff, #a855f7, #ec4899)',
                    backgroundSize: '200% 200%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'gradientShift 6s ease infinite',
                  }}
                >
                  Big.
                </span>
                <br />
                <span className="text-white">Build</span>{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #a855f7, #ec4899, #00d4ff)',
                    backgroundSize: '200% 200%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'gradientShift 6s ease infinite 1s',
                  }}
                >
                  Bold.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Describe your grandest ambition. Our AI generates a complete{' '}
                <span className="text-white">Moonshot Blueprint</span> — a structured 10x plan
                with vision, milestones, team requirements, and impact projections.
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 md:gap-12">
              {[
                { value: '10x', label: 'Thinking Framework' },
                { value: 'AI', label: 'Powered by Claude' },
                { value: '∞', label: 'Possibilities' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div
                    className="text-2xl font-black"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      fontFamily: "'Cinzel', serif",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-600 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          {!blueprint && (
            <div
              className="flex flex-col items-center gap-2 text-gray-700 mb-8"
              style={{ animation: 'float 3s ease-in-out infinite' }}
            >
              <span className="text-xs uppercase tracking-widest">Your Blueprint Awaits</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 4v12M4 10l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          )}
        </section>

        {/* Generator Section */}
        <section id="generate" className="px-6 pb-24">
          {blueprint ? (
            <MoonshotBlueprintView
              blueprint={blueprint}
              challenge={challenge}
              onReset={handleReset}
            />
          ) : (
            <MoonshotForm onBlueprintGenerated={handleBlueprintGenerated} />
          )}
        </section>

        {/* Footer */}
        <footer className="border-t text-center py-10 px-6" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div
            className="text-sm font-semibold mb-2"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontFamily: "'Cinzel', serif",
            }}
          >
            TheMoonshotAI
          </div>
          <p className="text-gray-700 text-xs">
            Built with Claude AI • Every great journey starts with a moonshot
          </p>
        </footer>
      </div>

      <style jsx global>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </main>
  )
}
