import { useState } from 'react'

const events = [
  [1947, 'Themelimi i klubit'], [2001, 'Kupa e Kosovës'], [2003, 'Kampione e Kosovës'],
  [2018, 'Titulli i dytë'], [2020, 'Titulli i tretë'], [2026, 'Faza eliminatore e Conference League'],
]

export default function History() {
  const [period, setPeriod] = useState('all')
  const shown = events.filter(([year]) =>
    period === 'all' || (period === 'old' ? year < 2000 : year >= 2000))
  return (
    <section id="historiku">
      <h2>Historiku</h2>
      <p><select value={period} onChange={e => setPeriod(e.target.value)} aria-label="Periudha">
        <option value="all">Të gjitha</option>
        <option value="old">Para vitit 2000</option>
        <option value="new">Nga viti 2000</option>
      </select></p>
      <div className="grid">
        {shown.map(([year, text]) => <div className="card" key={year}><h3>{year}</h3>{text}</div>)}
      </div>
    </section>
  )
}