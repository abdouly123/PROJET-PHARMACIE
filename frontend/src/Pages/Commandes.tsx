import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Commandes.css';
import { Link } from 'react-router-dom';

const Commandes = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('toutes');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSettings = () => {
    console.log("Paramètres cliqués");
    navigate('/Parametres');
  };

  const handleLogout = () => {
    console.log("Déconnexion cliquée");
    localStorage.removeItem('token');
    navigate('/');
  };

  // Actions pour les commandes
  const handleViewCommande = (id: string) => {
    console.log(`Voir la commande ${id}`);
    // Naviguer vers la page de détails de la commande
    navigate(`/commandes/${id}`);
  };

  const handleEditCommande = (id: string) => {
    console.log(`Modifier la commande ${id}`);
    // Naviguer vers la page d'édition de la commande
    navigate(`/commandes/edit/${id}`);
  };

  const handleDeleteCommande = (id: string ) => {
    console.log(`Supprimer la commande ${id}`);
    // Afficher une confirmation avant suppression
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la commande ${id} ?`)) {
      // Code pour supprimer la commande
      console.log(`Commande ${id} supprimée`);
      // On pourrait ensuite actualiser la liste des commandes
    }
  };

  // Données fictives pour les commandes
  const commandes = [
    {
      id: 'CMD-2023-001',
      client: 'Dr.HISSAGA',
      date: '05/05/2025',
      montant: '125075',
      status: 'en-attente',
      produits: '8 médicaments',
      priorite: 'haute'
    },
    {
      id: 'CMD-2023-002',
      client: 'Dr MAGATH',
      date: '04/05/2025',
      montant: '87650',
      status: 'validee',
      produits: '12 médicaments',
      priorite: 'normale'
    },
    {
      id: 'CMD-2023-003',
      client: 'Dr. Martin',
      date: '03/05/2025',
      montant: '32025',
      status: 'livree',
      produits: '3 médicaments',
      priorite: 'normale'
    },
    {
      id: 'CMD-2023-004',
      client: 'Hôpital Régional',
      date: '02/05/2025',
      montant: '215000',
      status: 'en-attente',
      produits: '15 médicaments',
      priorite: 'haute'
    },
    {
      id: 'CMD-2023-005',
      client: 'Cabinet Dr. Dupont',
      date: '01/05/2025',
      montant: '54030',
      status: 'validee',
      produits: '5 médicaments',
      priorite: 'basse'
    },
    {
      id: 'CMD-2023-006',
      client: 'Pharmacie du Parc',
      date: '30/04/2025',
      montant: '98045',
      status: 'livree',
      produits: '9 médicaments',
      priorite: 'normale'
    },
    {
      id: 'CMD-2023-007',
      client: 'Centre de Soins',
      date: '29/04/2025',
      montant: '145060',
      status: 'annulee',
      produits: '11 médicaments',
      priorite: 'haute'
    }
  ];

  // Filtrer les commandes en fonction de l'onglet actif et de la recherche
  const filteredCommandes = commandes.filter(commande => {
    // Filtrer selon l'onglet actif
    if (activeTab !== 'toutes' && commande.status !== activeTab) return false;
    
    // Filtrer selon la recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return commande.id.toLowerCase().includes(query) ||
             commande.client.toLowerCase().includes(query);
    }
    
    return true;
  });

  const getStatusClass = (status:string) => {
    switch(status) {
      case 'en-attente': return 'status-waiting';
      case 'validee': return 'status-validated';
      case 'livree': return 'status-delivered';
      case 'annulee': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'en-attente': return 'En attente';
      case 'validee': return 'Validée';
      case 'livree': return 'Livrée';
      case 'annulee': return 'Annulée';
      default: return status;
    }
  };

  const getPriorityClass = (priorite:string) => {
    switch(priorite) {
      case 'haute': return 'priority-high';
      case 'normale': return 'priority-normal';
      case 'basse': return 'priority-low';
      default: return '';
    }
  };

  const getPriorityLabel = (priorite: string) => {
    switch(priorite) {
      case 'haute': return 'Haute';
      case 'normale': return 'Normale';
      case 'basse': return 'Basse';
      default: return priorite;
    }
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
            <Link to="/dashboard" className="sidebar-link">
              <span className="sidebar-icon">🏠</span>
              <span className="sidebar-text">Tableau de bord</span>
            </Link>
            <Link to="/medicaments" className="sidebar-link">
              <span className="sidebar-icon">💊</span>
              <span className="sidebar-text">Médicaments</span>
            </Link>
            <Link to="/commandes" className="sidebar-link active">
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
                <input 
                  type="text" 
                  placeholder="Rechercher une commande..." 
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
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

        {/* Contenu principal de la page Commandes */}
        <main className="commandes-main">
          <div className="commandes-header">
            <h1 className="commandes-title">Gestion des Commandes</h1>
            <div className="commandes-actions">
              <button className="action-btn primary-btn">
                <span className="action-icon">➕</span>
                <span className="action-text">Nouvelle commande</span>
              </button>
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

          <div className="commandes-tabs">
            <button 
              className={`tab-btn ${activeTab === 'toutes' ? 'active' : ''}`}
              onClick={() => setActiveTab('toutes')}
            >
              Toutes les commandes
            </button>
            <button 
              className={`tab-btn ${activeTab === 'en-attente' ? 'active' : ''}`}
              onClick={() => setActiveTab('en-attente')}
            >
              En attente
            </button>
            <button 
              className={`tab-btn ${activeTab === 'validee' ? 'active' : ''}`}
              onClick={() => setActiveTab('validee')}
            >
              Validées
            </button>
            <button 
              className={`tab-btn ${activeTab === 'livree' ? 'active' : ''}`}
              onClick={() => setActiveTab('livree')}
            >
              Livrées
            </button>
            <button 
              className={`tab-btn ${activeTab === 'annulee' ? 'active' : ''}`}
              onClick={() => setActiveTab('annulee')}
            >
              Annulées
            </button>
          </div>

          <div className="commandes-stats">
            <div className="stat-card">
              <div className="stat-value">24</div>
              <div className="stat-label">Total commandes</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">8</div>
              <div className="stat-label">En attente</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">12</div>
              <div className="stat-label">Validées</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">4</div>
              <div className="stat-label">À traiter aujourd'hui</div>
            </div>
          </div>

          <div className="commandes-table-container">
            <table className="commandes-table">
              <thead>
                <tr>
                  <th>ID Commande</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Montant</th>
                  <th>Produits</th>
                  <th>Priorité</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCommandes.map((commande) => (
                  <tr key={commande.id}>
                    <td>{commande.id}</td>
                    <td>{commande.client}</td>
                    <td>{commande.date}</td>
                    <td>{commande.montant} fcfa</td>
                    <td>{commande.produits}</td>
                    <td>
                      <span className={`priority-badge ${getPriorityClass(commande.priorite)}`}>
                        {getPriorityLabel(commande.priorite)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(commande.status)}`}>
                        {getStatusLabel(commande.status)}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button 
                        className="table-action-btn"
                        onClick={() => handleViewCommande(commande.id)}
                        title="Voir les détails"
                      >
                        <span className="action-icon">👁️</span>
                      </button>
                      <button 
                        className="table-action-btn"
                        onClick={() => handleEditCommande(commande.id)}
                        title="Modifier la commande"
                      >
                        <span className="action-icon">✏️</span>
                      </button>
                      <button 
                        className="table-action-btn"
                        onClick={() => handleDeleteCommande(commande.id)}
                        title="Supprimer la commande"
                      >
                        <span className="action-icon">🗑️</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Commandes;