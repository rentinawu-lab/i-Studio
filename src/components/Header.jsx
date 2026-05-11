import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <div className="container-fluid sticky-top">
    <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light border-bottom border-2 border-white">
            <Link to="/" className="navbar-brand">
                <h1>iSTUDIO</h1>
            </Link>
            <button type="button" className="navbar-toggler ms-auto me-0" data-bs-toggle="collapse"
                data-bs-target="#navbarCollapse">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
                <div className="navbar-nav ms-auto">
                    <Link to="/" className="nav-item nav-link">Home</Link>
                    <Link to="/about" className="nav-item nav-link">About</Link>
                    <Link to="/service" className="nav-item nav-link">Services</Link>
                    <Link to="/project" className="nav-item nav-link">Projects</Link>
                    <div className="nav-item dropdown">
                        <button type="button" className="nav-link dropdown-toggle btn btn-link" data-bs-toggle="dropdown" aria-expanded="false">Pages</button>
                        <div className="dropdown-menu bg-light mt-2">
                            <Link to="/feature" className="dropdown-item">Features</Link>
                            <Link to="/team" className="dropdown-item">Our Team</Link>
                            <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
                            <Link to="/404" className="dropdown-item">404 Page</Link>
                        </div>
                    </div>
                    <Link to="/contact" className="nav-item nav-link">Contact</Link>
                </div>
            </div>
        </nav>
    </div>
</div>
  )
}
