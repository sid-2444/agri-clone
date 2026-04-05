import Stats from "../components/Stats"
import Why from "../components/Why"
import CTA from "../components/CTA"
import { useNavigate } from "react-router-dom"

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <div className="hero">
        <h1>Growing Success, Seed by Seed</h1>
        <p>Premium agricultural seeds trusted nationwide.</p>
        <div>
          <button className="btn-primary" onClick={() => navigate("/products")}>
            Browse Products
          </button>
          <button className="btn-secondary" onClick={() => navigate("/contact")}>
            Get Quote
          </button>
        </div>
      </div>

      <Stats />
      <Why />
      <CTA />
    </>
  )
}

export default Home