import mongoose from 'mongoose';

const { Schema } = mongoose;

const horairesSchema = new Schema({
  heureOuverture: {
    type: Date,
    required: true
  },
  heureFermeture: {
    type: Date,
    required: true
  },
  joursOuverture: {
    type: [Boolean],
    default: [false, true, true, true, true, true, false], // [Dimanche, Lundi, ..., Samedi]
    validate: {
      validator: function(array) {
        return array.length === 7;
      },
      message: "Le tableau des jours d'ouverture doit contenir exactement 7 éléments"
    }
  }
});

// Méthode pour savoir si la pharmacie est ouverte à une date précise
horairesSchema.methods.estOuvert = function(dateTime) {
  const jour = dateTime.getDay(); // 0 pour Dimanche, 1 pour Lundi, etc.
  
  if (!this.joursOuverture[jour]) {
    return false;
  }
  
  const time = dateTime.getHours() * 60 + dateTime.getMinutes();
  const ouverture = this.heureOuverture.getHours() * 60 + this.heureOuverture.getMinutes();
  const fermeture = this.heureFermeture.getHours() * 60 + this.heureFermeture.getMinutes();
  
  return time >= ouverture && time < fermeture;
};

// Export du modèle
const Horaires = mongoose.model('Horaires', horairesSchema);

export default Horaires;
