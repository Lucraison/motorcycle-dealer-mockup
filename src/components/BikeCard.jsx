export default function BikeCard({ bike }) {
  const { merk, model, jaar, km, prijs, img } = bike

  return (
    <article className="bike-card">
      <div className="bike-img-wrap">
        <img src={img} alt={`${merk} ${model}`} loading="lazy" />
        <span className="bike-badge">{merk}</span>
        <span className="bike-rijbewijs">{bike.rijbewijs}</span>
      </div>
      <div className="bike-info">
        <h3 className="bike-model">{model}</h3>
        <div className="bike-meta">
          <span>{jaar}</span>
          <span className="dot">·</span>
          <span>{km.toLocaleString('nl-BE')} km</span>
        </div>
        <div className="bike-footer">
          <span className="bike-price">€ {prijs.toLocaleString('nl-BE')}</span>
          <a href="#contact" className="btn-card">Meer info</a>
        </div>
      </div>
    </article>
  )
}
