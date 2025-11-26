// src/components/NavBar.jsx
import './NavBar.css'

function NavBar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="nav-logo">
          EasyFly<span>.ai</span>
        </div>
        <nav className="nav-links">
          <a href="#product">Product</a>
          <a href="#how-it-works">How it works</a>
          <a href="#tech">Tech</a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

export default NavBar