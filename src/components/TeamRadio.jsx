import { useState } from 'react'

export default function TeamRadio() {
  const [playing, setPlaying] = useState(false)

  return (
    <article className={`panel radio-panel ${playing ? 'radio-playing' : ''}`}>
      <div className="section-heading">
        <span className="section-index mono">03 / TEAM RADIO</span>
        <span className="mono radio-active"><i />{playing ? 'RADIO ACTIVE' : 'STANDBY'}</span>
      </div>
      <div className="radio-title-row">
        <h2>Message<br /><span>from the pit.</span></h2>
        <div className="equalizer" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ '--bar-index': i }} />)}</div>
      </div>
      <div className="radio-log">
        <p className="mono radio-time">[ 22:00:00 ] &nbsp; GEBBY, COPY?</p>
        <p className="radio-quote">“Selamat ulang tahun ke-22, Gebby! Semoga semua yang kamu impikan pelan-pelan masuk racing line dan jadi kenyataan. Terus jadi kamu yang paling seru—kami selalu ada di pit wall, dukung setiap lap-mu.”</p>
        <p className="mono radio-signoff">— YOUR FAVOURITE PIT CREW</p>
      </div>
      <button className="button radio-button" onClick={() => setPlaying((current) => !current)} type="button">
        {playing ? 'STOP TRANSCRIPT' : 'PLAY TRANSCRIPT'} <span aria-hidden="true">{playing ? '■' : '▶'}</span>
      </button>
    </article>
  )
}
