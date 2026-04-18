'use client'

export default function MoonOrb() {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 260, height: 260 }}>
      {/* Outer glow rings */}
      <div
        className="absolute rounded-full"
        style={{
          width: 260,
          height: 260,
          background: 'radial-gradient(circle, transparent 45%, rgba(0, 212, 255, 0.04) 60%, transparent 75%)',
          animation: 'orbitRingPulse 4s ease-in-out infinite',
        }}
      />
      <div
        className="absolute rounded-full border"
        style={{
          width: 220,
          height: 220,
          borderColor: 'rgba(168, 85, 247, 0.15)',
          animation: 'orbitRingPulse 4s ease-in-out infinite 0.5s',
        }}
      />

      {/* Orbiting dot */}
      <div
        className="absolute"
        style={{
          width: 220,
          height: 220,
          animation: 'orbitRing 12s linear infinite',
        }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 8,
            height: 8,
            background: '#00d4ff',
            top: '50%',
            left: '-4px',
            marginTop: '-4px',
            boxShadow: '0 0 12px #00d4ff, 0 0 24px rgba(0,212,255,0.5)',
          }}
        />
      </div>

      {/* Moon body */}
      <div
        className="relative rounded-full"
        style={{
          width: 160,
          height: 160,
          background: 'radial-gradient(circle at 35% 35%, #d4e8f7 0%, #b8d4e8 20%, #7098b8 50%, #3d5a78 75%, #1a2a3a 100%)',
          boxShadow: `
            inset -20px -20px 40px rgba(0,0,0,0.6),
            inset 10px 10px 30px rgba(255,255,255,0.1),
            0 0 40px rgba(0, 212, 255, 0.2),
            0 0 80px rgba(168, 85, 247, 0.1)
          `,
          animation: 'float 6s ease-in-out infinite',
        }}
      >
        {/* Craters */}
        <div
          className="absolute rounded-full"
          style={{
            width: 24,
            height: 24,
            top: '30%',
            left: '25%',
            background: 'radial-gradient(circle at 40% 40%, #4a6a88 0%, #2a4a68 100%)',
            boxShadow: 'inset 2px 2px 4px rgba(0,0,0,0.4)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 14,
            height: 14,
            top: '55%',
            left: '55%',
            background: 'radial-gradient(circle at 40% 40%, #4a6a88 0%, #2a4a68 100%)',
            boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.4)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 10,
            height: 10,
            top: '20%',
            left: '60%',
            background: 'radial-gradient(circle at 40% 40%, #5a7a98 0%, #3a5a78 100%)',
            boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.3)',
          }}
        />
        {/* Highlight */}
        <div
          className="absolute rounded-full"
          style={{
            width: 50,
            height: 30,
            top: '15%',
            left: '20%',
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.15) 0%, transparent 100%)',
            transform: 'rotate(-20deg)',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes orbitRingPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes orbitRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  )
}
