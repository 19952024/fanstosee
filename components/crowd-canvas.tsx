"use client"

import { useEffect, useRef } from "react"

export function CrowdCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas: any = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let W = 0,
      H = 0
    const DPR = devicePixelRatio || 1

    function size() {
      W = canvas.width = canvas.offsetWidth * DPR
      H = canvas.height = canvas.offsetHeight * DPR
    }
    size()

    const rows = 8
    const people: any[] = []
    const flashes: any[] = []

    function init() {
      people.length = 0
      for (let r = 0; r < rows; r++) {
        const yBase = H * (0.25 + r * (0.75 / rows))
        const count = Math.floor(40 + r * 12)
        for (let i = 0; i < count; i++) {
          people.push({
            x: Math.random() * W,
            y: yBase + (Math.random() * 10 - 5),
            s: 0.8 + r * 0.08 + Math.random() * 0.15,
            b: 0.15 + Math.random() * 0.2,
            t: Math.random() * Math.PI * 2,
          })
        }
      }
    }
    init()

    function spawnFlash() {
      flashes.push({ x: Math.random() * W, y: H * (0.25 + Math.random() * 0.7), life: 0 })
      if (flashes.length > 60) flashes.shift()
    }

    function blob(x: number, y: number, s: number) {
      ctx.beginPath()
      ctx.ellipse(x, y - 6 * s, 6 * s, 8 * s, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(x, y + 2 * s, 12 * s, 8 * s, 0, 0, Math.PI * 2)
      ctx.fill()
    }

    let t = 0,
      lastSpawn = 0

    function tick() {
      t += 0.016
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = "#06070c"
      ctx.fillRect(0, 0, W, H)
      const flash = (Math.sin(t * 1.3) + 1) / 2
      const flash2 = (Math.sin(t * 0.7 + 1.2) + 1) / 2
      const wavePhase = Math.sin(t * 0.6) * 0.5 + 0.5
      people.forEach((p) => {
        const sway = Math.sin(t * 1.8 + p.t) * 2
        const yy = p.y + Math.sin(t * 0.9 + p.t) * 1.2
        const phone = 0.06 * (0.5 + 0.5 * Math.sin((p.x / W) * 10 + t * 1.2))
        const bright = 0.12 + p.b * 0.35 + flash * 0.07 + flash2 * 0.05 + phone * wavePhase
        ctx.fillStyle = "rgba(255,255,255," + bright + ")"
        blob(p.x + sway, yy, p.s * DPR)
      })
      if (t - lastSpawn > 0.25 + Math.random() * 0.6) {
        lastSpawn = t
        spawnFlash()
      }
      flashes.forEach((f) => {
        f.life += 0.06
        const a = Math.max(0, 1 - f.life)
        const r = 40 * DPR + f.life * 200 * DPR
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r)
        grad.addColorStop(0, "rgba(255,255,255," + 0.28 * a + ")")
        grad.addColorStop(1, "rgba(255,255,255,0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2)
        ctx.fill()
      })
      for (let i = flashes.length - 1; i >= 0; i--) {
        if (flashes[i].life > 1.0) flashes.splice(i, 1)
      }
      requestAnimationFrame(tick)
    }
    tick()

    const handleResize = () => {
      size()
      init()
    }
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return <canvas ref={canvasRef} id="crowd" className="w-full h-full block" />
}
