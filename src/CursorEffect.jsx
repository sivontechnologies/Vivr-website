import { useEffect, useRef, useState } from 'react'
import './CursorEffect.css'

export default function CursorEffect() {
  const canvasRef = useRef(null)
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const ripples = useRef([])
  const mouse = useRef({ x: -200, y: -200 })
  const trail = useRef({ x: -200, y: -200 })
  const animRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Ripple class
    class Ripple {
      constructor(x, y, isClick = false) {
        this.x = x
        this.y = y
        this.radius = isClick ? 2 : 1
        this.maxRadius = isClick ? 80 : 32
        this.alpha = isClick ? 0.5 : 0.28
        this.speed = isClick ? 3.5 : 1.8
        this.lineWidth = isClick ? 1.5 : 0.8
        this.color = Math.random() > 0.5 ? [255, 150, 138] : [198, 121, 227]
        this.done = false
      }
      update() {
        this.radius += this.speed
        this.alpha -= isClick => isClick ? 0.012 : 0.007
        this.alpha = Math.max(0, this.alpha - (this.radius / this.maxRadius) * 0.015)
        if (this.radius >= this.maxRadius || this.alpha <= 0) this.done = true
      }
      draw(ctx) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.alpha})`
        ctx.lineWidth = this.lineWidth
        ctx.stroke()
        ctx.closePath()
      }
    }

    // Click ripple burst (multiple rings)
    class ClickBurst {
      constructor(x, y) {
        this.x = x
        this.y = y
        this.rings = Array.from({ length: 4 }, (_, i) => ({
          radius: i * 4,
          maxRadius: 90 + i * 25,
          alpha: 0.6 - i * 0.1,
          speed: 4 + i * 0.8,
          lineWidth: 1.8 - i * 0.3,
          color: i % 2 === 0 ? [255, 150, 138] : [198, 121, 227],
          done: false
        }))
        this.done = false
      }
      update() {
        this.rings.forEach(r => {
          if (!r.done) {
            r.radius += r.speed
            r.alpha -= 0.012
            if (r.radius >= r.maxRadius || r.alpha <= 0) r.done = true
          }
        })
        if (this.rings.every(r => r.done)) this.done = true
      }
      draw(ctx) {
        this.rings.forEach(r => {
          if (!r.done) {
            ctx.beginPath()
            ctx.arc(this.x, this.y, r.radius, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(${r.color[0]},${r.color[1]},${r.color[2]},${Math.max(0, r.alpha)})`
            ctx.lineWidth = r.lineWidth
            ctx.stroke()
            ctx.closePath()
          }
        })
      }
    }

    let lastRippleTime = 0
    let frameCount = 0

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Smooth trail follow
      trail.current.x += (mouse.current.x - trail.current.x) * 0.1
      trail.current.y += (mouse.current.y - trail.current.y) * 0.1

      // Add movement ripple every few frames
      frameCount++
      const now = performance.now()
      const dist = Math.hypot(mouse.current.x - trail.current.x, mouse.current.y - trail.current.y)
      if (dist > 4 && now - lastRippleTime > 60) {
        ripples.current.push(new Ripple(trail.current.x, trail.current.y))
        lastRippleTime = now
      }

      // Draw & update ripples
      ripples.current = ripples.current.filter(r => !r.done)
      ripples.current.forEach(r => { r.update(); r.draw(ctx) })

      // Update cursor dot position
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${mouse.current.x - 5}px, ${mouse.current.y - 5}px)`
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trail.current.x - 18}px, ${trail.current.y - 18}px)`
      }

      animRef.current = requestAnimationFrame(animate)
    }

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      setVisible(true)
    }

    const onMouseLeave = () => setVisible(false)
    const onMouseEnter = () => setVisible(true)

    const onClick = (e) => {
      const burst = new ClickBurst(e.clientX, e.clientY)
      // Inject update/draw directly into ripples array wrapper
      ripples.current.push(burst)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('click', onClick)

    animRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="cursor-canvas"
        aria-hidden="true"
      />
      <div
        ref={cursorRef}
        className={`cursor-dot ${visible ? 'cursor-dot--visible' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={trailRef}
        className={`cursor-trail ${visible ? 'cursor-trail--visible' : ''}`}
        aria-hidden="true"
      />
    </>
  )
}
