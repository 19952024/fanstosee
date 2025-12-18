"use client"

import { useEffect, useRef } from "react"

interface InvestorAccessPageProps {
  onClose: () => void
}

export function InvestorAccessPage({ onClose }: InvestorAccessPageProps) {
  const chartProjRef = useRef<HTMLCanvasElement>(null)
  const chartDonutRef = useRef<HTMLCanvasElement>(null)
  const chartMixRef = useRef<HTMLCanvasElement>(null)
  const chartEngineRef = useRef<HTMLCanvasElement>(null)
  const chartFlowRef = useRef<HTMLCanvasElement>(null)
  const chartGrowthRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // Draw all charts
    const drawCharts = () => {
      if (chartProjRef.current) chartProj(chartProjRef.current)
      if (chartDonutRef.current) chartDonut(chartDonutRef.current)
      if (chartMixRef.current) chartMix(chartMixRef.current)
      if (chartEngineRef.current) chartEngine(chartEngineRef.current)
      if (chartFlowRef.current) chartFlow(chartFlowRef.current)
      if (chartGrowthRef.current) chartGrowth(chartGrowthRef.current)
    }

    drawCharts()
    window.addEventListener("resize", drawCharts)
    return () => window.removeEventListener("resize", drawCharts)
  }, [])

  // Chart drawing functions
  function chartProj(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260,
      padL = 46,
      padR = 16,
      padT = 24,
      padB = 30,
      gw = w - padL - padR,
      gh = h - padT - padB
    const labels = ["Y1", "Y2", "Y3", "Y4", "Y5"]
    const vals = [3.5, 12, 38, 120, 450]
    const maxV = Math.max(...vals) * 1.25
    const ax = (x: number) => padL + x * gw
    const ay = (y: number) => padT + gh - y * gh
    for (let i = 0; i <= 4; i++) {
      const y = i / 4,
        Y = ay(y)
      c.strokeStyle = "rgba(255,255,255,.12)"
      c.beginPath()
      c.moveTo(padL, Y)
      c.lineTo(padL + gw, Y)
      c.stroke()
      c.fillStyle = "rgba(255,255,255,.6)"
      c.font = "12px system-ui"
      c.fillText((maxV * y).toFixed(0), 8, Y + 4)
    }
    c.beginPath()
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        y = v / maxV,
        X = ax(x),
        Y = ay(y)
      if (i === 0) c.moveTo(X, ay(0))
      c.lineTo(X, Y)
    })
    c.lineTo(ax(1), ay(0))
    c.closePath()
    const grad = c.createLinearGradient(0, padT, 0, padT + gh)
    grad.addColorStop(0, "rgba(245,197,66,.32)")
    grad.addColorStop(1, "rgba(245,197,66,0)")
    c.fillStyle = grad
    c.fill()
    c.lineWidth = 2
    c.strokeStyle = "#f5c542"
    c.beginPath()
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        y = v / maxV,
        X = ax(x),
        Y = ay(y)
      if (i === 0) c.moveTo(X, Y)
      else c.lineTo(X, Y)
    })
    c.stroke()
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        y = v / maxV,
        X = ax(x),
        Y = ay(y)
      c.fillStyle = "#f7d468"
      c.beginPath()
      c.arc(X, Y, 3, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = "rgba(255,255,255,.8)"
      c.font = "12px system-ui"
      c.fillText(labels[i], X - 8, padT + gh + 18)
    })
    c.fillStyle = "rgba(255,255,255,.9)"
    c.font = "bold 13px system-ui"
    c.fillText("5-Year Revenue Projection (illustrative, $M)", padL, padT - 6)
  }

  function chartDonut(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260,
      cx = w / 2,
      cy = h / 2,
      r = 80
    const parts = [
      { name: "Sports Media", val: 50, color: "#f5c542" },
      { name: "Fantasy/entertainment", val: 30, color: "#ffffff" },
      { name: "AI Film", val: 20, color: "#cfd6ea" },
    ]
    const tot = parts.reduce((a, b) => a + b.val, 0)
    let a0 = -Math.PI / 2
    parts.forEach((p) => {
      const ang = (p.val / tot) * Math.PI * 2
      c.beginPath()
      c.moveTo(cx, cy)
      c.arc(cx, cy, r, a0, a0 + ang)
      c.closePath()
      c.fillStyle = p.color
      c.globalAlpha = 0.9
      c.fill()
      c.globalAlpha = 1
      a0 += ang
    })
    c.globalCompositeOperation = "destination-out"
    c.beginPath()
    c.arc(cx, cy, r * 0.6, 0, Math.PI * 2)
    c.fill()
    c.globalCompositeOperation = "source-over"
    c.fillStyle = "rgba(255,255,255,.9)"
    c.font = "12px system-ui"
    c.textAlign = "center"
    c.fillText("TAM Composition (illustrative)", cx, cy + r + 18)
  }

  function chartMix(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260,
      padL = 46,
      padR = 16,
      padT = 24,
      padB = 30,
      gw = w - padL - padR,
      gh = h - padT - padB
    const labels = ["E1", "E2", "E3", "E4", "E5", "E6"]
    const series = [
      { name: "Subscriptions", data: [0.25, 0.26, 0.27, 0.28, 0.28, 0.29], color: "#ffffff" },
      { name: "PPV", data: [0.28, 0.27, 0.26, 0.25, 0.24, 0.22], color: "#f5c542" },
      { name: "Ads", data: [0.18, 0.19, 0.2, 0.2, 0.21, 0.22], color: "#9fb3ff" },
      { name: "Sponsorship", data: [0.14, 0.14, 0.15, 0.16, 0.16, 0.17], color: "#dcdff0" },
      { name: "Licensing", data: [0.09, 0.09, 0.09, 0.1, 0.1, 0.1], color: "#b8bdd4" },
      { name: "Collectibles", data: [0.06, 0.05, 0.03, 0.01, 0.01, 0.0], color: "#8f98b8" },
    ]
    c.strokeStyle = "rgba(255,255,255,.12)"
    c.beginPath()
    c.moveTo(padL, padT)
    c.lineTo(padL, padT + gh)
    c.lineTo(padL + gw, padT + gh)
    c.stroke()
    const bw = (gw / labels.length) * 0.6
    labels.forEach((lab, i) => {
      const x = padL + i * (gw / labels.length) + (gw / labels.length - bw) / 2
      let yBase = padT + gh
      series.forEach((s) => {
        const hSeg = s.data[i] * gh
        c.fillStyle = s.color
        c.fillRect(x, yBase - hSeg, bw, hSeg)
        yBase -= hSeg
      })
      c.fillStyle = "rgba(255,255,255,.8)"
      c.font = "12px system-ui"
      c.fillText(lab, x + bw / 2 - 8, padT + gh + 18)
    })
    c.fillStyle = "rgba(255,255,255,.9)"
    c.font = "bold 13px system-ui"
    c.fillText("Revenue Mix (illustrative shares incl. Subs/PPV/Ads)", padL, padT - 6)
  }

  function chartEngine(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260
    const blocks = [
      { name: "Data", x: 20, y: 30, w: (w - 60) / 4, h: 60, c: "#cfe3ff" },
      { name: "Logic", x: 20 + ((w - 60) / 4 + 10), y: 30, w: (w - 60) / 4, h: 60, c: "#f5c542" },
      { name: "Simulation", x: 20 + 2 * ((w - 60) / 4 + 10) - 10, y: 30, w: (w - 60) / 4, h: 60, c: "#dfe6ff" },
      { name: "Cinematic", x: 20 + 3 * ((w - 60) / 4 + 10) - 20, y: 30, w: (w - 60) / 4, h: 60, c: "#ffffff" },
    ]
    c.font = "12px system-ui"
    c.textAlign = "center"
    c.textBaseline = "middle"
    blocks.forEach((b) => {
      c.fillStyle = b.c
      c.globalAlpha = 0.9
      c.fillRect(b.x, b.y, b.w, b.h)
      c.globalAlpha = 1
      c.fillStyle = "#000"
      c.fillText(b.name, b.x + b.w / 2, b.y + b.h / 2)
    })
    c.fillStyle = "rgba(255,255,255,.9)"
    c.font = "bold 13px system-ui"
    c.textAlign = "left"
    c.textBaseline = "alphabetic"
    c.fillText("Engine Pipeline (illustrative)", 20, 120)
  }

  function chartFlow(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260
    const steps = ["Engine", "Rights", "Content", "Distribution", "Community"]
    const colors = ["#f5c542", "#ffffff", "#dcdff0", "#b8bdd4", "#9fb3ff"]
    const xGap = w / (steps.length + 1)
    c.font = "12px system-ui"
    c.textAlign = "center"
    for (let i = 0; i < steps.length; i++) {
      const x = (i + 1) * xGap,
        y = 90
      c.fillStyle = colors[i]
      c.beginPath()
      c.arc(x, y, 20, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = "rgba(255,255,255,.9)"
      c.fillText(steps[i], x, y + 38)
      if (i < steps.length - 1) {
        c.strokeStyle = "rgba(255,255,255,.4)"
        c.beginPath()
        c.moveTo(x + 22, y)
        c.lineTo((i + 2) * xGap - 22, y)
        c.stroke()
      }
    }
    c.fillStyle = "rgba(255,255,255,.9)"
    c.font = "bold 13px system-ui"
    c.textAlign = "left"
    c.fillText("Use of Proceeds & Flywheel (illustrative)", 14, 24)
  }

  function chartGrowth(el: HTMLCanvasElement) {
    const c = el.getContext("2d")
    if (!c) return
    const DPR = window.devicePixelRatio || 1
    el.width = el.clientWidth * DPR
    el.height = 260 * DPR
    c.scale(DPR, DPR)
    const w = el.clientWidth,
      h = 260,
      padL = 46,
      padR = 16,
      padT = 28,
      padB = 30,
      gw = w - padL - padR,
      gh = h - padT - padB

    const years = [2024, 2025, 2026, 2027, 2028, 2029, 2030]
    const vals = [520, 540, 560, 585, 610, 630, 650]
    const maxV = Math.max(...vals) * 1.15

    const ax = (x: number) => padL + x * gw
    const ay = (y: number) => padT + gh - y * gh

    for (let i = 0; i <= 4; i++) {
      const y = i / 4,
        Y = ay(y)
      c.strokeStyle = "rgba(255,255,255,.12)"
      c.beginPath()
      c.moveTo(padL, Y)
      c.lineTo(padL + gw, Y)
      c.stroke()
      c.fillStyle = "rgba(255,255,255,.65)"
      c.font = "12px system-ui"
      c.fillText(Math.round(maxV * y).toString(), 8, Y + 4)
    }

    c.beginPath()
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        X = ax(x),
        Y = ay(v / maxV)
      if (i === 0) c.moveTo(X, ay(0))
      c.lineTo(X, Y)
    })
    c.lineTo(ax(1), ay(0))
    c.closePath()
    const grad = c.createLinearGradient(0, padT, 0, padT + gh)
    grad.addColorStop(0, "rgba(245,197,66,.28)")
    grad.addColorStop(1, "rgba(90,160,255,0)")
    c.fillStyle = grad
    c.fill()

    c.lineWidth = 2
    const lineGrad = c.createLinearGradient(padL, 0, padL + gw, 0)
    lineGrad.addColorStop(0, "#f5c542")
    lineGrad.addColorStop(1, "#9fc2ff")
    c.strokeStyle = lineGrad
    c.beginPath()
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        X = ax(x),
        Y = ay(v / maxV)
      if (i === 0) c.moveTo(X, Y)
      else c.lineTo(X, Y)
    })
    c.stroke()

    c.fillStyle = "#f7d468"
    vals.forEach((v, i) => {
      const x = i / (vals.length - 1),
        X = ax(x),
        Y = ay(v / maxV)
      c.beginPath()
      c.arc(X, Y, 3, 0, Math.PI * 2)
      c.fill()
      c.fillStyle = "rgba(255,255,255,.85)"
      c.font = "12px system-ui"
      c.textAlign = "center"
      c.fillText(years[i].toString(), X, padT + gh + 18)
      c.fillStyle = "#f7d468"
    })

    c.fillStyle = "rgba(255,255,255,.95)"
    c.font = "bold 13px system-ui"
    c.textAlign = "left"
    c.fillText("Global Sports Market Growth (2024–2030, $ Billions)", padL, padT - 8)
  }

  return (
    <div className="investor-page">
      <header className="investor-top">
        <div className="investor-brand">Fanstosee — Investor Access</div>
        <div className="flex gap-2.5 flex-wrap">
          <button onClick={onClose} className="btn ghost">
            Back to Site
          </button>
          <button onClick={() => alert("Replace with your PDF deck link")} className="btn gold">
            View Deck (PDF)
          </button>
        </div>
      </header>

      <main className="investor-hero goldFrame">
        <div className="investor-wrap">
          <h1>The Future of Sports Isn&apos;t Watched It&apos;s Witnessed</h1>
          <p className="investor-lead">
            Fanstosee is the first <strong>AI Sports Cinema Platform</strong>. We convert the world&apos;s most
            persistent question — <em>Who would win</em> — into a recurring, premium event format that compounds
            audience, sponsorship, and library value across sports and eras.
          </p>
          <div className="investor-band">
            <a className="btn gold" href="#the-ask">
              The Ask
            </a>
            <a className="btn" href="#market">
              Market
            </a>
            <a className="btn" href="#product">
              Innovation
            </a>
            <a className="btn" href="#revenue">
              Revenue
            </a>
            <a className="btn" href="#gtm">
              Go-To-Market
            </a>
            <a className="btn" href="#defense">
              Defensibility
            </a>
            <a className="btn" href="#roadmap">
              Roadmap
            </a>
          </div>
        </div>
      </main>

      <section id="the-ask" className="investor-section goldFrame">
        <div className="investor-pad investor-grid">
          <div>
            <h2>The Ask</h2>
            <p>
              We are raising <strong>$50,000,000</strong> to lead the category of <em>AI Sports Generation</em> and
              accelerate content, rights, engine, and distribution. Funds are allocated across engine R&amp;D,
              athlete/estate rights, premiere event production, and multi-sport expansion.
            </p>
            <div className="investor-bullets">
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Use of Proceeds:</strong> 35% AI engine and tooling, 25% talent and rights, 20% content and
                  premieres, 12% distribution and syndication, 8% working capital.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Milestones:</strong> Pilot season, 4 cross-sport premieres, partner distribution in 3 regions,
                  2M registered fans, breakeven by Year 4.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Target Outcome:</strong> $1.2B–$1.8B enterprise value within 5–6 years through premium IP,
                  data, and rights.
                </p>
              </div>
            </div>
          </div>
          <aside className="investor-toc">
            <a href="#market">Market</a>
            <a href="#product">Innovation</a>
            <a href="#revenue">Revenue</a>
            <a href="#fiveyear">5-Year Model</a>
            <a href="#gtm">Go-To-Market</a>
            <a href="#defense">Defensibility</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#team">Team</a>
          </aside>
        </div>
      </section>

      <section id="market" className="investor-section">
        <div className="investor-pad investor-grid">
          <div>
            <h2>Market</h2>
            <p>
              Fanstosee operates at the intersection of <strong>sports media &amp; streaming</strong>,{" "}
              <strong>fantasy &amp; entertainment</strong>, and <strong>AI-generated film/content</strong>. The category
              is expanding as rights fragment and fans demand programmable, on-demand experiences.
            </p>
            <div className="investor-bullets">
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>TAM:</strong> Global sports + creator economies, OTT, AI content creation.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>SAM:</strong> Era-debate fans across major sports seeking definitive outcomes.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>SOM:</strong> Early adopters via event premieres, syndication, and creator collabs.
                </p>
              </div>
            </div>
          </div>
          <div className="investor-chart">
            <canvas ref={chartDonutRef}></canvas>
          </div>
          <div className="investor-chart">
            <canvas ref={chartGrowthRef}></canvas>
          </div>
        </div>

        <div className="investor-pad">
          <h3 className="investor-goldSub">Market Focus</h3>
          <table className="investor-table">
            <thead>
              <tr>
                <th>Market</th>
                <th>Description</th>
                <th>2025 Value</th>
                <th>2030 Projection</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Sports Media & Streaming</strong>
                </td>
                <td>Global live, AI‑enhanced, and on‑demand sports entertainment</td>
                <td>$720B</td>
                <td>$1.2T</td>
              </tr>
              <tr>
                <td>
                  <strong>AI Fantasy Entertainment</strong>
                </td>
                <td>Cinematic AI simulations &amp; &quot;what‑if&quot; experiences across eras</td>
                <td>$230B</td>
                <td>$600B</td>
              </tr>
              <tr>
                <td>
                  <strong>AI Content & Storytelling</strong>
                </td>
                <td>Generative visual entertainment and interactive fan media</td>
                <td>$180B</td>
                <td>$700B</td>
              </tr>
              <tr>
                <td>
                  <strong>Total Addressable</strong>
                </td>
                <td>Fanstosee unifies these into a single experiential universe</td>
                <td>
                  <strong>$1.1T+</strong>
                </td>
                <td>
                  <strong>$2.5T+</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <h3 className="investor-goldSub">Beyond Sports — Expanding the Imagination Economy</h3>
          <p>
            Fanstosee™ is rooted in sports — built to settle the debates that have defined generations. Yet the same
            cinematic AI engine powering these simulations can evolve beyond the arena into{" "}
            <strong>fantasy entertainment, performance matchups, and cultural experiences</strong>. We are not replaying
            the past; we generate <em>&quot;what‑if&quot; events that never happened</em> — transforming timeless
            debates into premium, programmable entertainment. Our focus remains sports first, with optional expansion
            into broader culture over time.
          </p>
        </div>
      </section>

      <section id="product" className="investor-section goldFrame">
        <div className="investor-pad">
          <h2>Innovation</h2>
          <div className="investor-grid">
            <div>
              <h3>Predictive Logic</h3>
              <p>Outcomes via data fusion, momentum modeling, and context-aware probability.</p>
              <h3>Cinematic Motion AI</h3>
              <p>Transforms simulations into film-grade sequences with broadcast aesthetics.</p>
              <h3>Era Synchronization</h3>
              <p>Balances training, rules, and physical standards so the 1930s can meet the 2030s fairly.</p>
            </div>
            <div className="investor-chart">
              <canvas ref={chartEngineRef}></canvas>
            </div>
          </div>
        </div>
      </section>

      <section id="revenue" className="investor-section">
        <div className="investor-pad investor-grid">
          <div className="investor-chart">
            <canvas ref={chartMixRef}></canvas>
          </div>
          <div>
            <h2>Revenue Model</h2>
            <div className="investor-bullets">
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Subscriptions (SVOD):</strong> Library access, behind-the-scenes, and season passes.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>PPV Events:</strong> Premium marquee matchups with countdowns and replays.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Advertising (AVOD/CTV):</strong> In-stream ads, programmatic, and brand-safe inventory.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Sponsorships:</strong> Premium in-universe placements with brand-safe contexts.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Licensing &amp; Syndication:</strong> Regional broadcasts, OTT partners, and clips.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Data &amp; Analytics:</strong> Predictive feeds for teams, media, and sportsbooks.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Collectibles:</strong> Digital/physical drops aligned to premieres.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="fiveyear" className="investor-section goldFrame">
        <div className="investor-pad investor-grid">
          <div>
            <h2>5-Year Model (Illustrative)</h2>
            <p>
              Conservative trajectory assuming 4–6 marquee events per year scaling to 12+ by Year 5 with multi-sport
              coverage and international syndication.
            </p>
            <div className="investor-bullets">
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>Year 1–2: build engine, acquire rights, pilot season, early sponsorships.</p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>Year 3–4: scale events, add partner channels, expand to 3+ sports.</p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>Year 5: global distribution, strong library monetization, positive cash flow.</p>
              </div>
            </div>
          </div>
          <div className="investor-chart">
            <canvas ref={chartProjRef}></canvas>
          </div>
        </div>
      </section>

      <section id="gtm" className="investor-section">
        <div className="investor-pad">
          <h2>Go-To-Market & Partnerships</h2>
          <div className="investor-bullets">
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>
                Seasonal premieres with multi-week build-ups: AI trailers, training camp, faceoffs, and global premiere
                nights.
              </p>
            </div>
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>Creator/talent partners and sports media tie-ins to accelerate reach.</p>
            </div>
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>Brand-safe integrations — industry-standard tag sheets and clearances.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="defense" className="investor-section goldFrame">
        <div className="investor-pad">
          <h2>Defensibility</h2>
          <div className="investor-bullets">
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>
                <strong>Engine Advantage:</strong> Proprietary pipeline from data to cinematic output.
              </p>
            </div>
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>
                <strong>Rights &amp; Brand Safety:</strong> Layered approach for estates, likeness, and distribution.
              </p>
            </div>
            <div className="investor-row">
              <div className="investor-dot"></div>
              <p>
                <strong>Community Flywheel:</strong> Fan voting, creator ecosystems, and reusable library.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="investor-section">
        <div className="investor-pad investor-grid">
          <div>
            <h2>Roadmap & Use of Proceeds</h2>
            <div className="investor-bullets">
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Q1–Q2:</strong> Pilot, rights pipeline, MVP premieres.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Q3–Q4:</strong> Partnerships, data products, second sport launch.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Year 2–3:</strong> Multi-region distribution; 6–8 marquee events.
                </p>
              </div>
              <div className="investor-row">
                <div className="investor-dot"></div>
                <p>
                  <strong>Year 4–5:</strong> Library leverage; international versions; strong cash flow.
                </p>
              </div>
            </div>
          </div>
          <div className="investor-chart">
            <canvas ref={chartFlowRef}></canvas>
          </div>
        </div>
      </section>

      <section id="team" className="investor-section goldFrame">
        <div className="investor-pad">
          <h2>Team & Advisors</h2>
          <p>
            Founder-led with experience across AI, gaming, media, and sports storytelling. Advisors to include sports
            media veterans, AI research leaders, and rights specialists.
          </p>
        </div>
      </section>

      <section id="cta" className="investor-section goldFrame">
        <div
          className="investor-pad"
          style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}
        >
          <button onClick={() => alert("Replace with your deck link")} className="btn gold">
            View Deck (PDF)
          </button>
          <button onClick={() => alert("Replace with your Calendly")} className="btn">
            Book Investor Call
          </button>
          <button onClick={() => alert("Data Room access request")} className="btn">
            Request Data Room
          </button>
        </div>
      </section>

      <footer className="investor-footer">
        <div className="investor-legal">Fanstosee — © 2025</div>
      </footer>
    </div>
  )
}
