import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './RechercheMedicament.css';

// Définition de l'interface pour les médicaments
interface Medicament {
  id: number;
  nomCommercial: string;
  dci: string;
  classe: string;
  prescription: boolean;
  disponible: boolean;
  photo: string;
  description: string;
  prix: string;
  laboratoire: string;
  conditionnement: string;
}

const RechercheMedicament: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState<string>('');
  const [resultats, setResultats] = useState<Medicament[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('tous');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);

  // Base de données de médicaments fictifs
  const medicamentsFictifs: Medicament[] = [
    {
      id: 1,
      nomCommercial: 'Doliprane 1000mg',
      dci: 'Paracétamol',
      classe: 'Antalgique',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement symptomatique des douleurs d\'intensité légère à modérée et/ou des états fébriles.',
      prix: '2500 FCFA',
      laboratoire: 'Sanofi',
      conditionnement: 'Boîte de 8 comprimés'
    },
    {
      id: 2,
      nomCommercial: 'Amoxicilline 500mg',
      dci: 'Amoxicilline',
      classe: 'Antibiotique',
      prescription: true,
      disponible: false,
      photo: '/api/placeholder/100/100',
      description: 'Antibiotique de la famille des bêta-lactamines. Traitement des infections bactériennes.',
      prix: '3000 FCFA',
      laboratoire: 'Mylan',
      conditionnement: 'Boîte de 12 gélules'
    },
    {
      id: 3,
      nomCommercial: 'Efferalgan',
      dci: 'Paracétamol',
      classe: 'Antalgique',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement de la fièvre et des douleurs légères à modérées.',
      prix: '2200 FCFA',
      laboratoire: 'UPSA',
      conditionnement: 'Boîte de 16 comprimés effervescents'
    },
    {
      id: 4,
      nomCommercial: 'Advil 400mg',
      dci: 'Ibuprofène',
      classe: 'Anti-inflammatoire',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement de la douleur et de l\'inflammation dans diverses conditions.',
      prix: '3200 FCFA',
      laboratoire: 'Pfizer',
      conditionnement: 'Boîte de 14 comprimés'
    },
    {
      id: 5,
      nomCommercial: 'Levothyrox',
      dci: 'Lévothyroxine',
      classe: 'Hormone thyroïdienne',
      prescription: true,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement des affections thyroïdiennes.',
      prix: '2800 FCFA',
      laboratoire: 'Merck',
      conditionnement: 'Boîte de 30 comprimés'
    },
    {
      id: 6,
      nomCommercial: 'Spasfon',
      dci: 'Phloroglucinol',
      classe: 'Antispasmodique',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement des spasmes douloureux, notamment en cas de règles douloureuses.',
      prix: '2000 FCFA',
      laboratoire: 'Teva',
      conditionnement: 'Boîte de 20 comprimés'
    },
    {
      id: 7,
      nomCommercial: 'Smecta',
      dci: 'Diosmectite',
      classe: 'Antidiarrhéique',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement symptomatique de la diarrhée aiguë et chronique.',
      prix: '2700 FCFA',
      laboratoire: 'Ipsen',
      conditionnement: 'Boîte de 30 sachets'
    },
    {
      id: 8,
      nomCommercial: 'Augmentin 1g',
      dci: 'Amoxicilline/Acide clavulanique',
      classe: 'Antibiotique',
      prescription: true,
      disponible: false,
      photo: '/api/placeholder/100/100',
      description: 'Antibiothérapie à large spectre pour infections bactériennes.',
      prix: '4500 FCFA',
      laboratoire: 'GSK',
      conditionnement: 'Boîte de 8 comprimés'
    },
    {
      id: 9,
      nomCommercial: 'Ventoline',
      dci: 'Salbutamol',
      classe: 'Bronchodilatateur',
      prescription: true,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement des symptômes de l\'asthme et de la BPCO.',
      prix: '3800 FCFA',
      laboratoire: 'GSK',
      conditionnement: 'Flacon de 100 doses'
    },
    {
      id: 10,
      nomCommercial: 'Dafalgan 1g',
      dci: 'Paracétamol',
      classe: 'Antalgique',
      prescription: false,
      disponible: true,
      photo: '/api/placeholder/100/100',
      description: 'Traitement symptomatique des douleurs et de la fièvre.',
      prix: '2300 FCFA',
      laboratoire: 'Bristol-Myers Squibb',
      conditionnement: 'Boîte de 10 comprimés'
    }
  ];

  // Simuler le chargement des données
  useEffect(() => {
    setIsLoading(true);
    // Simule une requête à une API
    setTimeout(() => {
      filtrerMedicaments();
      setIsLoading(false);
    }, 500);
  }, []);

  // Filtrer les médicaments selon les critères
  const filtrerMedicaments = (): void => {
    setIsLoading(true);
    
    // Simule un délai de chargement pour une meilleure UX
    setTimeout(() => {
      let resultatsFiltered = medicamentsFictifs;

      if (query.trim() !== '') {
        resultatsFiltered = resultatsFiltered.filter((medoc) =>
          medoc.nomCommercial.toLowerCase().includes(query.toLowerCase()) ||
          medoc.dci.toLowerCase().includes(query.toLowerCase()) ||
          medoc.classe.toLowerCase().includes(query.toLowerCase())
        );
      }

      switch(activeFilter) {
        case 'disponible':
          resultatsFiltered = resultatsFiltered.filter((medoc) => medoc.disponible);
          break;
        case 'indisponible':
          resultatsFiltered = resultatsFiltered.filter((medoc) => !medoc.disponible);
          break;
        case 'prescription':
          resultatsFiltered = resultatsFiltered.filter((medoc) => medoc.prescription);
          break;
        case 'sans-prescription':
          resultatsFiltered = resultatsFiltered.filter((medoc) => !medoc.prescription);
          break;
        default:
          break;
      }

      setResultats(resultatsFiltered);
      setIsLoading(false);
    }, 300);
  };

  // Générer des suggestions de recherche
  useEffect(() => {
    if (query.length > 1) {
      const allMedicNames = Array.from(new Set(medicamentsFictifs.map(m => m.nomCommercial)));
      const allDCI = Array.from(new Set(medicamentsFictifs.map(m => m.dci)));
      const allClasses = Array.from(new Set(medicamentsFictifs.map(m => m.classe)));
      
      const suggestionsList = [
        ...allMedicNames.filter(name => name.toLowerCase().includes(query.toLowerCase())),
        ...allDCI.filter(dci => dci.toLowerCase().includes(query.toLowerCase())),
        ...allClasses.filter(classe => classe.toLowerCase().includes(query.toLowerCase()))
      ].slice(0, 5);
      
      setSuggestions(suggestionsList);
      setShowSuggestions(suggestionsList.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [query]);

  // Mettre à jour les résultats quand les filtres ou la recherche changent
  useEffect(() => {
    filtrerMedicaments();
  }, [query, activeFilter]);

  const handleRecherche = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setQuery(e.target.value);
  };

  const handleSuggestionClick = (suggestion: string): void => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };

  const handleFilterChange = (filter: string): void => {
    if (activeFilter === filter) {
      setActiveFilter('tous');
    } else {
      setActiveFilter(filter);
    }
  };

  const handleRetourAccueil = (): void => {
    navigate('/accueil');
  };

  // Détails du médicament
  const [selectedMedoc, setSelectedMedoc] = useState<Medicament | null>(null);
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const handleOpenDetails = (medoc: Medicament): void => {
    setSelectedMedoc(medoc);
    setShowDetails(true);
  };

  const handleCloseDetails = (): void => {
    setShowDetails(false);
  };

  return (
    <div className="recherche-medicament-page">
      <header className="pharma-header">
        <div className="header-container">
          <div className="header-left">
            <div className="logo">
              <div className="logo-icon">P</div>
              <h1>PharmaSoniAbdou</h1>
            </div>
          </div>
          <div className="header-right">
            <button 
              onClick={handleRetourAccueil} 
              className="btn-retour"
            >
              <i className="fas fa-home"></i> Retour à l'accueil
            </button>
          </div>
        </div>
      </header>

      <main className="recherche-container">
        <div className="recherche-panel">
          <div className="recherche-header">
            <h1 className="recherche-title">Recherche de Médicaments</h1>
            <p className="recherche-subtitle">Trouvez facilement les médicaments dont vous avez besoin</p>
          </div>

          <div className="search-box">
            <div className="search-input-container">
              <input
                type="text"
                value={query}
                onChange={handleRecherche}
                onFocus={() => query.length > 1 && setShowSuggestions(true)}
                placeholder="Rechercher par nom, principe actif ou classe thérapeutique..."
                className="search-input"
              />
              <button className="search-button">
                <i className="fas fa-search"></i>
              </button>
              
              {showSuggestions && (
                <div className="suggestions-dropdown">
                  {suggestions.map((suggestion, index) => (
                    <div 
                      key={index} 
                      className="suggestion-item"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="filter-buttons">
            {[
              { key: 'tous', label: 'Tous les médicaments', icon: 'fa-pills' },
              { key: 'disponible', label: 'Disponibles', icon: 'fa-check-circle' },
              { key: 'indisponible', label: 'Indisponibles', icon: 'fa-times-circle' },
              { key: 'prescription', label: 'Avec ordonnance', icon: 'fa-prescription' },
              { key: 'sans-prescription', label: 'Sans ordonnance', icon: 'fa-notes-medical' },
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => handleFilterChange(key)}
                className={`filter-button ${activeFilter === key ? 'active' : ''}`}
              >
                <i className={`fas ${icon}`}></i>
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="resultats-section">
            <div className="resultats-header">
              <h2>Résultats de votre recherche</h2>
              <span className="resultats-count">{resultats.length} médicaments trouvés</span>
            </div>

            {isLoading ? (
              <div className="loading-container">
                <div className="loader"></div>
                <p>Chargement des médicaments...</p>
              </div>
            ) : resultats.length > 0 ? (
              <div className="medicaments-grid">
                {resultats.map((medoc) => (
                  <div
                    key={medoc.id}
                    className="medicament-card"
                    onClick={() => handleOpenDetails(medoc)}
                  >
                    <div className="medicament-image">
                      <img
                        src={medoc.photo}
                        alt={medoc.nomCommercial}
                      />
                      {medoc.disponible ? (
                        <span className="badge disponible">En stock</span>
                      ) : (
                        <span className="badge indisponible">Rupture</span>
                      )}
                    </div>
                    <div className="medicament-info">
                      <h3 className="medicament-nom">{medoc.nomCommercial}</h3>
                      <p className="medicament-dci">{medoc.dci}</p>
                      <div className="medicament-details">
                        <span className="medicament-classe">{medoc.classe}</span>
                        <span className={`medicament-prescription ${medoc.prescription ? 'avec' : 'sans'}`}>
                          {medoc.prescription ? 'Sur ordonnance' : 'Sans ordonnance'}
                        </span>
                      </div>
                      <div className="medicament-actions">
                        <button className="btn-details">
                          Voir détails
                        </button>
                        {medoc.disponible && (
                          <button className="btn-pharmacies">
                            Trouver pharmacie
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <div className="no-results-icon">
                  <i className="fas fa-search"></i>
                </div>
                <h3>Aucun médicament ne correspond à votre recherche</h3>
                <p>Essayez avec d'autres termes ou filtres</p>
                <button 
                  className="btn-reset-search"
                  onClick={() => {
                    setQuery('');
                    setActiveFilter('tous');
                  }}
                >
                  Réinitialiser la recherche
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Détail du médicament modal */}
      {showDetails && selectedMedoc && (
        <div className="medicament-modal-overlay" onClick={handleCloseDetails}>
          <div className="medicament-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseDetails}>
              <i className="fas fa-times"></i>
            </button>
            
            <div className="modal-content">
              <div className="modal-header">
                <img 
                  src={selectedMedoc.photo} 
                  alt={selectedMedoc.nomCommercial} 
                  className="modal-image"
                />
                <div className="modal-title">
                  <h2>{selectedMedoc.nomCommercial}</h2>
                  <p className="modal-dci">{selectedMedoc.dci}</p>
                  <div className="modal-badges">
                    <span className={`modal-badge ${selectedMedoc.disponible ? 'disponible' : 'indisponible'}`}>
                      {selectedMedoc.disponible ? 'En stock' : 'Rupture de stock'}
                    </span>
                    <span className={`modal-badge ${selectedMedoc.prescription ? 'prescription' : 'sans-prescription'}`}>
                      {selectedMedoc.prescription ? 'Sur ordonnance' : 'Sans ordonnance'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="modal-body">
                <div className="detail-section">
                  <h3>Informations générales</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <span className="detail-label">Classe thérapeutique</span>
                      <span className="detail-value">{selectedMedoc.classe}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Prix</span>
                      <span className="detail-value">{selectedMedoc.prix}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Laboratoire</span>
                      <span className="detail-value">{selectedMedoc.laboratoire}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Conditionnement</span>
                      <span className="detail-value">{selectedMedoc.conditionnement}</span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h3>Description</h3>
                  <p className="detail-description">{selectedMedoc.description}</p>
                </div>
                
                {selectedMedoc.disponible && (
                  <div className="modal-actions">
                    <button className="btn-find-pharmacy">
                      <i className="fas fa-map-marker-alt"></i> Trouver dans une pharmacie
                    </button>
                    <button className="btn-reserve">
                      <i className="fas fa-shopping-cart"></i> Réserver
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
<div className="resultats-liste">
  {isLoading ? (
    <div className="loading">Chargement en cours...</div>
  ) : resultats.length === 0 ? (
    <div className="aucun-resultat">Aucun médicament trouvé.</div>
  ) : (
    resultats.map((medoc) => (
      <div key={medoc.id} className="medicament-carte" onClick={() => handleOpenDetails(medoc)}>
        <img src={medoc.photo} alt={medoc.nomCommercial} />
        <div className="medicament-info">
          <h3>{medoc.nomCommercial}</h3>
          <p>{medoc.dci}</p>
          <p>{medoc.prix}</p>
          <span className={`badge ${medoc.disponible ? 'disponible' : 'indisponible'}`}>
            {medoc.disponible ? 'Disponible' : 'Indisponible'}
          </span>
        </div>
      </div>
    ))
  )}
</div>

{showDetails && selectedMedoc && (
  <div className="modal-details">
    <div className="modal-content">
      <button className="close-button" onClick={handleCloseDetails}>×</button>
      <h2>{selectedMedoc.nomCommercial}</h2>
      <img src={selectedMedoc.photo} alt={selectedMedoc.nomCommercial} />
      <p><strong>DCI :</strong> {selectedMedoc.dci}</p>
      <p><strong>Classe :</strong> {selectedMedoc.classe}</p>
      <p><strong>Description :</strong> {selectedMedoc.description}</p>
      <p><strong>Conditionnement :</strong> {selectedMedoc.conditionnement}</p>
      <p><strong>Laboratoire :</strong> {selectedMedoc.laboratoire}</p>
      <p><strong>Prix :</strong> {selectedMedoc.prix}</p>
      <p><strong>Prescription :</strong> {selectedMedoc.prescription ? 'Oui' : 'Non'}</p>
    </div>
  </div>
)}

      <footer className="pharma-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-logo">
              <div className="footer-logo-icon">P</div>
              <h2>PharmaSoniAbdou</h2>
            </div>
            <div className="footer-tagline">
              Votre santé, notre priorité
            </div>
          </div>
          
          <div className="footer-middle">
            <div className="footer-column">
              <h3>Navigation</h3>
              <ul>
                <li><a href="#" onClick={() => navigate('/accueil')}>Accueil</a></li>
                <li><a href="#" onClick={() => navigate('/pharmacies-de-garde')}>Pharmacies de garde</a></li>
                <li><a href="#" onClick={() => navigate('/recherche-medicament')}>Recherche médicaments</a></li>
                <li><a href="#" onClick={() => navigate('/a-propos')}>À propos</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Services</h3>
              <ul>
                <li><a href="#" onClick={() => navigate('/pharmacies-ouvertes')}>Pharmacies ouvertes</a></li>
                <li><a href="#" onClick={() => navigate('/recherche-pharmacie-medoc')}>Recherche par médicament</a></li>
                <li><a href="#">Notifications de disponibilité</a></li>
                <li><a href="#">Services d'urgence</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Contact</h3>
              <ul className="contact-info">
                <li><i className="fas fa-phone"></i> +221 33 123 45 67</li>
                <li><i className="fas fa-envelope"></i> contact@pharmasoniabdou.sn</li>
                <li><i className="fas fa-map-marker-alt"></i> Dakar, Sénégal</li>
              </ul>
              <div className="social-icons">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <div className="footer-hours">
              <i className="far fa-clock"></i> Ouvert du lundi au samedi : 8h00 - 20h00
            </div>
            <div className="footer-copyright">
              © 2025 PharmaSoniAbdou. Tous droits réservés.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RechercheMedicament;