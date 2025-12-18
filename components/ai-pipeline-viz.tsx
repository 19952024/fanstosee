"use client"

import { useEffect, useRef } from "react"

export function AIPipelineViz() {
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

    const nodes = [
      { x: 0.18, y: 0.25, r: 14, label: "Data" },
      { x: 0.18, y: 0.65, r: 14, label: "Strategy" },
      { x: 0.5, y: 0.45, r: 16, label: "Engine" },
      { x: 0.82, y: 0.3, r: 14, label: "Simulation" },
      { x: 0.82, y: 0.6, r: 14, label: "Cinema" },
    ]
    const flows = [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
    ]
    const particles = Array.from({ length: 120 }, () => ({ t: Math.random(), path: Math.random() < 0.5 ? 0 : 1 }))

    function drawNode(n: any) {
      const x = n.x * W,
        y = n.y * H,
        r = n.r * DPR
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2)
      g.addColorStop(0, "rgba(255,255,255,.9)")
      g.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r * 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = "#0b0b0f"
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "rgba(255,255,255,.45)"
      ctx.lineWidth = 2 * DPR
      ctx.stroke()
      ctx.fillStyle = "#eaeaf2"
      ctx.font = 12 * DPR + "px system-ui"
      ctx.textAlign = "center"
      ctx.fillText(n.label, x, y + 4 * DPR)
    }

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      const bg = ctx.createLinearGradient(0, 0, 0, H)
      bg.addColorStop(0, "rgba(255,255,255,.06)")
      bg.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, W, H)

      ctx.lineWidth = 2 * DPR
      flows.forEach((f) => {
        const a = nodes[f[0]],
          b = nodes[f[1]]
        const gx = ctx.createLinearGradient(a.x * W, a.y * H, b.x * W, b.y * H)
        gx.addColorStop(0, "rgba(255,255,255,.5)")
        gx.addColorStop(1, "rgba(245,197,66,.7)")
        ctx.strokeStyle = gx
        ctx.beginPath()
        const cx = (a.x * W + b.x * W) / 2,
          cy = (a.y * H + b.y * H) / 2 - 40 * DPR
        ctx.moveTo(a.x * W, a.y * H)
        ctx.quadraticCurveTo(cx, cy, b.x * W, b.y * H)
        ctx.stroke()
      })

      particles.forEach((p) => {
        p.t += 0.006 + Math.random() * 0.002
        if (p.t > 1) p.t = 0
        const f = flows[(p.path ? 2 : Math.floor(Math.random() * flows.length)) % flows.length]
        const a = nodes[f[0]],
          b = nodes[f[1]]
        const cx = (a.x + b.x) / 2,
          cy = (a.y + b.y) / 2 - 0.08
        const t = p.t
        const x = lerp(lerp(a.x, cx, t), lerp(cx, b.x, t), t) * W
        const y = lerp(lerp(a.y, cy, t), lerp(cy, b.y, t), t) * H
        const r = 2 * DPR
        const c = "rgba(255,255,255," + (0.6 - 0.6 * (t - 0.5) * (t - 0.5)) + ")"
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      })

      nodes.forEach(drawNode)
      requestAnimationFrame(draw)
    }
    draw()

    const handleResize = () => {
      size()
    }
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return <canvas ref={canvasRef} id="aiViz" className="w-full h-full block" />
}
