import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import { Link } from 'react-router-dom';


const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate(); // 👈 Importation du hook

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSettings = () => {
    console.log("Paramètres cliqués");
    // Ajouter votre logique pour les paramètres ici
    navigate('/Parametres');
  };

  const handleLogout = () => {
    console.log("Déconnexion cliquée");

    // Exemple : suppression du token (si stocké dans le localStorage)
    localStorage.removeItem('token');

    // Redirection vers la page d'accueil
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar / Menu de navigation */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo-circle">
            <span>P</span>
          </div>
          <h1 className="app-title">PharmaSoniAbdou</h1>
        </div>
        
        <div className="sidebar-section">
          <h2 className="sidebar-section-title">MENU PRINCIPAL</h2>
          <nav className="sidebar-nav">
  <Link to="/dashboard" className="sidebar-link active">
    <span className="sidebar-icon">🏠</span>
    <span className="sidebar-text">Tableau de bord</span>
  </Link>
  <Link to="/medicaments" className="sidebar-link">
    <span className="sidebar-icon">💊</span>
    <span className="sidebar-text">Médicaments</span>
  </Link>
  <Link to="/commandes" className="sidebar-link">
    <span className="sidebar-icon">🛒</span>
    <span className="sidebar-text">Commandes</span>
  </Link>
  <Link to="/clients" className="sidebar-link">
    <span className="sidebar-icon">👥</span>
    <span className="sidebar-text">Clients</span>
  </Link>
  <Link to="/stock" className="sidebar-link">
    <span className="sidebar-icon">📦</span>
    <span className="sidebar-text">Gestion du stock</span>
  </Link>
  <Link to="/fournisseurs" className="sidebar-link">
    <span className="sidebar-icon">🚚</span>
    <span className="sidebar-text">Fournisseurs</span>
  </Link>
</nav>
</div>

        <div className="sidebar-section">
          <h2 className="sidebar-section-title">MODULES</h2>
          <nav className="sidebar-nav">
            <a href="#" className="sidebar-link">
              <span className="sidebar-icon">📋</span>
              <span className="sidebar-text">Rapports</span>
            </a>
            <a href="#" className="sidebar-link">
              <span className="sidebar-icon">📅</span>
              <span className="sidebar-text">Agenda</span>
            </a>
            <a href="#" className="sidebar-link">
              <span className="sidebar-icon">📈</span>
              <span className="sidebar-text">Activités</span>
            </a>
          </nav>
        </div>
      </aside>

      {/* Contenu principal */}
      <div className="main-content">
        {/* Header */}
        <header className="main-header">
          <div className="header-container">
            <div className="header-left">
              <button onClick={toggleSidebar} className="toggle-sidebar-btn">
                <span>☰</span>
              </button>
              <div className="search-container">
                <input type="text" placeholder="Rechercher..." className="search-input" />
                <button className="search-icon-btn">
                  <span className="search-icon">🔍</span>
                </button>
              </div>
            </div>
            <div className="header-right">
              <button className="notification-btn">
                <span className="notification-icon">🔔</span>
                <span className="notification-badge"></span>
              </button>
              <div className="user-profile">
                <div className="user-avatar">
                  <span>SA</span>
                </div>
                <div className="user-info">
                  <p className="user-name">Dr.Abdou</p>
                  <p className="user-role">Administrateur</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="dashboard-main">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Tableau de bord</h1>
            <div className="dashboard-actions">
              <button className="action-btn" onClick={handleSettings}>
                <span className="action-icon">⚙️</span>
                <span className="action-text">Paramètres</span>
              </button>
              <button className="action-btn" onClick={handleLogout}>
                <span className="action-icon">🚪</span>
                <span className="action-text">Déconnexion</span>
              </button>
            </div>
          </div>
          
          <div className="welcome-message">
            <h2>Bienvenue Dr. ABDOU, voici un aperçu de votre pharmacie</h2>
          </div>

          {/* Dashboard cards */}
          <div className="dashboard-cards">
            {/* Card 1: Stock médicaments */}
            <div className="dashboard-card">
              <div className="card-header">
                <div className="card-icon blue">
                  <span>💊</span>
                </div>
                <h3 className="card-title">Stock médicaments</h3>
              </div>
              <div className="card-content">
                <p className="card-value">483</p>
                <p className="card-trend positive">
                  <span className="trend-icon">↗</span> +12% depuis le mois dernier
                </p>
              </div>
            </div>

            {/* Card 2: Commandes */}
            <div className="dashboard-card">
              <div className="card-header">
                <div className="card-icon purple">
                  <span>🛒</span>
                </div>
                <h3 className="card-title">Commandes</h3>
              </div>
              <div className="card-content">
                <p className="card-value">24</p>
                <p className="card-status">
                  8 en attente de validation
                </p>
              </div>
            </div>

            {/* Card 3: Clients actifs */}
            <div className="dashboard-card">
              <div className="card-header">
                <div className="card-icon green">
                  <span>👥</span>
                </div>
                <h3 className="card-title">Clients actifs</h3>
              </div>
              <div className="card-content">
                <p className="card-value">57</p>
                <p className="card-trend positive">
                  <span className="trend-icon">↗</span> +3 nouveaux cette semaine
                </p>
              </div>
            </div>

            {/* Card 4: Stock critique */}
            <div className="dashboard-card">
              <div className="card-header">
                <div className="card-icon amber">
                  <span>⚠️</span>
                </div>
                <h3 className="card-title">Stock critique</h3>
              </div>
              <div className="card-content">
                <p className="card-value">14</p>
                <p className="card-status">
                  Médicaments sous paramètres configurés
                </p>
              </div>
            </div>
          </div>
          
          {/* Récentes activités */}
          <div className="recent-activities">
            <div className="section-header">
              <h2 className="section-title">Activités récentes</h2>
              <a href="#" className="section-link">Voir tout</a>
            </div>
            <div className="activities-container">
              <div className="activity-item">
                <div className="activity-icon blue">📋</div>
                <div className="activity-content">
                  <p className="activity-text">Nouvelle livraison reçue - Paracétamol (200 unités)</p>
                  <p className="activity-time">Il y a 2 heures</p>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon green">💰</div>
                <div className="activity-content">
                  <p className="activity-text">Paiement reçu - Facture #42389</p>
                  <p className="activity-time">Il y a 3 heures</p>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon amber">⚠️</div>
                <div className="activity-content">
                  <p className="activity-text">Alerte stock bas - Amoxicilline (8 unités restantes)</p>
                  <p className="activity-time">Il y a 5 heures</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;