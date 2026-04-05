import PageHero from "../components/PageHero"

function Manufacturing() {
  return (
    <>
      <PageHero title="Our Manufacturing Process" />

      <section className="page-section">
        <div className="container">
  <div className="two-col">
    <div>
      <h2 className="section-title">Manufacturing Excellence</h2>
      <p className="section-text">
        Our advanced seed processing units follow strict quality control
        protocols to ensure genetic purity and high germination rates.
      </p>
      <p className="section-text">
        From sourcing to packaging, every step is monitored using
        modern agricultural technology.
      </p>
    </div>

    <img
      src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
      alt="manufacturing"
      className="section-image"
    />
  </div>
</div>
      </section>
    </>
  )
}

export default Manufacturing