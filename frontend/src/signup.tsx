import React, { useState } from 'react';
import './signup.css'; // Style spécifique pour la page d'inscription

const SignUp = () => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [telephone, setTelephone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Logique d'inscription ici
    console.log('Nom:', nom);
    console.log('Prénom:', prenom);
    console.log('Email:', email);
    console.log('Mot de passe:', motDePasse);
    console.log('Téléphone:', telephone);
    // Envoie une requête POST à ton backend pour l'inscription
  };

  return (
    <div className="signup-container">
      <h2>S'inscrire</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nom">Nom</label>
          <input 
            type="text" 
            id="nom" 
            value={nom} 
            onChange={(e) => setNom(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="prenom">Prénom</label>
          <input 
            type="text" 
            id="prenom" 
            value={prenom} 
            onChange={(e) => setPrenom(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="telephone">Numéro de téléphone</label>
          <input 
            type="text" 
            id="telephone" 
            value={telephone} 
            onChange={(e) => setTelephone(e.target.value)} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="motDePasse">Mot de passe</label>
          <input 
            type="password" 
            id="motDePasse" 
            value={motDePasse} 
            onChange={(e) => setMotDePasse(e.target.value)} 
            required 
          />
        </div>
        <button type="submit">S'inscrire</button>
      </form>
      <p>
        Déjà un compte ? <a href="/login">Se connecter ici</a>
      </p>
    </div>
  );
};

export default SignUp;
