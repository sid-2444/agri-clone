import { NavLink, useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        Micro Seeds
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/manufacturing">Manufacturing</NavLink>
        <NavLink to="/location">Location</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <button className="btn-primary" onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </nav>
  )
}

export default Navbar