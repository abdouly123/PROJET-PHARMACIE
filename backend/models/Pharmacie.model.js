import mongoose from 'mongoose';

const pharmacieSchema = new mongoose.Schema(
  {
    nom: { 
      type: String, 
      required: [true, 'Le nom de la pharmacie est requis'] 
    },
    adresse: { 
      type: String, 
      required: [true, 'L\'adresse est requise'] 
    },
    ville: { 
      type: String, 
      required: [true, 'La ville est requise'] 
    },
    region: { 
      type: String, 
      required: [true, 'La région est requise'] 
    },
    telephone: { 
      type: String, 
      required: [true, 'Le téléphone est requis'],
      unique: true,
      match: [
        /^(221)(77|78|75|76)\d{7}$|^33\d{7}$|^(77|78|75|76)\d{7}$/, 
        'Le téléphone doit être valide (Ex: 22177XXXXXXX, 22178XXXXXXX, 22175XXXXXXX, 22176XXXXXXX, 33XXXXXXX ou 77XXXXXXX, 78XXXXXXX, 75XXXXXXX, 76XXXXXXX)'
      ]
    },
    email: { 
      type: String, 
      required: [true, 'L\'email est requis'],
      unique: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'L\'email n\'est pas valide']
    },
    coordonneesGPS: {
      lat: { 
        type: Number, 
        required: [true, 'La latitude est requise'],  
      },
      lng: { 
        type: Number, 
        required: [true, 'La longitude est requise'],
      },
    },
    horaires: {
      lundi: { type: String, required: [true, 'Horaires du lundi sont requis'] },
      mardi: { type: String, required: [true, 'Horaires du mardi sont requis'] },
      mercredi: { type: String, required: [true, 'Horaires du mercredi sont requis'] },
      jeudi: { type: String, required: [true, 'Horaires du jeudi sont requis'] },
      vendredi: { type: String, required: [true, 'Horaires du vendredi sont requis'] },
      samedi: { type: String },
      dimanche: { type: String },
    },
    ouvert: { 
      type: Boolean, 
      required: [true, 'L\'état d\'ouverture est requis'] 
    },
    deGarde: { 
      type: Boolean, 
      default: false 
    },
    pharmacien: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Utilisateur',
      required: [true, 'Le pharmacien est requis']
    },
    medicaments: [{
      medicamentId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Medicament',
        required: true
      },
      quantite: {
        type: Number,
        required: true,
        min: [0, 'La quantité ne peut pas être négative']
      }
    }]
  },
  { timestamps: true }
);

// Supprimer le champ "buffer" des réponses JSON
pharmacieSchema.set('toJSON', {
  transform: (doc, ret) => {
    if (ret.medicaments && Array.isArray(ret.medicaments)) {
      ret.medicaments = ret.medicaments.map(med => {
        if (med.buffer) {
          delete med.buffer;
        }
        return med;
      });
    }
    return ret;
  }
});

const Pharmacie = mongoose.model('Pharmacie', pharmacieSchema);

export default Pharmacie;
