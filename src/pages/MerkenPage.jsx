import { merken } from '../data/merken'

const categories = [...new Set(merken.map(m => m.categorie))]

export default function MerkenPage() {
  return (
    <div className="merken-page">
      <div className="aanbod-header">
        <div className="aanbod-header-inner">
          <p className="section-eyebrow">Wat wij in huis hebben</p>
          <h1 className="aanbod-title">Merken &amp; Producten</h1>
          <p className="aanbod-sub">
            Naast motoren kan u bij ons ook terecht voor motorkleding, helmen, banden, olie en accessoires.
          </p>
        </div>
      </div>

      <div className="section-inner">
        <div className="merken-grid">
          {merken.map(m => (
            <div key={m.naam} className="merk-card">
              <div className="merk-initial">
                {m.naam.charAt(0)}
              </div>
              <div className="merk-info">
                <strong>{m.naam}</strong>
                <span className="merk-cat">{m.categorie}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="merken-note">
          <p>Niet gevonden wat u zoekt? Neem gerust contact op — wij helpen u verder.</p>
          <a href="/#contact" className="btn-primary">Contacteer ons</a>
        </div>
      </div>
    </div>
  )
}
