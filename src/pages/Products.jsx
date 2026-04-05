function Products() {
  return (
    <div className="container">

      <h2 className="section-title">Our Agricultural Products</h2>
      <p className="section-text" style={{ marginBottom: "40px" }}>
        At AgriGrow Solutions, we provide high-performance agricultural
        inputs designed to maximize yield, improve crop health, and
        support sustainable farming practices.
      </p>

      <div className="two-col">

        <div>
          <h3>🌱 Vegetable Seeds</h3>
          <p className="section-text">
            Premium hybrid vegetable seeds with high germination rates,
            disease resistance, and superior shelf life.
          </p>

          <h3>🌾 Field Crop Seeds</h3>
          <p className="section-text">
            High-yield field crop varieties tested for performance
            across diverse climatic conditions.
          </p>

          <h3>🌿 Organic Fertilizers</h3>
          <p className="section-text">
            Eco-friendly soil enhancement products that improve soil
            fertility and long-term productivity.
          </p>

          <h3>🚜 Agricultural Equipment</h3>
          <p className="section-text">
            Modern tools and equipment designed to make farming
            efficient, cost-effective, and technology-driven.
          </p>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="agriculture products"
            className="section-image"
          />
        </div>

      </div>

    </div>
  )
}

export default Products