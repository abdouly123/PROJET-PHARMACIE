import mongoose from 'mongoose';

const medicamentSchema = new mongoose.Schema(
  {
    nomCommercial: {
      type: String,
      required: [true, 'Le nom commercial est requis'],
      unique: true,
    },
    dci: {
      type: String,
      required: [true, 'La DCI (Dénomination Commune Internationale) est requise'],
      unique: true,
    },
    classeTherapeutique: {
      type: String,
      required: [true, 'La classe thérapeutique est requise'],
    },
    prescriptionObligatoire: {
      type: Boolean,
      required: [true, 'Le champ "prescription obligatoire" est requis'],
    },
    // Optionnel : Champ pour des informations supplémentaires sur le médicament
    description: {
      type: String,
      required: false,
    },
  },
  { timestamps: true } // Permet de suivre les dates de création et de mise à jour
);

// Supprimer le champ "buffer" dans les réponses JSON
medicamentSchema.set('toJSON', {
  transform: (doc, ret) => {
    if (ret.buffer) {
      delete ret.buffer;
    }
    return ret;
  }
});

const Medicament = mongoose.model('Medicament', medicamentSchema);

export default Medicament;
