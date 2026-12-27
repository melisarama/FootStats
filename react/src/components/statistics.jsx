import { useState } from 'react'
import './statistics.css'



import { useState } from 'react'

const seasons = {
  '2026/27': { Ndeshje: 28, Fitore: 18, Gola: 51, Pikë: 58 },
  '2025/26': { Ndeshje: 36, Fitore: 23, Gola: 64, Pikë: 75 },
  '2024/25': { Ndeshje: 36, Fitore: 21, Gola: 59, Pikë: 69 },
}

export default function Stats() {
  const [season, setSeason] = useState('2026/27')
  return (
    <section id="statistikat">
      <h2>Statistikat</h2>
      <p><select value={season} onChange={e => setSeason(e.target.value)} aria-label="Sezoni">
        {Object.keys(seasons).map(s => <option key={s}>{s}</option>)}
      </select></p>
      <div className="grid">
        {Object.entries(seasons[season]).map(([label, value]) => (
          <div className="card" key={label}>{label}<h2>{value}</h2></div>
        ))}
      </div>
    </section>
  )
}
