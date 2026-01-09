// Parametres.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './parametre.css'; // Créez ce fichier CSS pour les styles

const Parametres = () => {
  const navigate = useNavigate();
  // États pour les différents paramètres
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState('fr');
  const [locationTracking, setLocationTracking] = useState(true);
  const [fontScale, setFontScale] = useState(1);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Chargement des styles externes pour les icônes
  useEffect(() => {
    const linkElement = document.createElement('link');
    linkElement.rel = 'stylesheet';
    linkElement.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
    document.head.appendChild(linkElement);
    
    return () => {
      if (document.head.contains(linkElement)) {
        document.head.removeChild(linkElement);
      }
    };
  }, []);

  // Fonction pour retourner à la page précédente
  const goBack = () => {
    navigate(-1);
  };

  // Fonction pour enregistrer les paramètres
  const saveSettings = () => {
    // Ici vous pouvez implémenter la logique pour sauvegarder les paramètres dans localStorage ou une API
    localStorage.setItem('user_settings', JSON.stringify({
      darkMode,
      notificationsEnabled,
      language,
      locationTracking,
      fontScale
    }));
    
    // Afficher le message de succès
    setSaveSuccess(true);
    
    // Cacher le message après 3 secondes
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className={`settings-container ${darkMode ? 'dark-mode' : ''}`}>
      <header className="settings-header">
        <div className="back-button" onClick={goBack}>
          <i className="fas fa-arrow-left"></i>
        </div>
        <h1>Paramètres</h1>
        <div className="save-button" onClick={saveSettings}>
          <i className="fas fa-save"></i>
        </div>
      </header>

      {saveSuccess && (
        <div className="save-notification">
          <i className="fas fa-check-circle"></i>
          Paramètres enregistrés avec succès!
        </div>
      )}

      <div className="settings-content">
        <section className="settings-section">
          <h2>Général</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <i className="fas fa-moon"></i>
              <div>
                <h3>Mode sombre</h3>
                <p>Changer l'apparence de l'application</p>
              </div>
            </div>
            <div className="toggle-switch">
              <input 
                type="checkbox" 
                id="dark-mode-toggle" 
                checked={darkMode} 
                onChange={() => setDarkMode(!darkMode)}
              />
              <label htmlFor="dark-mode-toggle"></label>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <i className="fas fa-language"></i>
              <div>
                <h3>Langue</h3>
                <p>Choisir la langue de l'application</p>
              </div>
            </div>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="wo">Wolof</option>
            </select>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <i className="fas fa-text-height"></i>
              <div>
                <h3>Taille du texte</h3>
                <p>Ajuster la taille du texte dans l'application</p>
              </div>
            </div>
            <div className="font-scale-controls">
              <button 
                onClick={() => setFontScale(Math.max(0.8, fontScale - 0.1))}
                className="font-scale-btn"
              >
                <i className="fas fa-minus"></i>
              </button>
              <span className="font-scale-value">{Math.round(fontScale * 100)}%</span>
              <button 
                onClick={() => setFontScale(Math.min(1.5, fontScale + 0.1))}
                className="font-scale-btn"
              >
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2>Notifications</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <i className="fas fa-bell"></i>
              <div>
                <h3>Notifications</h3>
                <p>Activer les notifications de l'application</p>
              </div>
            </div>
            <div className="toggle-switch">
              <input 
                type="checkbox" 
                id="notifications-toggle" 
                checked={notificationsEnabled} 
                onChange={() => setNotificationsEnabled(!notificationsEnabled)}
              />
              <label htmlFor="notifications-toggle"></label>
            </div>
          </div>

          <div className="setting-item sub-setting">
            <div className="setting-info">
              <i className="fas fa-pills"></i>
              <div>
                <h3>Notifications de médicaments</h3>
                <p>Être notifié lorsque vos médicaments sont disponibles</p>
              </div>
            </div>
            <div className="toggle-switch">
              <input 
                type="checkbox" 
                id="med-notifications-toggle" 
                checked={notificationsEnabled} 
                disabled={!notificationsEnabled}
                onChange={() => {}}
              />
              <label htmlFor="med-notifications-toggle"></label>
            </div>
          </div>

          <div className="setting-item sub-setting">
            <div className="setting-info">
              <i className="fas fa-clinic-medical"></i>
              <div>
                <h3>Notifications de pharmacies</h3>
                <p>Être notifié des nouvelles pharmacies à proximité</p>
              </div>
            </div>
            <div className="toggle-switch">
              <input 
                type="checkbox" 
                id="pharm-notifications-toggle" 
                checked={notificationsEnabled} 
                disabled={!notificationsEnabled}
                onChange={() => {}}
              />
              <label htmlFor="pharm-notifications-toggle"></label>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2>Localisation</h2>
          
          <div className="setting-item">
            <div className="setting-info">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>Suivi de localisation</h3>
                <p>Permettre à l'application d'accéder à votre position</p>
              </div>
            </div>
            <div className="toggle-switch">
              <input 
                type="checkbox" 
                id="location-toggle" 
                checked={locationTracking} 
                onChange={() => setLocationTracking(!locationTracking)}
              />
              <label htmlFor="location-toggle"></label>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2>Compte</h2>
          
          <div className="setting-item clickable" onClick={() => navigate('/profile')}>
            <div className="setting-info">
              <i className="fas fa-user"></i>
              <div>
                <h3>Modifier le profil</h3>
                <p>Mettre à jour vos informations personnelles</p>
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
          
          <div className="setting-item clickable" onClick={() => navigate('/change-password')}>
            <div className="setting-info">
              <i className="fas fa-lock"></i>
              <div>
                <h3>Changer de mot de passe</h3>
                <p>Mettre à jour votre mot de passe</p>
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
        </section>

        <section className="settings-section">
          <h2>À propos</h2>
          
          <div className="setting-item clickable" onClick={() => navigate('/help')}>
            <div className="setting-info">
              <i className="fas fa-question-circle"></i>
              <div>
                <h3>Aide</h3>
                <p>Comment utiliser l'application</p>
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
          
          <div className="setting-item clickable" onClick={() => navigate('/privacy')}>
            <div className="setting-info">
              <i className="fas fa-shield-alt"></i>
              <div>
                <h3>Confidentialité</h3>
                <p>Politique de confidentialité</p>
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
          
          <div className="setting-item clickable" onClick={() => navigate('/terms')}>
            <div className="setting-info">
              <i className="fas fa-file-contract"></i>
              <div>
                <h3>Conditions d'utilisation</h3>
                <p>Termes et conditions</p>
              </div>
            </div>
            <i className="fas fa-chevron-right"></i>
          </div>
          
          <div className="app-version">
            <p>PharmaSoniAbdou v1.0.0</p>
          </div>
        </section>

        <div className="logout-button" onClick={() => navigate('/')}>
          <i className="fas fa-sign-out-alt"></i>
          Déconnexion
        </div>
      </div>
    </div>
  );
};

export default Parametres;