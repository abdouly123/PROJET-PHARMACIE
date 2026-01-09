import mongoose from 'mongoose';

// Définir le schéma pour les favoris
const favorisSchema = new mongoose.Schema({
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur', // Référence à l'utilisateur
    required: true
  },
  pharmacieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie', // Référence à la pharmacie
    required: true
  }
}, {
  timestamps: true // Enregistre les dates de création et de mise à jour
});

// Créer le modèle Favoris
const Favoris = mongoose.model('Favoris', favorisSchema);

export default Favoris;
