import mongoose from 'mongoose';
const { Schema } = mongoose;
import Pharmacie from './Pharmacie.model.js';
import Coordonnees from './coordonnees.model.js';

const modeUrgenceSchema = new Schema({
  pharmaciesGardeProches: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pharmacie'
  }]
});

modeUrgenceSchema.methods.trouverPharmaciesGardeProches = async function(position) {
  // On récupère toutes les pharmacies de garde
  const pharmaciesDeGarde = await Pharmacie.find({ statut: 'DE_GARDE' }).populate('coordonneesGPS');
  
  // On calcule la distance pour chaque pharmacie
  const pharmaciesAvecDistance = await Promise.all(
    pharmaciesDeGarde.map(async (pharmacie) => {
      const distance = await pharmacie.obtenirDistanceDepuis(position);
      return { pharmacie, distance };
    })
  );
  
  // On trie par distance croissante et on limite à 5 pharmacies
  const pharmaciesProches = pharmaciesAvecDistance
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 5)
    .map(item => item.pharmacie._id);
  
  // On met à jour la liste des pharmacies proches
  this.pharmaciesGardeProches = pharmaciesProches;
  await this.save();
  
  // On retourne les objets pharmacies complets
  return Pharmacie.find({ _id: { $in: pharmaciesProches } });
};

const ModeUrgence = mongoose.model('ModeUrgence', modeUrgenceSchema);

export default ModeUrgence;