import { useState } from 'react'

export default function PitStopCake() {
  const [wished, setWished] = useState(false)

  return (
    <article className="panel cake-panel">
      <div className="section-heading">
        <span className="section-index mono">01 / PIT STOP</span>
        <span className="mono section-tag">BIRTHDAY CEREMONY</span>
      </div>
      <h2>Make a wish.<br /><span>Call the pit.</span></h2>
      <div className="cake-blueprint">
        <span className="blueprint-coordinate mono">N 22° / LAP 01</span>
        <svg className="cake-svg" viewBox="0 0 420 240" role="img" aria-label="Kue ulang tahun geometris dengan lilin menyala">
          <path d="M108 119l101-52 103 52-103 52z" fill="#ece8f4" stroke="#1e1a26" strokeWidth="2" />
          <path d="M108 119v57l101 52v-57z" fill="#d9d1e8" stroke="#1e1a26" strokeWidth="2" />
          <path d="M209 171v57l103-52v-57z" fill="#c6badf" stroke="#1e1a26" strokeWidth="2" />
          <path d="M108 137l101 53 103-53" fill="none" stroke="var(--accent)" strokeWidth="3" />
          <g
            aria-label={wished ? 'Lilin sudah dipadamkan' : 'Tiup lilin'}
            className="candle-control"
            onClick={() => setWished(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setWished(true)
              }
            }}
            role="button"
            tabIndex="0"
          >
            <rect x="136" y="9" width="164" height="91" fill="transparent" pointerEvents="all" />
            <path d="M152 97v-33m47 9V38m50 34V40m39 60V66" stroke="#1e1a26" strokeWidth="7" strokeLinecap="square" />
            <path d="M152 64c-12-11 0-19 0-29 12 10 13 20 0 29m47-26c-12-11 0-19 0-29 12 10 13 20 0 29m50 2c-12-11 0-19 0-29 12 10 13 20 0 29m39 29c-12-11 0-19 0-29 12 10 13 20 0 29" fill="#e66f00" stroke="#1e1a26" strokeWidth="1.5" className={wished ? 'flame-out' : 'flame-lit'} />
          </g>
          <path d="M86 200h42m164-11h42M90 73h28m197 134h23" stroke="#cfc7de" strokeWidth="1" strokeDasharray="4 4" />
          <text x="210" y="145" textAnchor="middle" className="cake-label">GEBBY / 22</text>
        </svg>
        <span className="blueprint-scale mono">SCALE 1:22</span>
      </div>
      <div className="cake-bottom">
        <p className="mono wish-status">{wished ? 'WISH LOGGED // SEASON 22 READY' : 'FOUR LIGHTS. ONE VERY IMPORTANT WISH.'}</p>
        {wished && <p className="wish-message">Semoga tahun ini penuh hal baik, tawa yang lepas, dan banyak hari yang terasa seperti kemenangan.</p>}
        <button className="button button-dark extinguish-button" onClick={() => setWished(true)} type="button">
          {wished ? 'WISH SECURED ✓' : 'EXTINGUISH'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
