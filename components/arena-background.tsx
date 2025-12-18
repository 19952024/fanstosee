"use client"

import { useEffect, useRef } from "react"

export function ArenaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas: any = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Themes
    const themes = [
      { name: "ice", beams: ["#8ec2ff", "#cfe3ff", "#ffffff"], glow: "#9ecbff", tw: "#dff0ff" },
      { name: "royal", beams: ["#5aa0ff", "#b0c8ff", "#f5c542"], glow: "#f5c542", tw: "#fff9d6" },
      { name: "steel", beams: ["#8fb3ff", "#c0d0ff", "#e5ecff"], glow: "#c7d6ff", tw: "#ffffff" },
    ]
    const T = themes[Math.floor(Math.random() * themes.length)]
    // const T = themes[1]

    let W = 0,
      H = 0
    const DPR = Math.min(2, devicePixelRatio || 1)
    let t = 0
    let rafId: number | null = null
    const beams: any[] = []
    const twinkles: any[] = []

    function resize() {
      const hero = canvas.parentElement
      if (!hero) return
      W = hero.clientWidth
      H = hero.clientHeight
      canvas.width = Math.max(1, W * DPR)
      canvas.height = Math.max(1, H * DPR)
      canvas.style.height = H + "px"
      canvas.style.width = W + "px"
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
    }

    function rand(a: number, b: number) {
      return a + Math.random() * (b - a)
    }

    function init() {
      beams.length = 0
      twinkles.length = 0
      const count = Math.floor(rand(6, 10))
      for (let i = 0; i < count; i++) {
        beams.push({
          x0: rand(-W * 0.2, W * 1.2),
          y0: rand(-H * 0.1, H * 0.2),
          x1: rand(-W * 0.1, W * 1.1),
          y1: rand(H * 0.5, H * 1.1),
          w: rand(18, 42),
          speed: rand(0.15, 0.45),
          hue: T.beams[Math.floor(Math.random() * T.beams.length)],
          phase: rand(0, Math.PI * 2),
        })
      }
      const twc = Math.floor(rand(120, 180))
      for (let i = 0; i < twc; i++) {
        twinkles.push({
          x: rand(0, W),
          y: rand(H * 0.42, H * 0.88),
          r: rand(0.5, 1.8),
          b: rand(0.2, 0.9),
          s: rand(1.2, 2.4),
          p: rand(0, Math.PI * 2),
        })
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      const g = ctx.createLinearGradient(0, 0, 0, H)
      g.addColorStop(0, "rgba(10,16,28,1)")
      g.addColorStop(0.55, "rgba(9,12,22,1)")
      g.addColorStop(1, "rgba(8,10,18,1)")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)

      const rg = ctx.createRadialGradient(W * 0.5, 0, H * 0.1, W * 0.5, 0, H * 0.9)
      rg.addColorStop(0, hex2rgba(T.glow, 0.28))
      rg.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = rg
      ctx.fillRect(0, 0, W, H)

      ctx.globalCompositeOperation = "lighter"
      beams.forEach((b) => {
        const wobble = Math.sin(t * b.speed * 0.6 + b.phase) * 18
        const x0 = b.x0 + Math.sin(t * b.speed + b.phase) * 30
        const x1 = b.x1 + Math.cos(t * b.speed * 0.7 + b.phase) * 30 + wobble
        const y0 = b.y0
        const y1 = b.y1

        const w = b.w + Math.sin(t * b.speed + b.phase) * 6
        const grad = ctx.createLinearGradient(x0, y0, x1, y1)
        grad.addColorStop(0, hex2rgba(b.hue, 0))
        grad.addColorStop(0.35, hex2rgba(b.hue, 0.24))
        grad.addColorStop(0.65, hex2rgba("#ffffff", 0.12))
        grad.addColorStop(1, hex2rgba(b.hue, 0))
        ctx.strokeStyle = grad
        ctx.lineWidth = w
        ctx.lineCap = "round"
        ctx.beginPath()
        ctx.moveTo(x0, y0)
        ctx.lineTo(x1, y1)
        ctx.stroke()
      })

      const hg = ctx.createLinearGradient(0, H * 0.6, 0, H)
      hg.addColorStop(0, "rgba(255,255,255,0)")
      hg.addColorStop(1, hex2rgba(T.glow, 0.12))
      ctx.fillStyle = hg
      ctx.fillRect(0, H * 0.55, W, H * 0.5)

      twinkles.forEach((st) => {
        const amp = 0.5 + Math.sin(t * st.s + st.p) * 0.5
        const a = Math.max(0, Math.min(1, st.b + amp * 0.35))
        ctx.fillStyle = hex2rgba(T.tw, a * 0.9)
        ctx.beginPath()
        ctx.arc(st.x, st.y, st.r + amp * 0.6, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalCompositeOperation = "source-over"
    }

    function loop() {
      if (prefersReduce) return
      t += 0.016
      draw()
      rafId = requestAnimationFrame(loop)
    }

    function hex2rgba(hex: string, a: number) {
      const h = hex.replace("#", "").trim()
      const bigint = Number.parseInt(
        h.length === 3
          ? h
              .split("")
              .map((c) => c + c)
              .join("")
          : h,
        16,
      )
      const r = (bigint >> 16) & 255,
        g = (bigint >> 8) & 255,
        b = bigint & 255
      return `rgba(${r},${g},${b},${a})`
    }

    function start() {
      resize()
      init()
      draw()
      if (!prefersReduce) loop()
    }

    const handleResize = () => {
      if (rafId) cancelAnimationFrame(rafId)
      start()
    }

    window.addEventListener("resize", handleResize, { passive: true })
    start()

    return () => {
      window.removeEventListener("resize", handleResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas ref={canvasRef} id="arenaBG" className="absolute inset-0 h-[60vh] w-full block pointer-events-none z-0" />
  )
}
