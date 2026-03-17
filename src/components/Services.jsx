const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
        <path d="M8 12l2 2 4-4"/>
      </svg>
    ),
    titel: 'Aankoop',
    omschrijving: 'Wij kopen uw tweedehands motor aan tegen een eerlijke prijs. Snelle afhandeling, geen gedoe.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h18v4H3z"/>
        <path d="M3 10h18v11H3z"/>
        <path d="M9 21V10"/>
      </svg>
    ),
    titel: 'Verkoop',
    omschrijving: 'Groot aanbod nieuwe en recente occasiemotoren. Honda, Kawasaki, Yamaha, Aprilia en meer.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3-3a1 1 0 000-1.4L19 3.3a1 1 0 00-1.4 0z"/>
        <path d="M4 20l6.4-6.4"/>
        <path d="M3 21l1-1"/>
      </svg>
    ),
    titel: 'Onderhoud & Herstellingen',
    omschrijving: 'Volledig onderhoud en herstellingen voor alle merken. Vakkundig en betrouwbaar.',
  },
]

export default function Services() {
  return (
    <section className="services" id="diensten">
      <div className="section-inner">
        <div className="section-header">
          <p className="section-eyebrow">Wat wij doen</p>
          <h2 className="section-title">Onze Diensten</h2>
        </div>
        <div className="services-grid">
          {services.map(s => (
            <div key={s.titel} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3>{s.titel}</h3>
              <p>{s.omschrijving}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
