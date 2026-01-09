// src/PharmacieOuverte.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ➔ Ajout pour pouvoir naviguer
import './PharmacieOuverte.css';

interface Horaire {
  [jour: string]: string;
}

interface Pharmacie {
  _id: string;
  nom: string;
  adresse: string;
  horaires: Horaire;
  coordonneesGPS: {
    lat: number;
    lng: number;
  };
}

const PharmacieOuverte = () => {
  const navigate = useNavigate(); // ➔ Hook pour la navigation

  const [pharmaciesOuvertes, setPharmaciesOuvertes] = useState<Pharmacie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    // FAUSSES PHARMACIES D'EXEMPLE
    const faussesPharmacies: Pharmacie[] = [
      {
        _id: '1',
        nom: 'Pharmacie Marie',
        adresse: 'Batt, Kédougou',
        horaires: {
          lundi: '00:00 - 07:00',
          mardi: '00:00 - 07:00',
          mercredi: '00:00 - 07:00',
          jeudi: '00:00 - 07:00',
          vendredi: '00:00 - 07:00',
          samedi: '00:00 - 07:00',
          dimanche: '00:00 - 07:00',
        },
        coordonneesGPS: { lat: 14.6928, lng: -17.4467 },
      },
      {
        _id: '2',
        nom: 'Pharmacie des Almadies',
        adresse: 'Almadies, Dakar',
        horaires: {
          lundi: '24h/24',
          mardi: '24h/24',
          mercredi: '24h/24',
          jeudi: '24h/24',
          vendredi: '24h/24',
          samedi: '24h/24',
          dimanche: '24h/24',
        },
        coordonneesGPS: { lat: 14.7401, lng: -17.5105 },
      },
      {
        _id: '3',
        nom: 'Pharmacie du Point E',
        adresse: 'Point E, Dakar',
        horaires: {
          lundi: '08:00 - 22:00',
          mardi: '08:00 - 22:00',
          mercredi: '08:00 - 22:00',
          jeudi: '08:00 - 22:00',
          vendredi: '08:00 - 22:00',
          samedi: '08:00 - 20:00',
          dimanche: '08:00 - 20:00',
        },
        coordonneesGPS: { lat: 14.6845, lng: -17.4514 },
      },
      {
        _id: '4',
        nom: 'Pharmacie de la Médina',
        adresse: 'Médina, Dakar',
        horaires: {
          lundi: '24h/24',
          mardi: '24h/24',
          mercredi: '24h/24',
          jeudi: '24h/24',
          vendredi: '24h/24',
          samedi: '24h/24',
          dimanche: '24h/24',
        },
        coordonneesGPS: { lat: 14.6767, lng: -17.4459 },
      },
      {
        _id: '5',
        nom: 'Pharmacie H24 Yoff',
        adresse: 'Yoff, Dakar',
        horaires: {
          lundi: '24h/24',
          mardi: '24h/24',
          mercredi: '24h/24',
          jeudi: '24h/24',
          vendredi: '24h/24',
          samedi: '24h/24',
          dimanche: '24h/24',
        },
        coordonneesGPS: { lat: 14.7555, lng: -17.4960 },
      },
      {
        _id: '6',
        nom: 'Pharmacie Touba',
        adresse: 'Touba, Diourbel',
        horaires: {
          lundi: '08:00 - 23:00',
          mardi: '08:00 - 23:00',
          mercredi: '08:00 - 23:00',
          jeudi: '08:00 - 23:00',
          vendredi: '08:00 - 23:00',
          samedi: '08:00 - 23:00',
          dimanche: '08:00 - 23:00',
        },
        coordonneesGPS: { lat: 14.8562, lng: -15.8775 },
      },
    ];

    setTimeout(() => {
      setPharmaciesOuvertes(faussesPharmacies);
      setLoading(false);
    }, 1000); // Simulation chargement
  }, []);

  return (
    <div className="pharmacies-ouvertes-container">
      
      {/* ➔ BOUTON DE RETOUR */}
      <button 
  onClick={() => navigate('/accueil')}
  className="petite-fleche-retour"
>
  ←
</button>


      <div className="slogan">Trouvez la pharmacie la plus proche de vous !</div>
      <h1>Pharmacies Ouvertes</h1>

      {loading ? (
        <div className="spinner">Chargement...</div>
      ) : (
        <div className="pharmacies-list">
          {pharmaciesOuvertes.map((pharmacie) => (
            <div key={pharmacie._id} className="pharmacie-card">
              <h4>{pharmacie.nom}</h4>
              <p>{pharmacie.adresse}</p>
              <ul className="horaires-list">
                {Object.entries(pharmacie.horaires).map(([jour, horaire]) => (
                  <li key={jour}>
                    <span><strong>{jour} :</strong> {horaire}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${pharmacie.coordonneesGPS.lat},${pharmacie.coordonneesGPS.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-link"
              >
               <span role="img" aria-label="localisation">📍</span> Voir sur Google Maps
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PharmacieOuverte;
