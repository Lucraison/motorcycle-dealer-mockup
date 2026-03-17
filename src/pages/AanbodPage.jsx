import { useState, useMemo } from 'react'
import BikeCard from '../components/BikeCard'
import { bikes, merken, types, rijbewijzen, MAX_PRIJS } from '../data/bikes'

const rijbewijsInfo = {
  A1: 'Vanaf 16 jaar · max 125cc',
  A2: 'Vanaf 18 jaar · max 35kW',
  A:  'Vanaf 24 jaar · onbeperkt',
}

const typeLabels = {
  naked:     'Naked',
  scooter:   'Scooter',
  adventure: 'Adventure',
  sport:     'Sport',
  tourer:    'Tourer',
}

function toggle(arr, val) {
  return arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val]
}

export default function AanbodPage() {
  const [filMerk,      setFilMerk]      = useState([])
  const [filRijbewijs, setFilRijbewijs] = useState([])
  const [filType,      setFilType]      = useState([])
  const [filPrijsMax,  setFilPrijsMax]  = useState(MAX_PRIJS)
  const [filtersOpen,  setFiltersOpen]  = useState(false)

  const filtered = useMemo(() => bikes.filter(b => {
    if (filMerk.length      && !filMerk.includes(b.merk))           return false
    if (filRijbewijs.length && !filRijbewijs.includes(b.rijbewijs)) return false
    if (filType.length      && !filType.includes(b.type))           return false
    if (b.prijs > filPrijsMax)                                       return false
    return true
  }), [filMerk, filRijbewijs, filType, filPrijsMax])

  const hasFilters = filMerk.length || filRijbewijs.length || filType.length || filPrijsMax < MAX_PRIJS

  function reset() {
    setFilMerk([])
    setFilRijbewijs([])
    setFilType([])
    setFilPrijsMax(MAX_PRIJS)
  }

  return (
    <div className="aanbod-page">
      {/* Page header */}
      <div className="aanbod-header">
        <div className="aanbod-header-inner">
          <p className="section-eyebrow">Occasie &amp; nieuwe modellen</p>
          <h1 className="aanbod-title">Ons Aanbod</h1>
          <p className="aanbod-sub">{filtered.length} motor{filtered.length !== 1 ? 'en' : ''} beschikbaar</p>
        </div>
      </div>

      <div className="aanbod-layout">
        {/* Mobile filter toggle */}
        <button className="filters-toggle" onClick={() => setFiltersOpen(o => !o)}>
          {filtersOpen ? 'Filters verbergen' : 'Filters tonen'}
          {hasFilters && <span className="filter-dot" />}
        </button>

        {/* Sidebar */}
        <aside className={`filters-sidebar ${filtersOpen ? 'open' : ''}`}>

          {/* Rijbewijs */}
          <div className="filter-group">
            <h3 className="filter-group-title">Rijbewijs</h3>
            {rijbewijzen.map(r => (
              <label key={r} className="filter-option">
                <input
                  type="checkbox"
                  checked={filRijbewijs.includes(r)}
                  onChange={() => setFilRijbewijs(prev => toggle(prev, r))}
                />
                <span className="filter-label">
                  <strong>{r}</strong>
                  <small>{rijbewijsInfo[r]}</small>
                </span>
              </label>
            ))}
          </div>

          {/* Type */}
          <div className="filter-group">
            <h3 className="filter-group-title">Type</h3>
            {types.map(t => (
              <label key={t} className="filter-option">
                <input
                  type="checkbox"
                  checked={filType.includes(t)}
                  onChange={() => setFilType(prev => toggle(prev, t))}
                />
                <span className="filter-label">{typeLabels[t] ?? t}</span>
              </label>
            ))}
          </div>

          {/* Merk */}
          <div className="filter-group">
            <h3 className="filter-group-title">Merk</h3>
            {merken.map(m => (
              <label key={m} className="filter-option">
                <input
                  type="checkbox"
                  checked={filMerk.includes(m)}
                  onChange={() => setFilMerk(prev => toggle(prev, m))}
                />
                <span className="filter-label">{m}</span>
              </label>
            ))}
          </div>

          {/* Prijs */}
          <div className="filter-group">
            <h3 className="filter-group-title">
              Max prijs
              <span className="price-value">€ {filPrijsMax.toLocaleString('nl-BE')}</span>
            </h3>
            <input
              type="range"
              min={1000}
              max={MAX_PRIJS}
              step={500}
              value={filPrijsMax}
              onChange={e => setFilPrijsMax(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-range-labels">
              <span>€ 1.000</span>
              <span>€ {MAX_PRIJS.toLocaleString('nl-BE')}</span>
            </div>
          </div>

          {hasFilters && (
            <button className="btn-reset" onClick={reset}>Filters wissen</button>
          )}
        </aside>

        {/* Grid */}
        <section className="aanbod-grid-wrap">
          {filtered.length > 0 ? (
            <div className="bikes-grid">
              {filtered.map(bike => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>Geen motoren gevonden voor deze filters.</p>
              <button className="btn-primary" onClick={reset}>Filters wissen</button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
