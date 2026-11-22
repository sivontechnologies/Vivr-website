import { useEffect, useRef } from 'react'
import './AnimatedBackground.css'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Wave configuration — each wave has unique properties
    const waves = [
      {
        amplitude: 90,
        frequency: 0.0025,
        speed: 0.0008,
        yOffset: 0.25,
        colorStart: 'rgba(255, 150, 138, 0.055)',
        colorEnd: 'rgba(255, 150, 138, 0)',
        height: 320,
        phase: 0,
      },
      {
        amplitude: 110,
        frequency: 0.002,
        speed: 0.0006,
        yOffset: 0.45,
        colorStart: 'rgba(198, 121, 227, 0.05)',
        colorEnd: 'rgba(198, 121, 227, 0)',
        height: 380,
        phase: 2.1,
      },
      {
        amplitude: 75,
        frequency: 0.003,
        speed: 0.001,
        yOffset: 0.65,
        colorStart: 'rgba(220, 127, 194, 0.045)',
        colorEnd: 'rgba(220, 127, 194, 0)',
        height: 300,
        phase: 4.5,
      },
      {
        amplitude: 130,
        frequency: 0.0018,
        speed: 0.0005,
        yOffset: 0.80,
        colorStart: 'rgba(255, 150, 138, 0.04)',
        colorEnd: 'rgba(255, 150, 138, 0)',
        height: 420,
        phase: 1.2,
      },
    ]

    // Floating orbs
    const orbs = [
      { x: 0.15, y: 0.2, r: 380, speed: 0.00015, color: 'rgba(255,150,138,0.07)', phase: 0 },
      { x: 0.85, y: 0.4, r: 460, speed: 0.0001, color: 'rgba(198,121,227,0.065)', phase: 2 },
      { x: 0.5, y: 0.75, r: 400, speed: 0.00012, color: 'rgba(220,127,194,0.055)', phase: 4 },
      { x: 0.25, y: 0.65, r: 300, speed: 0.00018, color: 'rgba(198,121,227,0.04)', phase: 1.5 },
      { x: 0.75, y: 0.15, r: 350, speed: 0.00013, color: 'rgba(255,150,138,0.05)', phase: 3.3 },
    ]

    function drawWave(wave, t) {
      const w = canvas.width
      const h = canvas.height
      const baseY = h * wave.yOffset

      ctx.beginPath()
      ctx.moveTo(0, baseY)

      for (let x = 0; x <= w; x += 3) {
        const y =
          baseY +
          Math.sin(x * wave.frequency + t * wave.speed * 1000 + wave.phase) * wave.amplitude +
          Math.sin(x * wave.frequency * 1.7 + t * wave.speed * 700 + wave.phase + 1) * (wave.amplitude * 0.4)

        ctx.lineTo(x, y)
      }

      ctx.lineTo(w, h)
      ctx.lineTo(0, h)
      ctx.closePath()

      const grad = ctx.createLinearGradient(0, baseY - wave.height * 0.3, 0, baseY + wave.height)
      grad.addColorStop(0, wave.colorStart)
      grad.addColorStop(1, wave.colorEnd)

      ctx.fillStyle = grad
      ctx.fill()
    }

    function drawWaveLine(wave, t) {
      const w = canvas.width
      const h = canvas.height
      const baseY = h * wave.yOffset

      ctx.beginPath()
      for (let x = 0; x <= w; x += 3) {
        const y =
          baseY +
          Math.sin(x * wave.frequency + t * wave.speed * 1000 + wave.phase) * wave.amplitude +
          Math.sin(x * wave.frequency * 1.7 + t * wave.speed * 700 + wave.phase + 1) * (wave.amplitude * 0.4)
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }

      ctx.strokeStyle = wave.colorStart.replace('0.0', '0.12').replace('0.04)', '0.12)')
      ctx.lineWidth = 1.2
      ctx.stroke()
    }

    function drawOrb(orb, t) {
      const cx = orb.x * canvas.width + Math.sin(t * orb.speed * 1000 + orb.phase) * 60
      const cy = orb.y * canvas.height + Math.cos(t * orb.speed * 800 + orb.phase) * 40

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orb.r)
      grad.addColorStop(0, orb.color)
      grad.addColorStop(1, 'rgba(0,0,0,0)')

      ctx.beginPath()
      ctx.arc(cx, cy, orb.r, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    const animate = (timestamp) => {
      time = timestamp * 0.001
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw floating orbs first (deepest layer)
      orbs.forEach(orb => drawOrb(orb, time))

      // Draw wave fills
      waves.forEach(wave => drawWave(wave, time))

      // Draw thin glowing wave lines on top of fills
      waves.forEach(wave => drawWaveLine(wave, time))

      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="animated-bg" aria-hidden="true" />
}
