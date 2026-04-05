import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email || !password) {
      setError("Please enter email and password")
      return
    }

    // Demo login (replace with real backend later)
    if (email === "admin@agrigrow.com" && password === "123456") {
      navigate("/")
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          🌱
        </div>

        <h2>Welcome to AgriGrow Solutions</h2>
        <p className="login-sub">Sign in to continue</p>

        <button className="google-btn">
          Continue with Google
        </button>

        <div className="divider">OR</div>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-btn">
            Sign in
          </button>
        </form>

        <div className="login-footer">
          <span>Forgot password?</span>
          <span>Need an account? <strong>Sign up</strong></span>
        </div>

      </div>
    </div>
  )
}

export default Login