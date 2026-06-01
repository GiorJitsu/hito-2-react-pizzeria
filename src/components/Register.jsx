import { useState } from 'react';
import './Register.css';
import Footer from './Footer.jsx'

const Register = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
    
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validación: campos vacíos
    if (!email || !password || !confirmPassword) {
      alert("Todos los campos son obligatorios");
      setIsError(true);
      return;
    }

    // Validación: largo del password
    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      setIsError(true);
      return;
    }

    // Validación: passwords iguales
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      setIsError(true);
      return;
    }

    // Si todo está correcto
    setMessage("Usuario registrado correctamente ✅");
    setIsError(false);

    console.log("Email:", email);
    console.log("Password:", password);
  };

    return (
    <>
      <div className='login-register-page'>
        <div className='login-container'>
          <h2>Registro</h2>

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

            <div className='input-group'>
              <label>Confirmar Contraseña</label>
              <input
                className='input-box'
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <br />

            <button type="submit">Registrarse</button>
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

export default Register;
