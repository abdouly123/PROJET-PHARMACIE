import mongoose from 'mongoose';
const { Schema } = mongoose;

const inventaireMedicamentSchema = new Schema({
  pharmacieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie',
    required: true
  },
  medicamentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicament',
    required: true
  },
  quantite: {
    type: Number,
    required: true,
    min: 0
  },
  prix: {
    type: Number,
    required: true,
    min: 0
  },
  disponible: {
    type: Boolean,
    default: true
  }
});

// Index composé pour s'assurer qu'un médicament n'est pas dupliqué dans une même pharmacie
inventaireMedicamentSchema.index({ pharmacieId: 1, medicamentId: 1 }, { unique: true });

inventaireMedicamentSchema.methods.mettreAJourDisponibilite = function() {
  this.disponible = this.quantite > 0;
  return this.save();
};

inventaireMedicamentSchema.methods.mettreAJourQuantite = function(nouvelleQuantite) {
  this.quantite = nouvelleQuantite;
  return this.mettreAJourDisponibilite();
};

const InventaireMedicament = mongoose.model('InventaireMedicament', inventaireMedicamentSchema);

export default InventaireMedicament;