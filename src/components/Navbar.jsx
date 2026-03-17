import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-top">
        <span>📞 03 711 17 92</span>
        <span>✉ info@dirkvanmol.be</span>
      </div>
      <nav className="navbar-main">
        <Link to="/" className="navbar-logo" onClick={close}>
          <span className="logo-small">Moto's</span>
          <span className="logo-big">Dirk Van Mol</span>
        </Link>

        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          <li><Link to="/aanbod"       onClick={close}>Aanbod</Link></li>
          <li><Link to="/merken"       onClick={close}>Merken</Link></li>
          <li><Link to="/racing"       onClick={close}>Racing</Link></li>
          <li><Link to="/virtual-tour" onClick={close}>Virtual tour</Link></li>
          <li>
            <a href={isHome ? '#contact' : '/#contact'} onClick={close}>Contact</a>
          </li>
          <li>
            <a href="tel:037111792" className="btn-nav">Bel ons</a>
          </li>
        </ul>

        <button
          className="hamburger"
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  )
}
