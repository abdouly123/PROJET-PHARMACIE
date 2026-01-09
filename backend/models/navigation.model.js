import mongoose from 'mongoose';
const { Schema } = mongoose;

const navigationSchema = new Schema({
  pointDepart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coordonnees',
    required: true
  },
  pointArrivee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Coordonnees',
    required: true
  },
  distanceEstimee: {
    type: Number
  },
  tempsTrajetEstime: {
    type: Date
  },
  modeTransport: {
    type: String,
    enum: ['VOITURE', 'A_PIED', 'TRANSPORT_PUBLIC'],
    default: 'VOITURE'
  }
});

navigationSchema.methods.calculerItineraire = async function() {
  await this.populate(['pointDepart', 'pointArrivee']);
  
  // Calcul simple de la distance à vol d'oiseau
  this.distanceEstimee = this.pointDepart.calculerDistance(this.pointArrivee);
  
  // Estimation du temps en fonction du mode de transport (très simplifié)
  let vitesseMoyenne; // en km/h
  switch(this.modeTransport) {
    case 'VOITURE':
      vitesseMoyenne = 50;
      break;
    case 'A_PIED':
      vitesseMoyenne = 5;
      break;
    case 'TRANSPORT_PUBLIC':
      vitesseMoyenne = 30;
      break;
    default:
      vitesseMoyenne = 20;
  }
  
  // Temps en heures
  const tempsEnHeures = this.distanceEstimee / vitesseMoyenne;
  
  // Conversion en millisecondes
  const tempsEnMs = tempsEnHeures * 60 * 60 * 1000;
  
  // Temps estimé d'arrivée
  this.tempsTrajetEstime = new Date(Date.now() + tempsEnMs);
  
  return this.save();
};

navigationSchema.methods.obtenirTempsTrajet = function() {
  if (!this.tempsTrajetEstime) {
    return null;
  }
  
  // Retourne la durée en minutes
  return Math.round((this.tempsTrajetEstime - Date.now()) / (60 * 1000));
};

const Navigation = mongoose.model('Navigation', navigationSchema);

export default Navigation;