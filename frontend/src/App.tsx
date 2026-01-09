import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './login'; // Page de connexion
import Dashboard from './Pages/Dashboard'; // Page du tableau de bord
import MotDePasseOublie from './MotDePasseOublie'; // Page Mot de passe oublié
import ReinitialisationMotDePasse from './ReinitialisationMotDePasse'; // Page de réinitialisation du mot de passe
import Inscription from './Inscription'; // Page d'inscription
import RecherchePharmaciemedoc from './RecherchePharmaciemedoc'; // Page de recherche de pharmacie par médicament
import RechercheMedicament from './RechercheMedicament'; // Page de recherche de médicament
import AccueilClient from './accueilClient'; // Page d'accueil client
import PharmacieOuverte from './PharmacieOuverte'; // Page des pharmacies ouvertes
import PharmacieDeGarde from './pharmacieGarde'; // Page des pharmacies de garde
import Parametres from './parametre'; // Page des paramètres
import MonProfil from './MonProfil'; // Page de profil utilisateur
import APropos from './apropos'; // Page À propos
import Contact from './contact'; // Page contact
import Medicaments from './Pages/medicament'; // Page de gestion des médicaments
import Commandes from './Pages/Commandes';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} /> {/* Page de connexion */}
        <Route path="/dashboard" element={<Dashboard />} /> {/* Tableau de bord */}
        <Route path="/mot-de-passe-oublie" element={<MotDePasseOublie />} /> {/* Mot de passe oublié */}
        <Route path="/reinitialiser-mot-de-passe/:token" element={<ReinitialisationMotDePasse />} /> {/* Réinitialiser mot de passe */}
        <Route path="/inscription" element={<Inscription />} /> {/* Page inscription */}

        <Route path="/recherche-pharmacie-medoc" element={<RecherchePharmaciemedoc />} /> {/* Recherche pharmacie par médicament */}
        <Route path="/recherche-medicament" element={<RechercheMedicament />} /> {/* Recherche médicament */}
        
        {/* 👉 Nouvelle Route pour la page Accueil Client */}
        <Route path="/accueil" element={<AccueilClient />} />

        {/* Route pour afficher les pharmacies ouvertes */}
        <Route path="/pharmacies-ouvertes" element={<PharmacieOuverte />} /> {/* Pharmacies ouvertes */}

        {/* Route pour afficher les pharmacies de garde */}
        <Route path="/pharmacies-de-garde" element={<PharmacieDeGarde />} /> {/* Pharmacies de garde */}
        
        {/* Route pour la page des paramètres */}
        <Route path="/parametre" element={<Parametres />} /> {/* Paramètres */}
        
        {/* Route pour la page de profil utilisateur */}
        <Route path="/mon-profil" element={<MonProfil />} /> {/* Mon Profil */}
        
        {/* Route pour la page À propos */}
        <Route path="/a-propos" element={<APropos />} /> {/* À Propos */}
        
        {/* Route pour la page Contact */}
        <Route path="/contact" element={<Contact />} /> {/* Contact */}
        
        {/* Route pour la page de gestion des médicaments */}
        <Route path="/medicaments" element={<Medicaments />} /> {/* Gestion des médicaments */}
        
        {/* Route pour la page de gestion des commandes */}
        <Route path="/Commandes" element={<Commandes />} /> {/* Gestion des médicaments */}
      </Routes>
    </Router>
  );
};

export default App;