import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Contact from '../components/Contact'
import BikeCard from '../components/BikeCard'
import { bikes } from '../data/bikes'

const featured = bikes.slice(0, 3)

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Aanbod preview */}
      <section className="preview" id="aanbod">
        <div className="section-inner">
          <div className="section-header">
            <p className="section-eyebrow">Occasie &amp; nieuwe modellen</p>
            <h2 className="section-title">Ons Aanbod</h2>
            <p className="section-sub">Een greep uit ons huidig aanbod. Bekijk alle beschikbare motoren op onze aanbodpagina.</p>
          </div>
          <div className="bikes-grid preview-grid">
            {featured.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
          <div className="preview-cta">
            <Link to="/aanbod" className="btn-primary">Bekijk volledig aanbod →</Link>
          </div>
        </div>
      </section>

      <Services />
      <Contact />
    </>
  )
}
