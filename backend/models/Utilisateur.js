import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const { Schema } = mongoose;

// Définition du schéma de l'utilisateur
const utilisateurSchema = new Schema({
  nom: { 
    type: String, 
    required: true 
  },
  prenom: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true, // L'email doit être unique
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Veuillez fournir une adresse email valide'] 
  },
  telephone: {
    type: String,
    required: true,
    match: [/^\+?\d{9,15}$/, 'Numéro de téléphone invalide'],
    unique: true
  },
  motDePasse: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    enum: ['ADMIN', 'PHARMACIEN', 'CLIENT'], // Correction des valeurs en majuscule
    required: true 
  },
  pharmacieId: {  // Ajout du champ pharmacieId
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie',
    required: function() { return this.role === 'pharmacien'; } // Seulement nécessaire pour le rôle pharmacien
  }
}, { 
  timestamps: true,
  discriminatorKey: 'role'
});

// Middleware avant de sauvegarder pour hacher le mot de passe
utilisateurSchema.pre('save', async function(next) {
  if (this.isModified('motDePasse')) {
    const salt = await bcrypt.genSalt(10);
    this.motDePasse = await bcrypt.hash(this.motDePasse, salt);
  }
  next();
});

// Modèle de l'utilisateur
const Utilisateur = mongoose.model('Utilisateur', utilisateurSchema);

export default Utilisateur;
