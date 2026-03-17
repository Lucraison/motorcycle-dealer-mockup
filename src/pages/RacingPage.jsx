const tijdlijn = [
  { jaar: '1994', titel: 'De eerste kriebels', tekst: 'Dirk Van Mol krijgt de racingmicrobe te pakken. Hij stapt samen met Koen Vianen in de populaire 4 uur wedstrijden.' },
  { jaar: '1995', titel: 'Eerste podium op Zolder', tekst: 'Samen met Renaat De Keulenaer behalen ze hun eerste podium op de omloop van Zolder. Een onvergetelijk moment.' },
  { jaar: 'Na \'95', titel: 'Een val maakt een einde aan het actief rijden', tekst: 'Op de trainingen in Carol komt Dirk zwaar ten val. Zijn actieve wedstrijdcarrière zit erop — maar de passie blijft.' },
  { jaar: '20 jaar', titel: 'Materiaalsteun voor rijders', tekst: 'Dirk blijft 20 jaar lang betrokken bij de motorsport door rijders te ondersteunen met materiaal. Zijn hart blijft op het circuit.' },
]

export default function RacingPage() {
  return (
    <div className="racing-page">
      {/* Hero */}
      <div className="racing-hero">
        <div className="racing-hero-inner">
          <p className="section-eyebrow">Van Mol Racing Team</p>
          <h1 className="racing-title">Racing zit in het bloed</h1>
          <p className="racing-hero-sub">
            Dirk Van Mol is niet alleen motorzaakman — hij is een echte motorsportliefhebber met een rijke racegeschiedenis.
          </p>
        </div>
      </div>

      {/* Tijdlijn */}
      <div className="section-inner">
        <div className="racing-layout">
          <div className="racing-story">
            <h2 className="racing-section-title">Het verhaal van Dirk</h2>
            <div className="tijdlijn">
              {tijdlijn.map((item, i) => (
                <div key={i} className="tijdlijn-item">
                  <div className="tijdlijn-jaar">{item.jaar}</div>
                  <div className="tijdlijn-content">
                    <h3>{item.titel}</h3>
                    <p>{item.tekst}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="racing-fotos">
            <div className="racing-foto-grid">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="racing-foto-placeholder">
                  <span>Racingfoto {n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="racing-cta">
          <p>Gepassioneerd door motorsport? Kom langs in onze zaak in Temse.</p>
          <a href="/#contact" className="btn-primary">Neem contact op</a>
        </div>
      </div>
    </div>
  )
}
