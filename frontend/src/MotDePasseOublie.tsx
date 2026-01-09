// src/MotDePasseOublie.tsx
import React, { useState } from 'react';
import axios from 'axios';
import './login.css'; // On réutilise ton CSS login

const MotDePasseOublie = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError('Veuillez entrer votre email.');
      return;
    }

    try {
      await axios.post('http://localhost:5001/api/utilisateurs/mot-de-passe-oublie', { email });
      setMessage('Email envoyé ! Vérifiez votre boîte de réception.');
      setError('');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Erreur, veuillez réessayer.');
      setMessage('');
    }
  };

  return (
    <div className="login-container">
      <h2>Mot de passe oublié</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Adresse email</label>
          <input
            type="email"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        {message && <div style={{ color: '#0f0', textAlign: 'center', marginTop: '10px' }}>{message}</div>}
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
};

export default MotDePasseOublie;
