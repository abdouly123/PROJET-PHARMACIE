import mongoose from 'mongoose';

// Définir le schéma pour les avis utilisateurs
const avisUtilisateursSchema = new mongoose.Schema({
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true
  },
  pharmacieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie',
    required: true
  },
  note: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    validate: {
      validator: function(value) {
        return value >= 1 && value <= 5;
      },
      message: 'La note doit être comprise entre 1 et 5.'
    }
  },
  commentaire: {
    type: String,
    maxlength: 500,
    minlength: 5,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Créer le modèle AvisUtilisateurs
const AvisUtilisateurs = mongoose.model('AvisUtilisateurs', avisUtilisateursSchema);

export default AvisUtilisateurs;
