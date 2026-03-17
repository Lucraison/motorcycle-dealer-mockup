import { useState } from 'react'
import { bikes, merken } from '../data/bikes'
import BikeCard from './BikeCard'

export default function Listings() {
  const [activeMerk, setActiveMerk] = useState('Alle')

  const filtered = activeMerk === 'Alle'
    ? bikes
    : bikes.filter(b => b.merk === activeMerk)

  return (
    <section className="listings" id="aanbod">
      <div className="section-inner">
        <div className="section-header">
          <p className="section-eyebrow">Occasie &amp; nieuwe modellen</p>
          <h2 className="section-title">Ons Aanbod</h2>
        </div>

        <div className="filter-bar" id="merken">
          {merken.map(m => (
            <button
              key={m}
              className={`filter-btn ${activeMerk === m ? 'active' : ''}`}
              onClick={() => setActiveMerk(m)}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="bikes-grid">
          {filtered.map(bike => (
            <BikeCard key={bike.id} bike={bike} />
          ))}
        </div>
      </div>
    </section>
  )
}
