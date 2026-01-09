import React, { useState, useEffect, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import './medicament.css';

// Définition des interfaces pour le typage
interface Medicament {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  expiryDate: string;
  provider: string;
  status: string;
}

const Medicaments: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('Tous');
  const [sortBy, setSortBy] = useState<string>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [selectedMedicament, setSelectedMedicament] = useState<Medicament | null>(null);
  const [medicaments, setMedicaments] = useState<Medicament[]>([]);
  const [newMedicament, setNewMedicament] = useState<Medicament>({
    id: '',
    name: '',
    category: 'Analgésique',
    price: 0,
    stock: 0,
    expiryDate: '',
    provider: 'Sanofi',
    status: 'Disponible'
  });

  useEffect(() => {
    const fetchMedicamentsData = () => {
      // Essayer de charger les données depuis localStorage
      const savedMedicaments = localStorage.getItem('pharmacyMedicaments');
      
      if (savedMedicaments) {
        // Si on trouve des données sauvegardées, on les utilise
        setMedicaments(JSON.parse(savedMedicaments));
      } else {
      const dummyMedicaments: Medicament[] = [
        { id: 'MED001', name: 'Paracétamol 500mg', category: 'Analgésique', price: 4500, stock: 354, expiryDate: '2026-06-15', provider: 'Sanofi', status: 'Disponible' },
        { id: 'MED002', name: 'Ibuprofène 400mg', category: 'Anti-inflammatoire', price: 5010, stock: 210, expiryDate: '2025-09-22', provider: 'Biogaran', status: 'Disponible' },
        { id: 'MED003', name: 'Amoxicilline 1g', category: 'Antibiotique', price: 2300, stock: 8, expiryDate: '2026-03-11', provider: 'Mylan', status: 'Stock critique' },
        { id: 'MED004', name: 'Doliprane 1000mg', category: 'Analgésique', price: 4000, stock: 147, expiryDate: '2026-11-30', provider: 'Sanofi', status: 'Disponible' },
        { id: 'MED005', name: 'Ventoline 100μg', category: 'Respiratoire', price: 12000, stock: 42, expiryDate: '2025-07-18', provider: 'GlaxoSmithKline', status: 'Disponible' },
        { id: 'MED006', name: 'Loratadine 10mg', category: 'Antihistaminique', price: 4835, stock: 85, expiryDate: '2026-01-25', provider: 'Teva', status: 'Disponible' },
        { id: 'MED007', name: 'Oméprazole 20mg', category: 'Gastro-intestinal', price: 6425, stock: 126, expiryDate: '2025-11-08', provider: 'Sandoz', status: 'Disponible' },
        { id: 'MED008', name: 'Metformine 500mg', category: 'Antidiabétique', price: 7200, stock: 5, expiryDate: '2025-08-14', provider: 'Biogaran', status: 'Stock critique' },
        { id: 'MED009', name: 'Levothyroxine 50μg', category: 'Hormonal', price: 4005, stock: 73, expiryDate: '2026-02-27', provider: 'Merck', status: 'Disponible' },
        { id: 'MED010', name: 'Amlodipine 5mg', category: 'Cardiovasculaire', price: 15000, stock: 92, expiryDate: '2025-12-19', provider: 'Zentiva', status: 'Disponible' },
        { id: 'MED011', name: 'Aspirine 500mg', category: 'Analgésique', price: 2800, stock: 0, expiryDate: '2025-10-05', provider: 'Bayer', status: 'Rupture de stock' },
        { id: 'MED012', name: 'Diazépam 10mg', category: 'Anxiolytique', price: 10000, stock: 28, expiryDate: '2026-05-03', provider: 'Mylan', status: 'Disponible' }
    ];
    setMedicaments(dummyMedicaments);
    localStorage.setItem('pharmacyMedicaments', JSON.stringify(dummyMedicaments));
  }
};

    fetchMedicamentsData();
  }, []);

  const categories: string[] = ['Tous', 'Analgésique', 'Anti-inflammatoire', 'Antibiotique', 'Respiratoire', 'Antihistaminique', 'Gastro-intestinal', 'Antidiabétique', 'Hormonal', 'Cardiovasculaire', 'Anxiolytique'];
  const providers: string[] = ['Sanofi', 'Biogaran', 'Mylan', 'GlaxoSmithKline', 'Teva', 'Sandoz', 'Merck', 'Zentiva', 'Bayer'];

  const toggleSidebar = (): void => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setFilterCategory(e.target.value);
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    setSortBy(e.target.value);
  };

  const handleSortOrderChange = (): void => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const handleAddMedicament = (): void => {
    setShowAddModal(true);
    setSelectedMedicament(null);
    setNewMedicament({
      id: `MED${String(medicaments.length + 1).padStart(3, '0')}`,
      name: '',
      category: 'Analgésique',
      price: 0,
      stock: 0,
      expiryDate: '',
      provider: 'Sanofi',
      status: 'Disponible'
    });
  };

  const handleEditMedicament = (medicament: Medicament): void => {
    setShowAddModal(true);
    setSelectedMedicament(medicament);
    setNewMedicament({ ...medicament });
  };

  const handleCloseModal = (): void => {
    setShowAddModal(false);
    setSelectedMedicament(null);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target;
    const updatedValue = e.target.type === 'number' ? parseFloat(value) : value;
    setNewMedicament({ ...newMedicament, [name]: updatedValue });
  };

  const handleSaveMedicament = (): void => {
    if (selectedMedicament) {
      // Édition d'un médicament existant
      const updatedMedicaments = medicaments.map(med => 
        med.id === selectedMedicament.id ? { ...newMedicament } : med
      );
      setMedicaments(updatedMedicaments);
    } else {
      // Ajout d'un nouveau médicament
      setMedicaments([...medicaments, newMedicament]);
    }
    setShowAddModal(false);
  };

  const handleDeleteMedicament = (id: string): void => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce médicament?')) {
      setMedicaments(medicaments.filter(med => med.id !== id));
    }
  };

  // Filtrage et tri des médicaments
  const filteredMedicaments = medicaments.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'Tous' || med.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedMedicaments = [...filteredMedicaments].sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortBy === 'stock') {
      comparison = a.stock - b.stock;
    } else if (sortBy === 'price') {
      comparison = a.price - b.price;
    } else if (sortBy === 'expiryDate') {
      comparison = new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
    }
    
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Calcul des statistiques
  const totalMedicaments = medicaments.length;
  const totalStock = medicaments.reduce((sum, med) => sum + med.stock, 0);
  const criticalStock = medicaments.filter(med => med.stock <= 10).length;
  const outOfStock = medicaments.filter(med => med.stock === 0).length;

  return (
    <div className="dashboard-container">
      {/* Sidebar / Menu de navigation - Copié de Dashboard.jsx */}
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
            <Link to="/medicaments" className="sidebar-link active">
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
                <input 
                  type="text" 
                  placeholder="Rechercher un médicament..." 
                  className="search-input" 
                  value={searchTerm}
                  onChange={handleSearchChange}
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

        {/* Main Content */}
        <main className="medicaments-main">
          <div className="medicaments-header">
            <h1 className="medicaments-title">Gestion des Médicaments</h1>
            <button className="add-medicament-btn" onClick={handleAddMedicament}>
              <span className="add-icon">+</span>
              Ajouter un médicament
            </button>
          </div>

          {/* Stats Cards */}
          <div className="medicaments-stats">
            <div className="stats-card">
              <div className="stats-icon blue">
                <span>💊</span>
              </div>
              <div className="stats-info">
                <h3>Médicaments</h3>
                <p className="stats-value">{totalMedicaments}</p>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-icon green">
                <span>📦</span>
              </div>
              <div className="stats-info">
                <h3>Stock total</h3>
                <p className="stats-value">{totalStock} unités</p>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-icon amber">
                <span>⚠️</span>
              </div>
              <div className="stats-info">
                <h3>Stock critique</h3>
                <p className="stats-value">{criticalStock} produits</p>
              </div>
            </div>
            <div className="stats-card">
              <div className="stats-icon red">
                <span>❌</span>
              </div>
              <div className="stats-info">
                <h3>Rupture</h3>
                <p className="stats-value">{outOfStock} produits</p>
              </div>
            </div>
          </div>

          {/* Filtres et tri */}
          <div className="medicaments-filters">
            <div className="filter-group">
              <label htmlFor="category-filter">Catégorie:</label>
              <select 
                id="category-filter" 
                className="filter-select"
                value={filterCategory}
                onChange={handleFilterChange}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="sort-group">
              <label htmlFor="sort-by">Trier par:</label>
              <select 
                id="sort-by" 
                className="filter-select"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="name">Nom</option>
                <option value="stock">Stock</option>
                <option value="price">Prix</option>
                <option value="expiryDate">Date d'expiration</option>
              </select>
              <button 
                className="sort-order-btn"
                onClick={handleSortOrderChange}
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>
          </div>

          {/* Table des médicaments */}
          <div className="medicaments-table-container">
            <table className="medicaments-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Catégorie</th>
                  <th>Prix (FCFA)</th>
                  <th>Stock</th>
                  <th>Date d'expiration</th>
                  <th>Fournisseur</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedMedicaments.map(med => (
                  <tr key={med.id} className={med.stock <= 10 ? 'low-stock' : med.stock === 0 ? 'out-of-stock' : ''}>
                    <td>{med.id}</td>
                    <td>{med.name}</td>
                    <td>{med.category}</td>
                    <td>{med.price.toLocaleString()} FCFA</td>
                    <td className="stock-cell">
                      <span className={`stock-value ${med.stock <= 10 ? 'critical' : med.stock === 0 ? 'out' : 'normal'}`}>
                        {med.stock}
                      </span>
                    </td>
                    <td>{new Date(med.expiryDate).toLocaleDateString('fr-FR')}</td>
                    <td>{med.provider}</td>
                    <td>
                      <span className={`status-badge ${med.status === 'Disponible' ? 'available' : med.status === 'Stock critique' ? 'critical' : 'out-of-stock'}`}>
                        {med.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <button className="action-btn edit" onClick={() => handleEditMedicament(med)}>
                        ✏️
                      </button>
                      <button className="action-btn delete" onClick={() => handleDeleteMedicament(med.id)}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
                {sortedMedicaments.length === 0 && (
                  <tr>
                    <td colSpan={9} className="no-results">Aucun médicament trouvé</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* Modal d'ajout/édition de médicament */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="medicament-modal">
            <div className="modal-header">
              <h2>{selectedMedicament ? 'Modifier le médicament' : 'Ajouter un médicament'}</h2>
              <button className="close-modal-btn" onClick={handleCloseModal}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="id">ID</label>
                <input 
                  type="text" 
                  id="id" 
                  name="id" 
                  value={newMedicament.id} 
                  onChange={handleInputChange}
                  disabled={!!selectedMedicament}
                />
              </div>
              <div className="form-group">
                <label htmlFor="name">Nom du médicament</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={newMedicament.name} 
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="category">Catégorie</label>
                  <select 
                    id="category" 
                    name="category" 
                    value={newMedicament.category} 
                    onChange={handleInputChange}
                  >
                    {categories.filter(cat => cat !== 'Tous').map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="provider">Fournisseur</label>
                  <select 
                    id="provider" 
                    name="provider" 
                    value={newMedicament.provider} 
                    onChange={handleInputChange}
                  >
                    {providers.map(provider => (
                      <option key={provider} value={provider}>{provider}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="price">Prix (fcfa)</label>
                  <input 
                    type="number" 
                    id="price" 
                    name="price" 
                    value={newMedicament.price} 
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="stock">Stock</label>
                  <input 
                    type="number" 
                    id="stock" 
                    name="stock" 
                    value={newMedicament.stock} 
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">Date d'expiration</label>
                  <input 
                    type="date" 
                    id="expiryDate" 
                    name="expiryDate" 
                    value={newMedicament.expiryDate} 
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="status">Statut</label>
                  <select 
                    id="status" 
                    name="status" 
                    value={newMedicament.status} 
                    onChange={handleInputChange}
                  >
                    <option value="Disponible">Disponible</option>
                    <option value="Stock critique">Stock critique</option>
                    <option value="Rupture de stock">Rupture de stock</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={handleCloseModal}>Annuler</button>
              <button className="save-btn" onClick={handleSaveMedicament}>
                {selectedMedicament ? 'Mettre à jour' : 'Ajouter'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Medicaments;