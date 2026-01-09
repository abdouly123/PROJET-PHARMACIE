import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './contact.css';

const Contact = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchFilters, setShowSearchFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // États du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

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

  // Gestion des changements dans le formulaire
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Réinitialiser l'erreur pour ce champ
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  // Validation du formulaire
  const validateForm = () => {
    let isValid = true;
    const errors = {
      nom: '',
      email: '',
      telephone: '',
      sujet: '',
      message: ''
    };
    
    // Validation du nom
    if (!formData.nom.trim()) {
      errors.nom = 'Le nom est requis';
      isValid = false;
    }
    
    // Validation de l'email
    if (!formData.email.trim()) {
      errors.email = 'L\'email est requis';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'L\'email n\'est pas valide';
      isValid = false;
    }
    
    // Validation du téléphone (optionnel mais doit être valide si fourni)
    if (formData.telephone && !/^[0-9+\s()-]{8,15}$/.test(formData.telephone)) {
      errors.telephone = 'Le numéro de téléphone n\'est pas valide';
      isValid = false;
    }
    
    // Validation du sujet
    if (!formData.sujet.trim()) {
      errors.sujet = 'Le sujet est requis';
      isValid = false;
    }
    
    // Validation du message
    if (!formData.message.trim()) {
      errors.message = 'Le message est requis';
      isValid = false;
    } else if (formData.message.length < 10) {
      errors.message = 'Le message doit contenir au moins 10 caractères';
      isValid = false;
    }
    
    setFormErrors(errors);
    return isValid;
  };

  // Soumission du formulaire
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Ici on simule l'envoi du formulaire
      console.log('Formulaire soumis:', formData);
      
      // Réinitialiser le formulaire et afficher un message de confirmation
      setFormData({
        nom: '',
        email: '',
        telephone: '',
        sujet: '',
        message: ''
      });
      
      setFormSubmitted(true);
      
      // Cacher le message après 5 secondes
      setTimeout(() => {
        setFormSubmitted(false);
      }, 5000);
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
            <li className="navbar-item" onClick={() => handleNavigation('about')}>À propos</li>
            <li className="navbar-item active" onClick={() => handleNavigation('contact')}>Contact</li>
          </ul>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="main-content">
        {/* Section Titre */}
        <section className="contact-hero-section">
          <div className="container">
            <h1 className="page-title">Contactez-nous</h1>
            <p className="page-subtitle">Nous sommes là pour répondre à vos questions et vous accompagner</p>
          </div>
        </section>

        {/* Section Formulaire et Informations */}
        <section className="contact-section">
          <div className="container">
            <div className="contact-container">
              {/* Formulaire de contact */}
              <div className="contact-form-container">
                <h2 className="section-title">Envoyez-nous un message</h2>
                
                {formSubmitted && (
                  <div className="success-message">
                    <i className="fas fa-check-circle"></i>
                    Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.
                  </div>
                )}
                
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="nom">Nom complet <span className="required">*</span></label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        value={formData.nom}
                        onChange={handleInputChange}
                        className={formErrors.nom ? 'error' : ''}
                      />
                      {formErrors.nom && <span className="error-message">{formErrors.nom}</span>}
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="email">Email <span className="required">*</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={formErrors.email ? 'error' : ''}
                      />
                      {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="telephone">Téléphone</label>
                      <input
                        type="tel"
                        id="telephone"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleInputChange}
                        className={formErrors.telephone ? 'error' : ''}
                        placeholder="Ex: +221 77 123 45 67"
                      />
                      {formErrors.telephone && <span className="error-message">{formErrors.telephone}</span>}
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="sujet">Sujet <span className="required">*</span></label>
                      <select
                        id="sujet"
                        name="sujet"
                        value={formData.sujet}
                        onChange={handleInputChange}
                        className={formErrors.sujet ? 'error' : ''}
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="demande">Demande d'information</option>
                        <option value="partenariat">Partenariat</option>
                        <option value="suggestion">Suggestion</option>
                        <option value="probleme">Signaler un problème</option>
                        <option value="autre">Autre</option>
                      </select>
                      {formErrors.sujet && <span className="error-message">{formErrors.sujet}</span>}
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message">Message <span className="required">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={formErrors.message ? 'error' : ''}
                      rows={6}
                    ></textarea>
                    {formErrors.message && <span className="error-message">{formErrors.message}</span>}
                  </div>
                  
                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      <i className="fas fa-paper-plane"></i> Envoyer le message
                    </button>
                  </div>
                </form>
              </div>
              
              {/* Informations de contact */}
              <div className="contact-info-container">
                <h2 className="section-title">Nos coordonnées</h2>
                
                <div className="contact-info-box">
                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Adresse</h3>
                      <p>123 Avenue Cheikh Anta Diop<br />Dakar, Sénégal</p>
                    </div>
                  </div>
                  
                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Téléphone</h3>
                      <p>+221 33 123 45 67</p>
                      <p>+221 77 123 45 67</p>
                    </div>
                  </div>
                  
                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Email</h3>
                      <p>contact@pharmasoniabdou.com</p>
                      <p>support@pharmasoniabdou.com</p>
                    </div>
                  </div>
                  
                  <div className="contact-info-item">
                    <div className="contact-icon">
                      <i className="fas fa-clock"></i>
                    </div>
                    <div className="contact-details">
                      <h3>Heures d'ouverture</h3>
                      <p>Lundi - Vendredi: 8h00 - 18h00</p>
                      <p>Samedi: 9h00 - 13h00</p>
                    </div>
                  </div>
                </div>
                
                <div className="social-media-section">
                  <h3>Suivez-nous</h3>
                  <div className="social-icons">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Carte */}
        <section className="map-section">
          <div className="container">
            <h2 className="section-title">Nous localiser</h2>
            <div className="map-container">
              {/* Ici, vous pourriez intégrer une carte réelle avec Google Maps ou OpenStreetMap */}
              <div className="map-placeholder">
                <i className="fas fa-map-marked-alt"></i>
                <p>Carte interactive à intégrer ici</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section FAQ */}
        <section className="faq-section">
          <div className="container">
            <h2 className="section-title">Questions fréquentes</h2>
            
            <div className="faq-container">
              <div className="faq-item">
                <div className="faq-question">
                  <h3>Comment puis-je savoir si un médicament est disponible ?</h3>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <p>Vous pouvez utiliser notre fonction de recherche de médicaments pour vérifier sa disponibilité dans les pharmacies près de chez vous. Il vous suffit d'entrer le nom du médicament dans la barre de recherche et notre système vous indiquera les pharmacies qui le proposent.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  <h3>Comment trouver une pharmacie de garde ?</h3>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <p>Notre application affiche automatiquement les pharmacies de garde du jour sur la page d'accueil. Vous pouvez également accéder à la section "Pharmacies de garde" depuis le menu principal pour voir toutes les pharmacies de garde dans votre région.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  <h3>Comment devenir partenaire de PharmaSoniAbdou ?</h3>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <p>Si vous êtes propriétaire d'une pharmacie et souhaitez rejoindre notre réseau, vous pouvez nous contacter via le formulaire sur cette page en sélectionnant "Partenariat" comme sujet. Notre équipe vous contactera pour discuter des modalités du partenariat.</p>
                </div>
              </div>
              
              <div className="faq-item">
                <div className="faq-question">
                  <h3>L'application est-elle disponible dans tout le Sénégal ?</h3>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="faq-answer">
                  <p>Actuellement, PharmaSoniAbdou couvre Dakar et sa banlieue, Thiès, Saint-Louis, Ziguinchor, Kaolack et Touba. Nous travaillons activement à étendre notre couverture à d'autres régions du Sénégal. N'hésitez pas à nous suggérer de nouvelles zones à couvrir!</p>
                </div>
              </div>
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
                  contact@pharmasoniabdou.com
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
      
      {/* Script pour les FAQ accordéon */}
      <script>
        {`
          document.addEventListener('DOMContentLoaded', function() {
            const faqItems = document.querySelectorAll('.faq-question');
            
            faqItems.forEach(item => {
              item.addEventListener('click', function() {
                const parent = this.parentElement;
                parent.classList.toggle('active');
              });
            });
          });
        `}
      </script>
    </div>
  );
};

export default Contact;