import React, { useState } from 'react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import './Register.css';

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validación: campos vacíos
    if (!email || !password) {
      setMessage("Todos los campos son obligatorios");
      setIsError(true);
      return;
    }

    // Validación: largo del password
    if (password.length < 6) {
      setMessage("La contraseña debe tener al menos 6 caracteres");
      setIsError(true);
      return;
    }

    // Si pasa todas las validaciones
    setMessage("Inicio de sesión exitoso");
    setIsError(false);

    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <>


      <div className='login-register-page'>
        <div className='login-container'>
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <div className='input-group'>
              <label>Email</label>
              <input
                className='input-box'
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <br />

            <div className='input-group'>
              <label>Contraseña</label>
              <input
                className='input-box'
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <br />

            <button type="submit">Iniciar Sesión</button>
          </form>

          {/* Mensaje */}
          {message && (
            <p className={isError ? "error-message" : "success-message"}>
              {message}
            </p>
          )}

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Login;