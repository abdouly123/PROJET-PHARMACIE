// backend/models/itineraire.model.js
import mongoose from 'mongoose';

const itineraireSchema = new mongoose.Schema({
  startLocation: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
  endLocation: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
  distance: {
    type: String, // Distance sous forme de chaîne (peut être en kilomètres ou miles)
  },
  duration: {
    type: String, // Durée de l'itinéraire
  },
}, {
  timestamps: true,
});

itineraireSchema.index({ startLocation: '2dsphere' }); // Pour les requêtes géospatiales

const Itineraire = mongoose.model('Itineraire', itineraireSchema);

export default Itineraire;
