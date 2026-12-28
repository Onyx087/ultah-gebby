import { useEffect, useState } from 'react'

function getCountdown() {
  const now = new Date()
  const birthday = new Date(2026, 11, 30)
  const remaining = Math.max(0, birthday.getTime() - now.getTime())
  const days = Math.floor(remaining / 86_400_000)
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000)
  const minutes = Math.floor((remaining % 3_600_000) / 60_000)
  const seconds = Math.floor((remaining % 60_000) / 1_000)
  return { days, hours, minutes, seconds }
}

export default function IntroGate({ onEnter }) {
  const [countdown, setCountdown] = useState(getCountdown)
  const [sequence, setSequence] = useState(false)
  const [lightsOut, setLightsOut] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!sequence) return undefined
    const startTimer = window.setTimeout(() => setLightsOut(true), 1250)
    const exitTimer = window.setTimeout(onEnter, 2450)
    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(exitTimer)
    }
  }, [sequence, onEnter])

  const time = [
    ['DAYS', countdown.days],
    ['HRS', countdown.hours],
    ['MIN', countdown.minutes],
    ['SEC', countdown.seconds],
  ]

  return (
    <div className={`intro-gate ${sequence ? 'intro-sequencing' : ''} ${lightsOut ? 'intro-lights-out' : ''}`}>
      <div className="gate-paper">
        <div className="gate-topline mono"><span>FIA / TIMING TOWER</span><span>SESSION 30.12.26</span></div>
        <div className="start-lights" aria-label="Lima lampu start">
          {Array.from({ length: 5 }, (_, index) => <span className="start-light" key={index} style={{ '--light-index': index }} />)}
        </div>
        <p className="mono gate-caption">{lightsOut ? 'LIGHTS OUT — HAPPY BIRTHDAY GEBBY' : 'WAITING FOR THE GRID'}</p>
        <div className="countdown-row">
          {time.map(([label, value]) => (
            <div className="countdown-unit" key={label}>
              <span className="countdown-number">{String(value).padStart(2, '0')}</span>
              <span className="mono countdown-label">{label}</span>
            </div>
          ))}
        </div>
        <button className="button button-dark gate-enter" disabled={sequence} onClick={() => setSequence(true)} type="button">
          {sequence ? 'LIGHTS OUT…' : 'PREVIEW / ENTER'} <span aria-hidden="true">↗</span>
        </button>
        <p className="mono gate-date">BIRTHDAY GRAND PRIX · 22 LAPS AROUND THE SUN</p>
      </div>
    </div>
  )
}
