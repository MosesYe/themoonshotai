'use client'

import { MoonshotBlueprint } from '@/lib/types'
import { useEffect, useRef } from 'react'

interface Props {
  blueprint: MoonshotBlueprint
  challenge: string
  onReset: () => void
}

function ImpactMeter({ score, label, color }: { score: number; label: string; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">{label}</span>
        <span style={{ color }} className="font-semibold">{score}/100</span>
      </div>
      <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${score}%`,
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            boxShadow: `0 0 10px ${color}66`,
          }}
        />
      </div>
    </div>
  )
}

export default function MoonshotBlueprintView({ blueprint, challenge, onReset }: Props) {
  const blueprintRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (blueprintRef.current) {
      blueprintRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleShare = async () => {
    const text = `🚀 My Moonshot Blueprint on TheMoonshotAI:\n\n"${blueprint.missionStatement}"\n\nChallenge: ${challenge}\n\nGenerated at themoonshotai.com`
    if (navigator.share) {
      await navigator.share({ title: 'My Moonshot Blueprint', text })
    } else {
      await navigator.clipboard.writeText(text)
      alert('Blueprint copied to clipboard!')
    }
  }

  return (
    <div ref={blueprintRef} className="w-full max-w-5xl mx-auto space-y-6 stagger-children pb-20">
      {/* Header */}
      <div className="glass rounded-3xl p-8 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(ellipse at center, #00d4ff 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, transparent, #00d4ff)' }} />
            <span className="text-xs tracking-widest text-cyan-400 font-semibold uppercase">Moonshot Blueprint</span>
            <div className="h-px flex-1" style={{ background: 'linear-gradient(90deg, #00d4ff, transparent)' }} />
          </div>
          <p className="text-gray-500 text-sm mb-4 italic">"{challenge}"</p>
          <h2
            className="text-3xl md:text-4xl font-bold leading-tight"
            style={{
              fontFamily: "'Cinzel', serif",
              background: 'linear-gradient(135deg, #ffffff, #00d4ff, #a855f7)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {blueprint.missionStatement}
          </h2>
        </div>
      </div>

      {/* The Big Bet + Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Big Bet */}
        <div className="lg:col-span-2 glass rounded-3xl p-7 relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-32 h-32 opacity-10"
            style={{ background: 'radial-gradient(circle, #a855f7, transparent)' }}
          />
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'rgba(168, 85, 247, 0.2)', border: '1px solid rgba(168,85,247,0.3)' }}
            >
              ⚡
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">The Big Bet</p>
              <h3 className="text-xl font-bold text-white">{blueprint.theBigBet.title}</h3>
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed mb-4">{blueprint.theBigBet.description}</p>
          <div
            className="rounded-xl p-4"
            style={{ background: 'rgba(168, 85, 247, 0.08)', border: '1px solid rgba(168,85,247,0.15)' }}
          >
            <p className="text-xs text-purple-400 uppercase tracking-wider mb-1">Key Breakthrough Required</p>
            <p className="text-gray-200 text-sm">{blueprint.theBigBet.keyBreakthrough}</p>
          </div>
        </div>

        {/* Metrics */}
        <div className="glass rounded-3xl p-7 space-y-6">
          <div className="text-center">
            <div
              className="text-6xl font-black mb-1"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontFamily: "'Cinzel', serif",
              }}
            >
              {blueprint.impactScore}
            </div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Impact Score</p>
          </div>
          <div className="space-y-3">
            <ImpactMeter score={blueprint.impactScore} label="Transformative Potential" color="#00d4ff" />
            <ImpactMeter score={100 - blueprint.riskFactor} label="Feasibility" color="#a855f7" />
          </div>
          <div
            className="rounded-xl p-4 text-center"
            style={{ background: 'rgba(0, 212, 255, 0.06)', border: '1px solid rgba(0,212,255,0.1)' }}
          >
            <p className="text-cyan-400 font-bold text-lg">{blueprint.peopleImpacted}</p>
            <p className="text-gray-500 text-xs mt-1">lives impacted</p>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div className="glass rounded-3xl p-7">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
            style={{ background: 'rgba(0, 212, 255, 0.15)', border: '1px solid rgba(0,212,255,0.25)' }}
          >
            🗓️
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Decade Roadmap</p>
            <h3 className="text-xl font-bold text-white">Milestones</h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {blueprint.milestones.map((milestone, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 relative overflow-hidden transition-all duration-300 hover:scale-105"
              style={{
                background: `linear-gradient(135deg, rgba(${i % 2 === 0 ? '0,212,255' : '168,85,247'}, 0.08) 0%, rgba(255,255,255,0.02) 100%)`,
                border: `1px solid rgba(${i % 2 === 0 ? '0,212,255' : '168,85,247'}, 0.15)`,
              }}
            >
              <div className="text-2xl mb-2">{milestone.icon}</div>
              <div
                className="text-xs font-bold mb-1 uppercase tracking-wider"
                style={{ color: i % 2 === 0 ? '#00d4ff' : '#a855f7' }}
              >
                {milestone.year}
              </div>
              <div className="font-semibold text-white mb-2 text-sm">{milestone.title}</div>
              <div className="text-gray-400 text-xs leading-relaxed">{milestone.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Dream Team + Historical Parallel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dream Team */}
        <div className="glass rounded-3xl p-7">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
              style={{ background: 'rgba(236, 72, 153, 0.15)', border: '1px solid rgba(236,72,153,0.25)' }}
            >
              👥
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Team Assembly</p>
              <h3 className="text-xl font-bold text-white">Dream Team</h3>
            </div>
          </div>
          <div className="space-y-3">
            {blueprint.dreamTeam.map((member, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-xl p-4 transition-all duration-200 hover:bg-white/5"
                style={{ border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'rgba(236, 72, 153, 0.1)' }}
                >
                  {member.icon}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-white text-sm">{member.role}</div>
                  <div className="text-gray-500 text-xs truncate">{member.skills}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Parallel + Risk */}
        <div className="space-y-6">
          <div className="glass rounded-3xl p-7 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-5"
              style={{ background: 'radial-gradient(ellipse at bottom right, #f59e0b, transparent)' }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245,158,11,0.25)' }}
                >
                  📜
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Historical Parallel</p>
                  <h3 className="font-bold text-white">{blueprint.historicalParallel.name}</h3>
                </div>
              </div>
              <div className="text-xs text-amber-400/70 mb-2">{blueprint.historicalParallel.year}</div>
              <p className="text-gray-300 text-sm leading-relaxed">{blueprint.historicalParallel.lesson}</p>
            </div>
          </div>

          <div className="glass rounded-3xl p-7">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239,68,68,0.2)' }}
              >
                ⚠️
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Biggest Risk</p>
                <h3 className="font-bold text-white">Risk Factor: {blueprint.riskFactor}/100</h3>
              </div>
            </div>
            <ImpactMeter score={blueprint.riskFactor} label="Risk Level" color="#ef4444" />
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">{blueprint.riskSummary}</p>
          </div>
        </div>
      </div>

      {/* Call to Action Banner */}
      <div
        className="rounded-3xl p-10 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1), rgba(236,72,153,0.1))',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(168,85,247,0.1) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">Your Rallying Cry</p>
          <h2
            className="text-4xl md:text-5xl font-black mb-8"
            style={{
              fontFamily: "'Cinzel', serif",
              background: 'linear-gradient(135deg, #00d4ff, #a855f7, #ec4899)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradientShift 4s ease infinite',
            }}
          >
            {blueprint.callToAction}
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleShare}
              className="px-8 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                boxShadow: '0 0 20px rgba(0,212,255,0.3)',
              }}
            >
              Share My Moonshot 🚀
            </button>
            <button
              onClick={onReset}
              className="px-8 py-3 rounded-xl font-semibold text-gray-300 transition-all duration-300 hover:bg-white/10"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              New Blueprint
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  )
}
