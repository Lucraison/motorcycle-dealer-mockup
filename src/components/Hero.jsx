export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-eyebrow">Reeds 40 jaar uw vertrouwde motorzaak</p>
        <h1 className="hero-title">
          Nieuwe &amp; Occasie<br />
          <span>Motorfietsen</span>
        </h1>
        <p className="hero-sub">
          Aankoop · Verkoop · Onderhoud &amp; Herstellingen<br />
          Krijgsbaan 78, 9140 Temse
        </p>
        <div className="hero-actions">
          <a href="#aanbod" className="btn-primary">Bekijk ons aanbod</a>
          <a href="#contact" className="btn-outline">Neem contact op</a>
        </div>
      </div>
      <div className="hero-badge">
        <span className="badge-number">40</span>
        <span className="badge-text">jaar<br />ervaring</span>
      </div>
    </section>
  )
}
