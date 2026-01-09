// src/ReinitialisationMotDePasse.tsx
import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './login.css'; // Même CSS

const ReinitialisationMotDePasse = () => {
  const { token } = useParams<{ token: string }>();
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword) {
      setError('Veuillez entrer un nouveau mot de passe.');
      return;
    }

    try {
      await axios.post('http://localhost:5001/api/utilisateurs/reinitialiser-mot-de-passe', {
        token,
        newPassword,
      });
      setMessage('Mot de passe réinitialisé avec succès ! Vous pouvez vous reconnecter.');
      setError('');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Erreur lors de la réinitialisation.');
      setMessage('');
    }
  };

  return (
    <div className="login-container">
      <h2>Réinitialiser le mot de passe</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nouveau mot de passe</label>
          <input
            type="password"
            placeholder="Entrez votre nouveau mot de passe"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        {message && <div style={{ color: '#0f0', textAlign: 'center', marginTop: '10px' }}>{message}</div>}
        <button type="submit">Réinitialiser</button>
      </form>
    </div>
  );
};

export default ReinitialisationMotDePasse;
