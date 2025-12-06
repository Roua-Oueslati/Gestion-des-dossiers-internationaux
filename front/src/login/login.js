import React, { useState } from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import './login.css';

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Données de connexion:', formData);
    alert('Connexion réussie ! Vérifiez la console pour les données.');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="icon-circle">
            <LogIn size={32} />
          </div>
          <h1 className="login-title">Connexion</h1>
          <p className="login-subtitle">Accédez à votre compte</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="votre@email.com"
                required
              />
            </div>
          </div>

          {/* Mot de passe */}
          <div className="form-group">
            <label className="form-label">Mot de passe</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          

          {/* Bouton de connexion */}
          <button type="submit" className="submit-button">
            Se connecter
          </button>
        </form>

        <p className="register-link">
          Vous n'avez pas de compte ?{' '}
          <a href="/register" className="link">S'inscrire</a>
        </p>
      </div>
    </div>
  );
}