import { useCallback, useState } from 'react'
import IntroGate from './components/IntroGate.jsx'
import HeroSection from './components/HeroSection.jsx'
import PitStopCake from './components/PitStopCake.jsx'
import DriverSpecCard from './components/DriverSpecCard.jsx'
import TeamRadio from './components/TeamRadio.jsx'
import PaddockQuiz from './components/PaddockQuiz.jsx'
import PitPassVouchers from './components/PitPassVouchers.jsx'
import DrsModal from './components/DrsModal.jsx'

const accents = {
  gebby: { name: 'Gebby Edition', color: '#7e6bc4' },
  gr63: { name: 'GR63 / Teal', color: '#009e96' },
  op81: { name: 'OP81 / Papaya', color: '#e66f00' },
}

export default function App() {
  const [theme, setTheme] = useState('gebby')
  const [entered, setEntered] = useState(false)
  const enterApp = useCallback(() => setEntered(true), [])

  return (
    <main className="app-shell" style={{ '--accent': accents[theme].color }}>
      {!entered && <IntroGate onEnter={enterApp} />}
      <header className="site-header page-wrap">
        <a className="masthead" href="#top" aria-label="Paddock Pass home">
          <span className="masthead-mark">PP<span> / </span>26</span>
          <span className="masthead-caption">THE BIRTHDAY GRAND PRIX<br />SPECIAL EDITION · VOL. 22</span>
        </a>
        <div className="theme-control" aria-label="Pilih warna aksen">
          <span className="mono theme-label">ACCENT /</span>
          {Object.entries(accents).map(([key, accent]) => (
            <button
              aria-label={`Pilih ${accent.name}`}
              aria-pressed={theme === key}
              className={`theme-dot ${theme === key ? 'is-selected' : ''}`}
              key={key}
              onClick={() => setTheme(key)}
              style={{ '--dot-color': accent.color }}
              title={accent.name}
              type="button"
            />
          ))}
          <span className="mono theme-name">{accents[theme].name}</span>
        </div>
      </header>

      <HeroSection />
      <div className="rule page-wrap" />
      <section className="page-wrap feature-grid" aria-label="Birthday paddock features">
        <PitStopCake />
        <DriverSpecCard />
      </section>
      <section className="page-wrap radio-quiz-grid">
        <TeamRadio />
        <PaddockQuiz />
      </section>
      <PitPassVouchers />
      <footer className="page-wrap site-footer">
        <span className="mono">PRINTED FOR GEBBY — 30.12.2026</span>
        <DrsModal />
        <span className="mono footer-edition">PADDOCK PASS / END OF ISSUE</span>
      </footer>
    </main>
  )
}
