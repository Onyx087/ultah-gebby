import { useEffect, useState } from 'react'

const confettiColors = ['#7e6bc4', '#b8a9dc', '#009e96', '#e66f00', '#1e1a26']

function CatHelmet() {
  return (
    <svg className="cat-illustration" viewBox="0 0 420 340" role="img" aria-labelledby="cat-title">
      <title id="cat-title">Ilustrasi kucing berhelm balap nomor 22</title>
      <path d="M92 276c-21-19-33-46-29-79 4-36 25-64 56-78l-8-72 60 39c28-10 61-10 90 1l55-39-5 75c28 17 45 45 48 78 4 39-12 70-41 90" fill="#ece8f4" stroke="currentColor" strokeWidth="3" />
      <path d="M104 174c26-20 58-31 94-31 45 0 83 15 108 41l-4 64c-22 30-58 46-104 46-43 0-77-16-98-44z" fill="#fff" stroke="currentColor" strokeWidth="3" />
      <path d="M142 220c9-8 18-8 27 0m77 0c9-8 18-8 27 0M197 239l9 7 9-7m-9 7c-5 10-13 13-22 9m22-9c5 10 13 13 22 9" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <path d="M107 154c17-32 48-49 90-52 46-3 83 14 106 47l-8 39c-23-21-55-32-98-32-38 0-70 11-95 34z" fill="var(--accent)" stroke="currentColor" strokeWidth="3" />
      <path d="M139 171c24-14 54-21 88-20 28 1 50 6 69 16" fill="none" stroke="#1e1a26" strokeWidth="2" />
      <path d="M129 200c10-20 25-32 43-38m83 1c19 7 34 19 44 38" fill="none" stroke="#1e1a26" strokeWidth="2" />
      <text x="211" y="126" textAnchor="middle" className="helmet-number">22</text>
      <path d="M114 284c-15 12-29 17-44 13m239 3c15 12 30 16 45 11" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      <path d="M70 91h28m-14-14v28m255 77h24m-12-12v24M57 262h26m-13-13v26" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="337" cy="106" r="4" fill="#e66f00" /><circle cx="75" cy="133" r="3" fill="#009e96" />
      <text x="335" y="304" className="mono-svg">FIG. 01 / PADDOCK CAT</text>
    </svg>
  )
}

export default function HeroSection() {
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    if (confetti.length === 0) return undefined
    const timeout = window.setTimeout(() => setConfetti([]), 2500)
    return () => window.clearTimeout(timeout)
  }, [confetti])

  function dropConfetti() {
    setConfetti(Array.from({ length: 52 }, (_, index) => ({
      id: `${Date.now()}-${index}`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 0.6}s`,
      color: confettiColors[index % confettiColors.length],
      rotate: `${Math.random() * 240}deg`,
    })))
  }

  return (
    <section className="page-wrap hero-section" id="top">
      {confetti.map((piece) => (
        <span className="confetti-piece" key={piece.id} style={{ '--piece-left': piece.left, '--piece-delay': piece.delay, '--piece-color': piece.color, '--piece-rotate': piece.rotate }} />
      ))}
      <div className="hero-copy">
        <p className="mono hero-kicker">EDITION: 30.12.2026 <span>//</span> SECTOR 01</p>
        <h1>HAPPY <span>22<sup>ND</sup></span><br />GEBBY<span className="period">.</span></h1>
        <p className="hero-deck">Dua puluh dua tahun di grid.<br />Masih pole position di hati semua orang.</p>
        <button className="button ticket-button" onClick={dropConfetti} type="button">
          <span className="ticket-notch" aria-hidden="true" />DROP CONFETTI<span className="button-arrow" aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="hero-art">
        <div className="art-note mono"><span>GRID POSITION</span><strong>22</strong></div>
        <CatHelmet />
        <div className="hero-art-caption mono"><span>SCUDERIA MEOW</span><span>EST. BIRTHDAY · 2026</span></div>
      </div>
      <div className="hero-side-note mono">AN ORIGINAL PADDOCK PASS<br />BIRTHDAY ISSUE / 01 OF 01</div>
    </section>
  )
}
