// src/pages/Login.tsx
import React, { useState } from 'react';
import './login.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !motDePasse) {
      setError('Veuillez remplir tous les champs');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:5001/api/utilisateurs/connexion', {
        email,
        motDePasse,
      });

      const { token, utilisateur } = response.data;

      // Sauvegarde du token et utilisateur dans localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('utilisateur', JSON.stringify(utilisateur));

      console.log('Connexion réussie:', utilisateur);

      // Redirection en fonction du rôle
      if (utilisateur.role === 'CLIENT') {
        navigate('/accueil');
      } else if (utilisateur.role === 'PHARMACIEN' || utilisateur.role === 'ADMIN') {
        navigate('/dashboard');
      }
    } catch (error: any) {
      setError(error.response?.data?.message || 'Erreur lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Entrez votre email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
          />
        </div>
        <div className="form-group">
          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="Entrez votre mot de passe"
            value={motDePasse}
            onChange={(e) => {
              setMotDePasse(e.target.value);
              setError('');
            }}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? 'Connexion en cours...' : 'Se connecter'}
        </button>

        <div className="register-link">
          <Link to="/inscription">Créer un compte</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
