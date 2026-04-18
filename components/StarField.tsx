'use client'

import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  speed: number
  pulse: number
  pulseSpeed: number
}

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars: Star[] = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.3,
      opacity: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.3 + 0.05,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
    }))

    // Shooting stars
    const shootingStars: Array<{x: number; y: number; vx: number; vy: number; life: number; maxLife: number}> = []

    const addShootingStar = () => {
      if (Math.random() < 0.003) {
        shootingStars.push({
          x: Math.random() * canvas.width * 0.7,
          y: Math.random() * canvas.height * 0.4,
          vx: (Math.random() + 1) * 4,
          vy: (Math.random() + 0.5) * 2,
          life: 0,
          maxLife: 60 + Math.random() * 40,
        })
      }
    }

    let animId: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw stars
      stars.forEach(star => {
        star.pulse += star.pulseSpeed
        const currentOpacity = star.opacity * (0.6 + 0.4 * Math.sin(star.pulse))

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`
        ctx.fill()

        // Subtle glow for larger stars
        if (star.size > 1.2) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2)
          const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 2.5)
          gradient.addColorStop(0, `rgba(180, 220, 255, ${currentOpacity * 0.3})`)
          gradient.addColorStop(1, 'transparent')
          ctx.fillStyle = gradient
          ctx.fill()
        }
      })

      // Draw shooting stars
      addShootingStar()
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i]
        ss.x += ss.vx
        ss.y += ss.vy
        ss.life++

        const progress = ss.life / ss.maxLife
        const opacity = progress < 0.5 ? progress * 2 : (1 - progress) * 2

        const tailLength = 80
        const gradient = ctx.createLinearGradient(
          ss.x - ss.vx * tailLength / ss.vx,
          ss.y - ss.vy * tailLength / ss.vx,
          ss.x,
          ss.y
        )
        gradient.addColorStop(0, 'transparent')
        gradient.addColorStop(1, `rgba(180, 240, 255, ${opacity * 0.8})`)

        ctx.beginPath()
        ctx.moveTo(ss.x - ss.vx * 15, ss.y - ss.vy * 15)
        ctx.lineTo(ss.x, ss.y)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 1.5
        ctx.stroke()

        if (ss.life >= ss.maxLife) {
          shootingStars.splice(i, 1)
        }
      }

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'radial-gradient(ellipse at 30% 40%, #0d0d2b 0%, #020208 60%)' }}
    />
  )
}
