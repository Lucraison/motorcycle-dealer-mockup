export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-inner contact-inner">
        <div className="contact-info">
          <p className="section-eyebrow">Kom langs of neem contact op</p>
          <h2 className="section-title light">Contacteer Ons</h2>
          <ul className="contact-list">
            <li>
              <span className="contact-icon">📍</span>
              <div>
                <strong>Adres</strong>
                <p>Krijgsbaan 78, 9140 Temse</p>
              </div>
            </li>
            <li>
              <span className="contact-icon">📞</span>
              <div>
                <strong>Telefoon</strong>
                <p><a href="tel:037111792">03 711 17 92</a></p>
                <p><a href="tel:0475258326">0475 258 326</a></p>
              </div>
            </li>
            <li>
              <span className="contact-icon">✉</span>
              <div>
                <strong>E-mail</strong>
                <p><a href="mailto:info@dirkvanmol.be">info@dirkvanmol.be</a></p>
              </div>
            </li>
            <li>
              <span className="contact-icon">🕐</span>
              <div>
                <strong>Openingsuren</strong>
                <p>Ma – Vr: 9u – 18u</p>
                <p>Za: 9u – 17u</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="contact-form">
          <h3>Stuur ons een bericht</h3>
          <form onSubmit={e => e.preventDefault()}>
            <div className="form-row">
              <input type="text" placeholder="Uw naam" required />
              <input type="tel" placeholder="Telefoonnummer" />
            </div>
            <input type="email" placeholder="E-mailadres" required />
            <textarea placeholder="Uw bericht of vraag over een motor..." rows={5} required />
            <button type="submit" className="btn-primary">Verzenden</button>
          </form>
        </div>
      </div>
    </section>
  )
}
