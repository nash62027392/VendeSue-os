import React, { useState } from 'react';
import { IconArrowLeft, IconLock, IconMail, IconAlertCircle } from './icons';

export const LoginPage = ({ onLoginSuccess, onBackToHome }) => {
  const [email, setEmail] = useState('admin@escuela.edu');
  const [password, setPassword] = useState('admin123');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    // Validación simulada en JS según especificación del diagrama de flujo
    setTimeout(() => {
      const trimmedEmail = email.trim().toLowerCase();
      // Permite admin@escuela.edu con contraseña admin123 o admin
      if (trimmedEmail === 'admin@escuela.edu' && (password === 'admin123' || password === 'admin')) {
        setIsLoading(false);
        onLoginSuccess({
          email: trimmedEmail,
          role: 'admin',
          name: 'Coordinador CMS'
        });
      } else {
        setIsLoading(false);
        setErrorMessage('Correo o contraseña incorrectos (validación simulada en JS)');
      }
    }, 300);
  };

  const handleFillDemo = () => {
    setEmail('admin@escuela.edu');
    setPassword('admin123');
    setErrorMessage('');
  };

  return (
    <div className="login-screen-wrapper">
      <div className="login-top-tag">Acceso administradores</div>

      <div className="login-card-container">
        <div className="login-card">
          <h1 className="login-title">Iniciar sesión</h1>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Correo electrónico
              </label>
              <div className="input-with-icon">
                <input
                  id="login-email"
                  type="email"
                  className="form-control"
                  placeholder="admin@escuela.edu"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Contraseña
              </label>
              <div className="input-with-icon">
                <input
                  id="login-password"
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  required
                />
              </div>
            </div>

            {/* Mensaje de error tal como se muestra en el screenshot 2 */}
            {errorMessage && (
              <div className="login-error-banner" role="alert">
                <IconAlertCircle size={16} className="error-icon" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-block btn-enter"
              disabled={isLoading}
            >
              {isLoading ? 'Comprobando...' : 'Entrar'}
            </button>
          </form>

          <div className="login-footer">
            <button
              type="button"
              className="link-back-home"
              onClick={onBackToHome}
            >
              ← Volver al inicio
            </button>
          </div>

          <div className="demo-credentials-hint">
            <small>
              💡 <strong>Credenciales demo:</strong> <code>admin@escuela.edu</code> / <code>admin123</code>
              {' '}
              <button
                type="button"
                className="btn-link-action"
                onClick={handleFillDemo}
              >
                (Autorrellenar)
              </button>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};
