import { Routes, Route } from "react-router-dom"
import Layout from "./layout/Layout"

import Home from "./pages/Home"
import About from "./pages/About"
import Products from "./pages/Products"
import Manufacturing from "./pages/Manufacturing"
import Location from "./pages/Location"
import Contact from "./pages/Contact"
import Login from "./pages/Login"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/manufacturing" element={<Manufacturing />} />
        <Route path="/location" element={<Location />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App