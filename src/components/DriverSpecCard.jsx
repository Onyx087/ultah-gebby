const stats = [
  { name: 'CAT AFFINITY', value: 100 },
  { name: 'GR63 & OP81 SYNC', value: 100 },
  { name: 'OSCAR CALMNESS', value: 90 },
  { name: 'GEORGE POSE PRECISION', value: 95 },
]

export default function DriverSpecCard() {
  return (
    <article className="panel spec-panel">
      <div className="section-heading">
        <span className="section-index mono">02 / SEASON UPGRADE</span>
        <span className="mono section-tag">FIA FORM / 22-B</span>
      </div>
      <h2>Driver spec<br /><span>sheet.</span></h2>
      <div className="spec-ident">
        <div><span className="mono spec-label">DRIVER</span><strong>Gebby</strong></div>
        <div><span className="mono spec-label">CAR NO.</span><strong className="spec-number">#22</strong></div>
        <div><span className="mono spec-label">CONSTRUCTOR</span><strong>Scuderia Meow</strong></div>
        <div><span className="mono spec-label">CLASSIFICATION</span><strong>Certified legend</strong></div>
      </div>
      <div className="stat-list">
        {stats.map((stat) => (
          <div className="stat-row" key={stat.name}>
            <div className="stat-meta mono"><span>{stat.name}</span><span>{stat.value}%</span></div>
            <div className="stat-track"><span style={{ width: `${stat.value}%` }} /></div>
          </div>
        ))}
      </div>
      <p className="mono spec-footnote">SCRUTINEER'S NOTE: ABSOLUTELY NO NOTES.</p>
    </article>
  )
}
