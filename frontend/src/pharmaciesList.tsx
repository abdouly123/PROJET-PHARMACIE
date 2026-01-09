import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Pharmacie {
  _id: string;
  nom: string;
  adresse: string;
  ville: string;
  region: string;
  telephone: string;
  email?: string;
  horaires: {
    lundi: string;
    mardi: string;
    mercredi: string;
    jeudi: string;
    vendredi: string;
    samedi: string;
    dimanche: string;
  };
  coordonneesGPS: {
    lat: number;
    lng: number;
  };
  ouvert: boolean;
  deGarde: boolean;
}

const PharmaciesList = () => {
  const [pharmacies, setPharmacies] = useState<Pharmacie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPharmacies = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Tu dois être connecté pour voir les pharmacies.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get('/api/pharmacies', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setPharmacies(response.data.pharmacies);
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des pharmacies.');
        setLoading(false);
      }
    };

    fetchPharmacies();
  }, []);

  if (loading) return <div>Chargement des pharmacies...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h2>Liste des Pharmacies</h2>
      <ul>
        {pharmacies.map((pharmacie) => (
          <li key={pharmacie._id}>
            <h3>{pharmacie.nom}</h3>
            <p>{pharmacie.adresse}, {pharmacie.ville}, {pharmacie.region}</p>
            <p>Téléphone: {pharmacie.telephone}</p>
            <p>De garde: {pharmacie.deGarde ? 'Oui' : 'Non'}</p>
            <p>Ouverte: {pharmacie.ouvert ? 'Oui' : 'Non'}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PharmaciesList;
