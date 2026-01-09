// AccueilClient.jsx modifié
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './accueil.css'; // Assurez-vous que le CSS est à jour

const AccueilClient = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchFilters, setShowSearchFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Chargement des styles externes pour les icônes
  useEffect(() => {
    // Charger Font Awesome pour les icônes
    const linkElement = document.createElement('link');
    linkElement.rel = 'stylesheet';
    linkElement.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
    document.head.appendChild(linkElement);
    
    // Permettre le défilement sur la page entière
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    
    return () => {
      // Nettoyage
      if (document.head.contains(linkElement)) {
        document.head.removeChild(linkElement);
      }
    };
  }, []);

  // Fermer les menus dropdown quand on clique ailleurs sur la page
  useEffect(() => {
    const handleOutsideClick = (e: Event) => {
      if (!(e.target instanceof HTMLElement)) return;
  
      // Si le clic est en dehors du menu profil
      if (!e.target.closest('.profile-icon') && showProfileMenu) {
        setShowProfileMenu(false);
      }
  
      // Si le clic est en dehors des notifications
      if (!e.target.closest('.notification-icon') && showNotifications) {
        setShowNotifications(false);
      }
  
      // Si le clic est en dehors de la barre de recherche
      if (!e.target.closest('.search-container') && showSearchFilters) {
        setShowSearchFilters(false);
      }
    };
  
    document.addEventListener('click', handleOutsideClick);
  
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [showProfileMenu, showNotifications, showSearchFilters]);
  

  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
    setShowNotifications(false);
    setShowSearchFilters(false);
  };

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    setShowProfileMenu(false);
    setShowSearchFilters(false);
  };
  
  const toggleSearchFilters = () => {
    setShowSearchFilters(!showSearchFilters);
    setShowProfileMenu(false);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    
    // Naviguer vers la page de connexion (root path)
    navigate('/');
  };
  
  const handleSearch = (filterType: string) => {
    setShowSearchFilters(false);
    
    // Redirection selon le type de recherche
    switch(filterType) {
      case 'medicaments':
        navigate('/recherche-medicament');
        break;
      case 'garde':
        navigate('/pharmacies-de-garde');
        break;
      case 'ouvertes':
        navigate('/pharmacies-ouvertes');
        break;
      default:
        navigate('/recherche-medicament');
    }
  };
  
  const handleNavigation = (page: string) => {
    // Implémentation de la navigation selon les routes définies dans app.tsx
    switch(page) {
      case 'accueil':
        navigate('/accueil');
        break;
      case 'pharmacies':
      case 'garde':
        navigate('/pharmacies-de-garde');
        break;
      case 'open':
      case 'ouvertes':
        navigate('/pharmacies-ouvertes');
        break;
      case 'medicaments':
      case 'search':
        navigate('/recherche-medicament');
        break;
      case 'pharmacie-medoc':
        navigate('/recherche-pharmacie-medoc');
        break;
      case 'profile':
        // À implémenter : page de profil utilisateur
        navigate('/mon-profil');
        break;
      case 'settings':
        // À implémenter : page de paramètres
        navigate('/parametre');
        break;
      case 'about':
        navigate('/a-propos');
        break;
       case 'contact':
        navigate('/contact');
        break;
      case 'services':
      case 'zones':
      case 'notifications':
        // Pages à implémenter
        break;
      default:
        navigate('/accueil');
    }
  };
  interface UserProfile {
    firstName: string;
    lastName: string;
    profileImage: string | null;
  }
  
  const Accueil: React.FC = () => {
    const [user, setUser] = useState<UserProfile | null>(null);
  
    useEffect(() => {
      const storedProfile = localStorage.getItem('user_profile');
      if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setUser(parsedProfile);
      }
    }, []);
  
    return (
      <div className="accueil">
        <header>
          {user && user.profileImage ? (
            <img 
              src={user.profileImage} 
              alt="Photo de profil" 
              style={{ width: 50, height: 50, borderRadius: '50%' }}
            />
          ) : (
            <i className="fas fa-user-circle" style={{ fontSize: '50px' }}></i>
          )}
          <h2>Bienvenue {user?.firstName} {user?.lastName}</h2>
        </header>
      </div>
    );
  };
  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="logo-container">
              <div className="logo">
                <i className="fas fa-mortar-pestle"></i>
              </div>
              <h1 className="app-title">PharmaSoniAbdou</h1>
            </div>
            
            <div className="header-controls">
              {/* Nouvelle barre de recherche avec filtres */}
              <div className={`search-container ${showSearchFilters ? 'active' : ''}`}>
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Rechercher..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={toggleSearchFilters}
                />
                
                {/* Filtres de recherche */}
                <div className="search-filters">
                  <div className="filter-option" onClick={() => handleSearch('medicaments')}>
                    <i className="fas fa-pills"></i> Rechercher médicament
                  </div>
                  <div className="filter-option" onClick={() => handleSearch('garde')}>
                    <i className="fas fa-clinic-medical"></i> Pharmacies de garde
                  </div>
                  <div className="filter-option" onClick={() => handleSearch('ouvertes')}>
                    <i className="fas fa-hospital"></i> Pharmacies ouvertes
                  </div>
                </div>
              </div>
              
              {/* Notifications */}
              <div className="header-icon notification-icon">
                <div className="icon-wrapper" onClick={toggleNotifications}>
                  <i className="fas fa-bell"></i>
                  <span className="badge">3</span>
                </div>
                
                {showNotifications && (
                  <div className="dropdown-menu notification-menu">
                    <div className="dropdown-header">Notifications</div>
                    <ul className="notification-list">
                      <li className="notification-item">Nouvelle pharmacie de garde à Dakar</li>
                      <li className="notification-item">Médicament recherché disponible</li>
                      <li className="notification-item">Mise à jour des services</li>
                    </ul>
                  </div>
                )}
              </div>
              
              {/* Profil */}
              <div className="header-icon profile-icon">
                <div className="profile-photo" onClick={toggleProfileMenu}>
                  <i className="fas fa-user"></i>
                </div>
                
                {showProfileMenu && (
                  <div className="dropdown-menu profile-menu">
                    <ul className="profile-menu-list">
                      <li className="profile-menu-item" onClick={() => handleNavigation('profile')}>
                        <i className="fas fa-user-circle"></i> Mon profil
                      </li>
                      <li className="profile-menu-item" onClick={() => handleNavigation('settings')}>
                        <i className="fas fa-cog"></i> Paramètres
                      </li>
                      <li className="profile-menu-item logout-option" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i> Déconnexion
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Le reste du composant reste inchangé */}
      <nav className="navbar">
        <div className="container">
          <ul className="navbar-list">
            <li className="navbar-item active" onClick={() => handleNavigation('accueil')}>Accueil</li>
            <li className="navbar-item" onClick={() => handleNavigation('ouvertes')}>Pharmacies Ouvertes</li>
            <li className="navbar-item" onClick={() => handleNavigation('medicaments')}>Médicaments</li>
            <li className="navbar-item" onClick={() => handleNavigation('about')}>À propos</li>
            <li className="navbar-item" onClick={() => handleNavigation('contact')}>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Contenu principal avec défilement */}
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <h2>Votre santé, notre priorité</h2>
              <p className="tagline">Trouvez facilement vos pharmacies et médicaments partout au Sénégal</p>
              <div className="hero-buttons">
                <button className="btn btn-white" onClick={() => handleNavigation('garde')}>Pharmacies de garde</button>
                <button className="btn btn-outline" onClick={() => handleNavigation('medicaments')}>Rechercher un médicament</button>
              </div>
            </div>
          </div>
        </section>

      {/* Services Section */}
<section className="services-section">
  <div className="container">
    <h2 className="section-title">Nos services</h2>
    
    <div className="services-grid">
      <div className="service-card" onClick={() => handleNavigation('ouvertes')}>
        <div className="service-icon">
          <i className="fas fa-hospital"></i>
        </div>
        <h3>Pharmacies ouvertes</h3>
        <p>Trouvez les pharmacies ouvertes près de chez vous</p>
      </div>
      
      <div className="service-card" onClick={() => handleNavigation('medicaments')}>
        <div className="service-icon">
          <i className="fas fa-pills"></i>
        </div>
        <h3>Recherche de médicaments</h3>
        <p>Trouvez rapidement les médicaments dont vous avez besoin</p>
      </div>
      
      <div className="service-card" onClick={() => handleNavigation('pharmacie-medoc')}>
        <div className="service-icon">
          <i className="fas fa-map-marker-alt"></i>
        </div>
        <h3>Pharmacies par médicament</h3>
        <p>Trouvez les pharmacies qui ont le médicament que vous cherchez</p>
      </div>
    </div>
  </div>
</section>


        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="features-content">
              <div className="features-image">
                <div className="image-container">
                  <i className="fas fa-mobile-alt"></i>
                </div>
              </div>
              
              <div className="features-text">
                <h2>Notifications en temps réel</h2>
                <p>
                  Recevez des alertes pour les pharmacies de garde et la disponibilité des médicaments que vous recherchez. 
                  Notre système vous notifie dès qu'un médicament est disponible.
                </p>
                <button className="btn btn-primary" onClick={() => handleNavigation('notifications')}>Activer les notifications</button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials-section">
          <div className="container">
            <h2 className="section-title">Ce que disent nos utilisateurs</h2>
            
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="testimonial-info">
                    <h4>Awa Diop</h4>
                    <p>Dakar</p>
                  </div>
                </div>
                <p className="testimonial-text">
                  "Cette application m'a sauvé tant de fois ! J'ai pu trouver une pharmacie de garde à 2h du matin quand mon enfant était malade."
                </p>
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="testimonial-info">
                    <h4>Moussa Ndao</h4>
                    <p>Saint-Louis</p>
                  </div>
                </div>
                <p className="testimonial-text">
                  "La recherche de médicaments est très pratique. J'économise beaucoup de temps en sachant exactement où trouver ce dont j'ai besoin."
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Amélioré */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-col">
              <div className="footer-logo">
                <i className="fas fa-mortar-pestle"></i>
                <h3>PharmaSoniAbdou</h3>
              </div>
              <p>
                Votre solution pour trouver facilement des pharmacies et des médicaments partout au Sénégal.
              </p>
            </div>
            
            <div className="footer-col">
              <h4>Liens rapides</h4>
              <ul className="footer-links">
                <li onClick={() => handleNavigation('accueil')}>Accueil</li>
                <li onClick={() => handleNavigation('about')}>À propos</li>
                <li onClick={() => handleNavigation('services')}>Services</li>
                <li onClick={() => handleNavigation('contact')}>Contact</li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Services</h4>
              <ul className="footer-links">
                <li onClick={() => handleNavigation('garde')}>Pharmacies de garde</li>
                <li onClick={() => handleNavigation('medicaments')}>Recherche de médicaments</li>
                <li onClick={() => handleNavigation('ouvertes')}>Pharmacies ouvertes</li>
                <li onClick={() => handleNavigation('pharmacie-medoc')}>Pharmacies par médicament</li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="contact-info">
                <li>
                  <i className="fas fa-envelope"></i>
                  sonab@pharmaciesenegal.com
                </li>
                <li>
                  <i className="fas fa-phone"></i>
                  +221 33 123 45 67
                </li>
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  Dakar, Sénégal
                </li>
              </ul>
              <div className="social-icons">
                <i className="fab fa-facebook-f" onClick={() => window.open('https://facebook.com', '_blank')}></i>
                <i className="fab fa-twitter" onClick={() => window.open('https://twitter.com', '_blank')}></i>
                <i className="fab fa-instagram" onClick={() => window.open('https://instagram.com', '_blank')}></i>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 PharmaSoniAbdou. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};


export default AccueilClient;