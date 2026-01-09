import mongoose from 'mongoose';
import Utilisateur from './Utilisateur.js';

const pharmacienSchema = new mongoose.Schema({
  pharmacieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie',
    required: true
  }
});

// Ajout des méthodes spécifiques à Pharmacien
pharmacienSchema.methods.mettreAJourMedicaments = function() {
  // Logique de mise à jour des médicaments
};

pharmacienSchema.methods.importerInventaire = function(fichier) {
  // Logique d'importation d'inventaire
};

pharmacienSchema.methods.modifierHoraires = function() {
  // Logique de modification des horaires
};

pharmacienSchema.methods.changerStatut = function() {
  // Logique de changement de statut
};

const Pharmacien = Utilisateur.discriminator('PHARMACIEN', pharmacienSchema);

export default Pharmacien;