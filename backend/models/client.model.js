import mongoose from 'mongoose';
import Utilisateur from './Utilisateur.js';

const clientSchema = new mongoose.Schema({
  positionActuelle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coordonnees'
  }
});

// Ajout des méthodes spécifiques à Client
clientSchema.methods.rechercherPharmacies = function() {
  // Logique de recherche des pharmacies
};

clientSchema.methods.rechercherMedicament = function() {
  // Logique de recherche de médicament
};

clientSchema.methods.consulterItineraire = function() {
  // Logique de consultation d'itinéraire
};

clientSchema.methods.activerModeUrgence = function() {
  // Logique d'activation du mode d'urgence
};

const Client = Utilisateur.discriminator('CLIENT', clientSchema);

export default Client;