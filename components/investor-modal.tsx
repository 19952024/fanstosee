"use client"

import { useEffect, useRef } from "react"

interface InvestorModalProps {
  isOpen: boolean
  onClose: () => void
}

export function InvestorModal({ isOpen, onClose }: InvestorModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setTimeout(() => {
      const DPR = window.devicePixelRatio || 1
      canvas.width = canvas.clientWidth * DPR
      canvas.height = 220 * DPR
      ctx.scale(DPR, DPR)

      const labels = ["E1", "E2", "E3", "E4", "E5", "E6"]
      const vals = [1.0, 1.6, 2.3, 3.1, 4.2, 5.4]
      const w = canvas.clientWidth,
        h = 220,
        padL = 40,
        padR = 16,
        padT = 20,
        padB = 28
      const gw = w - padL - padR,
        gh = h - padT - padB
      const maxV = Math.max(...vals) * 1.2

      ctx.fillStyle = "rgba(255,255,255,.8)"
      ctx.font = "12px system-ui"
      ctx.strokeStyle = "rgba(255,255,255,.25)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(padL, padT)
      ctx.lineTo(padL, padT + gh)
      ctx.lineTo(padL + gw, padT + gh)
      ctx.stroke()

      const steps = 4
      for (let i = 0; i <= steps; i++) {
        const y = padT + gh - (i / steps) * gh
        ctx.strokeStyle = "rgba(255,255,255,.12)"
        ctx.beginPath()
        ctx.moveTo(padL, y)
        ctx.lineTo(padL + gw, y)
        ctx.stroke()
        const val = ((maxV * i) / steps).toFixed(1)
        ctx.fillStyle = "rgba(255,255,255,.6)"
        ctx.fillText(val, 8, y + 4)
      }

      const bw = (gw / vals.length) * 0.6
      for (let i = 0; i < vals.length; i++) {
        const x = padL + i * (gw / vals.length) + (gw / vals.length - bw) / 2
        const bh = (vals[i] / maxV) * gh
        const g = ctx.createLinearGradient(0, padT + gh - bh, 0, padT + gh)
        g.addColorStop(0, "#f7d468")
        g.addColorStop(1, "#f5c542")
        ctx.fillStyle = g
        ctx.fillRect(x, padT + gh - bh, bw, bh)
        ctx.fillStyle = "rgba(255,255,255,.8)"
        ctx.fillText(labels[i], x + bw / 2 - 6, padT + gh + 18)
      }

      ctx.fillStyle = "rgba(255,255,255,.9)"
      ctx.font = "bold 13px system-ui"
      ctx.fillText("Projected Event Revenue (illustrative)", padL, padT - 6)
    }, 50)
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="modal show"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modalCard" role="dialog" aria-modal="true" aria-labelledby="invTitle">
        <button className="closeX" onClick={onClose}>
          ✕
        </button>
        <h3 id="invTitle">Investor Access</h3>
        <div className="field">
          <p>
            <strong>Why invest</strong> We convert the worlds loudest sports question into programmable event IP. The
            debate already owns culture our platform owns the answer and the audience that shows up to see it.
          </p>
        </div>
        <div className="field">
          <p>
            <strong>Revenue</strong> Multi tier: PPV style windows, sponsorship and brand beats, licensing and
            syndication, collectibles and limited drops.
          </p>
        </div>
        <div className="field">
          <p>
            <strong>Innovation moat</strong> Predictive logic outcomes, cinematic motion rendering, era synchronization,
            signature broadcast aesthetic, and a community flywheel.
          </p>
        </div>
        <div className="field">
          <p>
            <strong>Scale</strong> Cross sport expansion and seasonal event cadence create compounding audience and
            library value.
          </p>
        </div>
        <div className="field">
          <canvas
            ref={canvasRef}
            id="invChart"
            width="520"
            height="220"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,.15)",
              background: "rgba(0,0,0,.25)",
            }}
          ></canvas>
        </div>
        <div className="modalActions">
          <button className="btn primary" onClick={() => alert("Replace with your deck link")}>
            View Investor Deck
          </button>
          <button className="btn blue" onClick={() => alert("Replace with your data room link")}>
            Request Data Room
          </button>
        </div>
      </div>
    </div>
  )
}
