import mongoose from 'mongoose';
const { Schema } = mongoose;

const coordonneesSchema = new Schema({
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  }
});

coordonneesSchema.methods.calculerDistance = function(autre) {
  // Implémentation de la formule de Haversine pour calculer la distance
  const toRadians = (degree) => degree * Math.PI / 180;
  
  const lat1 = toRadians(this.latitude);
  const lon1 = toRadians(this.longitude);
  const lat2 = toRadians(autre.latitude);
  const lon2 = toRadians(autre.longitude);
  
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  
  // Rayon de la Terre en kilomètres
  const R = 6371;
  
  // Distance en kilomètres
  return R * c;
};

const Coordonnees = mongoose.model('Coordonnees', coordonneesSchema);

export default Coordonnees;