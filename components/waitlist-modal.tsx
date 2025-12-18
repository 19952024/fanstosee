"use client"

import { useState } from "react"

interface WaitlistModalProps {
  isOpen: boolean
  onClose: () => void
}

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  const handleSubmit = () => {
    if (!name || !email) {
      alert("Please enter at least your name and email")
      return
    }
    const entry = { name, email, phone, ts: Date.now() }
    try {
      const cur = JSON.parse(localStorage.getItem("fs_waitlist") || "[]")
      cur.push(entry)
      localStorage.setItem("fs_waitlist", JSON.stringify(cur))
      alert("Thanks You are on the waitlist")
      setName("")
      setEmail("")
      setPhone("")
      onClose()
    } catch (e) {
      alert("Saved locally")
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="modal show"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modalCard" role="dialog" aria-modal="true" aria-labelledby="wlTitle">
        <button className="closeX" onClick={onClose}>
          ✕
        </button>
        <h3 id="wlTitle">Join The Waitlist</h3>
        <div className="field">
          <label htmlFor="wlName">Name</label>
          <input
            id="wlName"
            type="text"
            placeholder="Your Name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="wlEmail">Email</label>
          <input
            id="wlEmail"
            type="email"
            placeholder="name@email.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="wlPhone">Phone</label>
          <input
            id="wlPhone"
            type="tel"
            placeholder="(555) 555-5555"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="modalActions">
          <button className="btn ghost" onClick={onClose}>
            Close
          </button>
          <button className="btn primary" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}
