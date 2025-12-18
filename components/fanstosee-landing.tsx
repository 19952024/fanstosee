"use client"

import { useEffect, useRef, useState } from "react"
import { ArenaBackground } from "./arena-background"
import { CrowdCanvas } from "./crowd-canvas"
import { AIPipelineViz } from "./ai-pipeline-viz"
import { WaitlistModal } from "./waitlist-modal"
import { InvestorAccessPage } from "./investor-access-page"

export function FanstoseeLanding() {
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [showInvestor, setShowInvestor] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [mountKey, setMountKey] = useState(0)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            obs.unobserve(e.target)
          }
        }),
      { threshold: 0.2 },
    )
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el))

    const video = videoRef.current
    const userInteractionListeners: Array<{ event: string; listener: () => void }> = []
    
    if (video) {
      const tryPlay = async () => {
        try {
          video.muted = true
          video.setAttribute("controls", "controls")
          
          const p = video.play()
          if (p && typeof p.then === 'function') await p
        } catch (e) {
          console.warn("Video autoplay failed:", e)
          // Ensure controls are always available
          video.setAttribute("controls", "controls")
        }
      }

      // Add error handling for video loading
      video.addEventListener("error", (e) => {
        console.error("Video failed to load:", e)
        video.setAttribute("controls", "controls")
      })

      // Set up video event listener
      video.addEventListener("loadeddata", tryPlay, { once: true })
      
      // Set up user interaction listeners with proper cleanup
      const userInteractionHandler = () => {
        if (video.paused) tryPlay()
      }
      
      ;["touchstart", "pointerdown", "click"].forEach((ev) => {
        document.addEventListener(ev, userInteractionHandler, { passive: true })
        userInteractionListeners.push({ event: ev, listener: userInteractionHandler })
      })
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowWaitlist(false)
        setShowInvestor(false)
      }
    }
    window.addEventListener("keydown", handleEsc)

    return () => {
      window.removeEventListener("keydown", handleEsc)
      obs.disconnect()
      // Clean up user interaction listeners
      userInteractionListeners.forEach(({ event, listener }) => {
        document.removeEventListener(event, listener)
      })
    }
  }, [mountKey])

  const handleCloseInvestor = () => {
    setShowInvestor(false)
    setMountKey((prev) => prev + 1)
  }

  if (showInvestor) {
    return <InvestorAccessPage onClose={handleCloseInvestor} />
  }

  return (
    <div className="stage" key={mountKey}>
      {/* Header */}
      <header className="topbar">
        <div className="logo">
          <span>Fanstosee — © 2025</span>
        </div>
        <div className="flex gap-2.5 flex-wrap">
          <a href="#video" className="btn ghost">
            Watch the Simulation
          </a>
          <button onClick={() => setShowWaitlist(true)} className="btn primary">
            Join the Waitlist
          </button>
          <button onClick={() => setShowInvestor(true)} className="btn blue">
            Investor Access
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero">
        <ArenaBackground />
        <div className="inner">
          <div className="reveal">
            <h1 style={{ color: "#fff" }}>The Debate Ends Here</h1>
          </div>
          <div className="reveal subhead">
            Fanstosee - Worlds First AI Sports Generation Platform For Fantasy Matches
          </div>

          {/* Video Shell */}
          <div id="video" className="videoShell reveal">
            <video
              ref={videoRef}
              id="fsVideo"
              preload="auto"
              className="w-full h-full object-cover block bg-black"
              autoPlay
              loop
              muted
              playsInline
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", background: "#000" }}
              onError={(e) => {
                console.error("Video loading error:", e);
                const video = e.target as HTMLVideoElement;
                video.style.display = "none";
                // Show a fallback message or image
                const fallback = document.createElement("div");
                fallback.innerHTML = "Video unavailable - Please refresh the page";
                fallback.style.cssText = "display: flex; align-items: center; justify-content: center; height: 100%; color: white; font-size: 18px;";
                video.parentNode?.appendChild(fallback);
              }}
            >
              <source src="/video/fanstosee.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="posterBadge">Premiere Teaser</div>
          </div>

          {/* CTA Row */}
          <div className="ctaRow reveal">
            <a className="btn primary" href="#video">
              Watch the Simulation
            </a>
            <button onClick={() => setShowWaitlist(true)} className="btn ghost">
              Join the Waitlist
            </button>
            <button onClick={() => setShowInvestor(true)} className="btn blue">
              Investor Access
            </button>
          </div>

          {/* Elevated Slab */}
          <section className="slab reveal goldFram">
            <div className="neonSpine"></div>
            <div className="grid">
              <div className="col">
                <h3>Every Argument Settled By AI</h3>
                <div className="pullQuote">No bias. No speculation. Only truth crafted for fans to see.</div>
                <p>
                  From barbershops to broadcasts living rooms to locker rooms one question has always divided us. Who
                  would win
                </p>
                <p>
                  Fanstosee exists to settle those arguments once and for all. We built a platform that lets the legends
                  of the past meet the innovators of today where eras align physics normalize and data dictates destiny.
                </p>
                <p>
                  Every simulation is both a story and a study driven by analytics and rendered like cinema powered by
                  the same curiosity that has united sports fans for nearly a century. This is not fantasy. It is fandom
                  made visible.
                </p>
                <div className="eraRow">
                  <span className="eraRange">1900s to 2000&apos;s</span>
                </div>
              </div>
              <div className="col">
                <h3>How The Platform Comes Together</h3>
                <div className="vizWrap">
                  <AIPipelineViz />
                </div>
              </div>
            </div>
          </section>

          {/* Hype Pipeline */}
          <section className="hype goldGlow reveal goldFram">
            <div className="wrapX">
              <div className="tile">
                <div className="titleRow">
                  <div className="badge">Build Up</div>
                  <h4>Ai Trailers</h4>
                </div>
                <p>Event teasers announce matchups with cinematic narration title cards and countdowns.</p>
              </div>
              <div className="tile">
                <div className="titleRow">
                  <div className="badge">Momentum</div>
                  <h4>Training Camp</h4>
                </div>
                <p>Workout sequences progress logs and coach notes to show how the simulation learns.</p>
              </div>
              <div className="tile">
                <div className="titleRow">
                  <div className="badge">Drama</div>
                  <h4>Faceoffs</h4>
                </div>
                <p>Press conferences and storylines set the stakes with crowd energy and predictive odds overlays.</p>
              </div>
              <div className="tile">
                <div className="titleRow">
                  <div className="badge">Partners</div>
                  <h4>Brand Integrations</h4>
                </div>
                <p>
                  Premium sponsor moments as in universe creative and interactive placements that feel native to the
                  show.
                </p>
              </div>
            </div>
          </section>

          {/* Feature Cards */}
          <div className="strip goldFram">
            <div className="card reveal">
              <div className="glow"></div>
              <h3>From Imagination To Immersion</h3>
              <p>
                Fans vote on dream matchups predict outcomes and relive reimagined seasons from every era. Not
                speculation. Spectacle.
              </p>
            </div>
            <div className="card reveal">
              <div className="glow"></div>
              <h3>Every Era Deserves Its Voice</h3>
              <p>
                We bridge decades connect fans from the 1930s to the 2030s and immortalize legacy through intelligent
                cinema.
              </p>
            </div>
            <div className="card reveal">
              <div className="glow"></div>
              <h3>The Future Is Witnessed</h3>
              <p>A cross sport universe expanding into basketball football soccer MMA and beyond.</p>
            </div>
          </div>

          {/* Future Section */}
          <section className="future goldGlow reveal goldFram">
            <div className="inner">
              <h3>The Future Of Sports Is Not Watched It Is Witnessed</h3>
              <p>
                Fanstosee is building an intelligent sports universe that expands across sports. Each sport becomes a
                dimension connected by statistics storytelling and simulation. Fans can watch predict and co create
                matchups that no broadcaster or league could make possible.
              </p>
            </div>
          </section>
        </div>
      </main>

      <div className="footerSpacer" style={{ height: "60px" }}></div>
      <footer>
        <div>
          <span>Fanstosee — © 2025</span>
        </div>
      </footer>

      {/* Arena Effects */}
      <div className="arena" aria-hidden="true">
        <div className="bowl"></div>
        <div className="rim"></div>
        <div className="topGlow"></div>
      </div>
      <div className="crowdWrap">
        <CrowdCanvas />
        <div className="crowdGlow"></div>
      </div>

      {/* Modals */}
      <WaitlistModal isOpen={showWaitlist} onClose={() => setShowWaitlist(false)} />
    </div>
  )
}
