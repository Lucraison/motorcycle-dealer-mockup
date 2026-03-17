export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-small">Moto's</span>
            <span className="logo-big">Dirk Van Mol</span>
          </div>
          <p>Reeds 40 jaar gespecialiseerd in aankoop en verkoop van recente motorfietsen.</p>
        </div>
        <div className="footer-links">
          <strong>Navigatie</strong>
          <ul>
            <li><a href="#aanbod">Ons aanbod</a></li>
            <li><a href="#merken">Merken</a></li>
            <li><a href="#diensten">Diensten</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-contact">
          <strong>Contact</strong>
          <p>Krijgsbaan 78, 9140 Temse</p>
          <p><a href="tel:037111792">03 711 17 92</a></p>
          <p><a href="mailto:info@dirkvanmol.be">info@dirkvanmol.be</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Moto's Dirk Van Mol · Krijgsbaan 78, 9140 Temse</span>
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="footer-fb"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
          </svg>
        </a>
      </div>
    </footer>
  )
}
