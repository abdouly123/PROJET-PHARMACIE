import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './apropos.css';

const APropos = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchFilters, setShowSearchFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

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
    alert("Déconnexion en cours...");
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
    // Implémentation de la navigation selon les routes définies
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
        navigate('/mon-profil');
        break;
      case 'settings':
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
        alert(`La page ${page} sera bientôt disponible`);
        break;
      default:
        navigate('/accueil');
    }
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

      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <ul className="navbar-list">
            <li className="navbar-item" onClick={() => handleNavigation('accueil')}>Accueil</li>
            <li className="navbar-item" onClick={() => handleNavigation('ouvertes')}>Pharmacies Ouvertes</li>
            <li className="navbar-item" onClick={() => handleNavigation('medicaments')}>Médicaments</li>
            <li className="navbar-item active" onClick={() => handleNavigation('about')}>À propos</li>
            <li className="navbar-item" onClick={() => handleNavigation('contact')}>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Contenu principal avec défilement */}
      <main className="main-content">
        {/* Section Titre */}
        <section className="about-hero-section">
          <div className="container">
            <h1 className="page-title">À propos de PharmaSoniAbdou</h1>
            <p className="page-subtitle">Découvrez notre mission, notre équipe et notre histoire</p>
          </div>
        </section>

        {/* Section Notre Histoire */}
        <section className="about-section mission-section">
          <div className="container">
            <div className="about-content">
              <div className="about-image">
                <div className="image-placeholder">
                  <i className="fas fa-history"></i>
                </div>
              </div>
              <div className="about-text">
                <h2>Notre histoire</h2>
                <p>PharmaSoniAbdou est né d'une vision simple mais puissante : rendre l'accès aux soins pharmaceutiques plus facile pour tous les Sénégalais.</p>
                <p>Fondée en 2024 par une équipe de professionnels de la santé et d'experts en technologie, notre plateforme répond à un besoin crucial dans un système de santé où trouver rapidement des médicaments et des pharmacies peut s'avérer difficile.</p>
                <p>Notre ambition est de devenir le pont entre les patients et les solutions pharmaceutiques dans tout le Sénégal, 
                    puis en Afrique de l'Ouest.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Notre Mission */}
        <section className="about-section vision-section">
          <div className="container">
            <div className="about-content reverse">
              <div className="about-text">
                <h2>Notre mission</h2>
                <p>Notre mission est de faciliter l'accès aux soins pharmaceutiques pour tous les Sénégalais, peu importe où ils se trouvent.</p>
                <p>Nous nous engageons à :</p>
                <ul>
                  <li>Fournir des informations fiables et actualisées sur la disponibilité des médicaments</li>
                  <li>Connecter les patients aux pharmacies de garde et aux pharmacies ouvertes</li>
                  <li>Réduire le temps de recherche des médicaments essentiels</li>
                  <li>Contribuer à l'amélioration du système de santé au Sénégal</li>
                </ul>
              </div>
              <div className="about-image">
                <div className="image-placeholder">
                  <i className="fas fa-bullseye"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Nos Valeurs */}
        <section className="about-section values-section">
          <div className="container">
            <h2 className="section-title">Nos valeurs</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-hand-holding-heart"></i>
                </div>
                <h3>Accessibilité</h3>
                <p>Nous croyons que l'accès aux soins pharmaceutiques est un droit fondamental pour tous.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3>Fiabilité</h3>
                <p>Nous nous engageons à fournir des informations précises et à jour pour la santé de nos utilisateurs.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Communauté</h3>
                <p>Nous construisons une communauté solidaire entre patients, pharmaciens et professionnels de santé.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">
                  <i className="fas fa-lightbulb"></i>
                </div>
                <h3>Innovation</h3>
                <p>Nous cherchons constamment à améliorer notre service grâce aux technologies adaptées au contexte local.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Notre Équipe */}
        <section className="about-section team-section">
          <div className="container">
            <h2 className="section-title">Notre équipe</h2>
            <p className="team-intro">Derrière PharmaSoniAbdou se trouve une équipe passionnée et dévouée qui travaille sans relâche pour améliorer l'accès aux soins pharmaceutiques au Sénégal.</p>
            
            <div className="team-grid">
              <div className="team-member">
                <div className="member-photo">
                  <i className="fas fa-user"></i>
                </div>
                <h3>Euwin Acouloua</h3>
                <p className="member-role">Co-fondateur & Directeur Général</p>
                <p className="member-bio">Pharmacien de formation avec une expertise en santé publique et gestion des systèmes de santé.</p>
              </div>
              
              <div className="team-member">
                <div className="member-photo">
                  <i className="fas fa-user"></i>
                </div>
                <h3>MAGATH THIAM</h3>
                <p className="member-role">Co-fondateur & Directeur Technique</p>
                <p className="member-bio">Ingénieur en informatique spécialisé dans le développement d'applications mobiles et web pour le secteur de la santé.</p>
              </div>
              
              <div className="team-member">
                <div className="member-photo">
                  <i className="fas fa-user"></i>
                </div>
                <h3>ADJA DIOUF</h3>
                <p className="member-role">Responsable Relations Pharmacies</p>
                <p className="member-bio">Pharmacienne avec plus de 10 ans d'expérience dans le réseau pharmaceutique sénégalais.</p>
              </div>
              
              <div className="team-member">
                <div className="member-photo">
                  <i className="fas fa-user"></i>
                </div>
                <h3>Ousmane Camara</h3>
                <p className="member-role">Développeur Full Stack</p>
                <p className="member-bio">Expert en technologies web et mobiles avec une passion pour les solutions de santé digitale.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Couverture */}
        <section className="about-section coverage-section">
          <div className="container">
            <h2 className="section-title">Notre couverture</h2>
            <div className="coverage-content">
              <div className="coverage-map">
                <div className="map-placeholder">
                  <i className="fas fa-map-marked-alt"></i>
                </div>
              </div>
              <div className="coverage-text">
                <h3>Nous sommes présents dans :</h3>
                <ul className="coverage-list">
                  <li>Dakar et sa banlieue</li>
                  <li>Thiès</li>
                  <li>Saint-Louis</li>
                  <li>Ziguinchor</li>
                  <li>Kaolack</li>
                  <li>Touba</li>
                </ul>
                <p className="expansion-info">Notre réseau s'étend continuellement pour couvrir progressivement l'ensemble du territoire sénégalais.</p>
                <button className="btn btn-primary" onClick={() => handleNavigation('zones')}>Explorer les zones couvertes</button>
              </div>
            </div>
          </div>
        </section>

        {/* Section Partenaires */}
        <section className="about-section partners-section">
          <div className="container">
            <h2 className="section-title">Nos partenaires</h2>
            <p className="partners-intro">Nous travaillons main dans la main avec un réseau de partenaires de confiance pour offrir le meilleur service possible :</p>
            
            <div className="partners-grid">
              <div className="partner-card">
                <div className="partner-logo">
                  <i className="fas fa-clinic-medical"></i>
                </div>
                <h3>Ordre des Pharmaciens du Sénégal</h3>
              </div>
              
              <div className="partner-card">
                <div className="partner-logo">
                  <i className="fas fa-hospital"></i>
                </div>
                <h3>Ministère de la Santé</h3>
              </div>
              
              <div className="partner-card">
                <div className="partner-logo">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <h3>Faculté de Pharmacie de Dakar</h3>
              </div>
              
              <div className="partner-card">
                <div className="partner-logo">
                  <i className="fas fa-building"></i>
                </div>
                <h3>Association des Grossistes Pharmaceutiques</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Rejoignez notre communauté</h2>
              <p>Vous êtes une pharmacie et souhaitez être référencée sur notre plateforme ? Contactez-nous dès maintenant !</p>
              <button className="btn btn-white" onClick={() => handleNavigation('contact')}>Nous contacter</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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

export default APropos;