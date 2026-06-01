import React from 'react'
import { useNavigate } from 'react-router-dom'

const pizza = "🍕";
const lock = "🔐";
const openLock = "🔓";
const closeLock = "🔒";
const carrito = "🛒";

const Navbar = () => {

    const navigate = useNavigate();
    const total = 25000;
    const token = false;

    return (
        <nav className="navbar navbar-expand-lg bg-black w-100">
  <div className="container-fluid">
    <a className="navbar-brand text-light" href="#">Pizzería Mamma Mía!</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarText">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item mx-2">
          <button type="button" className="btn btn-outline-light" onClick={() => navigate("/")}>{pizza} Home</button>
        </li>
        {token ? (
          <>
            <li className="nav-item mx-2">
              <button type="button" className="btn btn-outline-light">{openLock} Profile</button>
            </li>
            <li className="nav-item mx-2">
              <button type="button" className="btn btn-outline-light">{closeLock} Logout</button>
            </li>
          </>
        ) : (
          <>
            <li className="nav-item mx-2">
              <button type="button" className="btn btn-outline-light" onClick={() => navigate("/login")}>{lock} Login</button>
            </li>
            <li className="nav-item mx-2">
              <button type="button" className="btn btn-outline-light" onClick={() => navigate("/register")}>{lock} Register</button>
            </li>
          </>
        )}
      </ul>
      <span className="navbar-text">
        <button type="button" className="btn btn-outline-light">{carrito} Total: ${total.toLocaleString('es-ES')}</button>
      </span>
    </div>
  </div>
</nav>
    )
}

export default Navbar
