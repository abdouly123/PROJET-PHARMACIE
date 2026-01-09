import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './pharmacieGarde.css';

interface CoordonneesGPS {
  lat: number;
  lng: number;
}

interface PharmacieDeGarde {
  _id: string;
  nom: string;
  adresse: string;
  date: string;
  horaires: string;
  coordonneesGPS: CoordonneesGPS;
}

const PharmacieDeGarde = () => {
  const [pharmacies, setPharmacies] = useState<PharmacieDeGarde[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // FAUSSES DONNÉES TEMPORAIRES
    const faussesPharmacies: PharmacieDeGarde[] = [
      {
        _id: '1',
        nom: 'Pharmacie de Garde Liberté 6',
        adresse: 'Liberté 6, Dakar',
        date: '2025-04-29',
        horaires: '20:00 - 08:00',
        coordonneesGPS: { lat: 14.7000, lng: -17.4500 },
      },
      {
        _id: '2',
        nom: 'Pharmacie de Garde Mermoz',
        adresse: 'Mermoz, Dakar',
        date: '2025-04-29',
        horaires: '19:00 - 07:00',
        coordonneesGPS: { lat: 14.7200, lng: -17.4700 },
      },
      {
        _id: '3',
        nom: 'Pharmacie de Garde Ouakam',
        adresse: 'Ouakam, Dakar',
        date: '2025-04-29',
        horaires: '21:00 - 09:00',
        coordonneesGPS: { lat: 14.7209, lng: -17.5001 },
      },
      {
        _id: '4',
        nom: 'Pharmacie de Garde Grand Yoff',
        adresse: 'Grand Yoff, Dakar',
        date: '2025-04-29',
        horaires: '20:30 - 07:30',
        coordonneesGPS: { lat: 14.7400, lng: -17.4300 },
      },
      {
        _id: '5',
        nom: 'Pharmacie de Garde Fass',
        adresse: 'Fass, Dakar',
        date: '2025-04-29',
        horaires: '22:00 - 06:00',
        coordonneesGPS: { lat: 14.6844, lng: -17.4511 },
      },
      {
        _id: '6',
        nom: 'Pharmacie de Garde Parcelles Assainies',
        adresse: 'Unité 10, Parcelles Assainies, Dakar',
        date: '2025-04-29',
        horaires: '20:00 - 08:00',
        coordonneesGPS: { lat: 14.7753, lng: -17.4264 },
      },
    ];

    setTimeout(() => {
      setPharmacies(faussesPharmacies);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="pharmacies-garde-container">
      <button onClick={() => navigate('/accueil')} className="retour-btn">←</button>

      <div className="slogan-garde">Pharmacies de Garde Disponibles</div>
      <h1>Service de Garde Aujourd'hui</h1>

      {loading ? (
        <div className="spinner-garde">Chargement...</div>
      ) : (
        <div className="liste-pharmacies-garde">
          {pharmacies.map((pharmacie) => (
            <div key={pharmacie._id} className="carte-pharmacie-garde">
              <h4>{pharmacie.nom}</h4>
              <p><strong>Adresse:</strong> {pharmacie.adresse}</p>
              <p><strong>Date:</strong> {pharmacie.date}</p>
              <p><strong>Horaires:</strong> {pharmacie.horaires}</p>
              <a
             href={`https://www.google.com/maps/search/?api=1&query=${pharmacie.coordonneesGPS.lat},${pharmacie.coordonneesGPS.lng}`}
            target="_blank"
              rel="noopener noreferrer"
              className="link-maps-garde"
                    >
  <span role="img" aria-label="Location pin">📍</span> Voir sur Google Maps
</a>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PharmacieDeGarde;
