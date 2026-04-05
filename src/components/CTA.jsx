import { useNavigate } from "react-router-dom"

function CTA() {
  const navigate = useNavigate()

  return (
    <div className="cta">
      <h2>Ready to Transform Your Farm?</h2>
      <button className="btn-primary" onClick={() => navigate("/contact")}>
        Get Free Consultation
      </button>
    </div>
  )
}

export default CTA