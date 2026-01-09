// src/pages/RecherchePharmacie.tsx
import React, { useState } from 'react';
import axios from 'axios';
import './RecherchePharmacie.css';

// Définir un type pour les pharmacies
interface Pharmacie {
  _id: string;
  nomCommercial: string;
  adresse: string;
  telephone: string;
}

const RecherchePharmacie = () => {
  const [nomMedicament, setNomMedicament] = useState('');
  const [pharmacies, setPharmacies] = useState<Pharmacie[]>([]); // Typage du state
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!nomMedicament) {
      setError('Veuillez entrer un nom de médicament');
      setLoading(false);
      return;
    }

    try {
      // Utilise l'URL dynamique pour la recherche des pharmacies par médicament
      const response = await axios.get(`http://localhost:5001/api/pharmacies/rechercher-Par-Medicament/${nomMedicament}`);
      setPharmacies(response.data); // On stocke la réponse dans l'état pharmacies
    } catch (err) {
      setError('Erreur lors de la recherche des pharmacies');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="recherche-pharmacie-container">
      <h2>Rechercher une Pharmacie par Médicament</h2>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Nom du médicament"
          value={nomMedicament}
          onChange={(e) => setNomMedicament(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Recherche...' : 'Rechercher'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      <div className="pharmacies-list">
        {pharmacies.length > 0 ? (
          pharmacies.map((pharmacie) => (
            <div className="pharmacie-item" key={pharmacie._id}>
              <h3>{pharmacie.nomCommercial}</h3>
              <p>{pharmacie.adresse}</p>
              <p>Numéro de téléphone: {pharmacie.telephone}</p>
            </div>
          ))
        ) : (
          <p>Aucune pharmacie trouvée</p>
        )}
      </div>
    </div>
  );
};

export default RecherchePharmacie;
