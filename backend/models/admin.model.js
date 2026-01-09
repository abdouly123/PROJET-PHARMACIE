import mongoose from 'mongoose';
import Utilisateur from './Utilisateur.js';

const adminSchema = new mongoose.Schema({
  // Champs spécifiques à l'admin si nécessaire
});

// Ajout des méthodes spécifiques à Admin
adminSchema.methods.gererUtilisateurs = function() {
  // Logique de gestion des utilisateurs
};

adminSchema.methods.gererPharmacies = function() {
  // Logique de gestion des pharmacies
};

adminSchema.methods.mettreAJourInfosPharmacies = function() {
  // Logique de mise à jour des informations des pharmacies
};

const Admin = Utilisateur.discriminator('ADMIN', adminSchema);

export default Admin;