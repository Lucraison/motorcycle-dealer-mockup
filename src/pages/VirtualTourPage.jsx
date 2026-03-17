export default function VirtualTourPage() {
  return (
    <div className="virtual-page">
      <div className="aanbod-header">
        <div className="aanbod-header-inner">
          <p className="section-eyebrow">Bekijk onze showroom</p>
          <h1 className="aanbod-title">Virtuele Tour</h1>
          <p className="aanbod-sub">Ontdek onze showroom van thuis uit.</p>
        </div>
      </div>
      <div className="section-inner">
        <div className="virtual-placeholder">
          <div className="virtual-icon">360°</div>
          <h2>Virtuele rondleiding</h2>
          <p>De 360° tour van onze showroom wordt hier binnenkort beschikbaar. Kom in de tussentijd gerust langs!</p>
          <a href="/#contact" className="btn-primary">Plan een bezoek</a>
        </div>
      </div>
    </div>
  )
}
