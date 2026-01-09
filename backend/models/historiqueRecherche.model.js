import mongoose from 'mongoose';

const { Schema } = mongoose;

const historiqueRechercheSchema = new Schema({
  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true
  },
  recherche: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

const HistoriqueRecherche = mongoose.model('HistoriqueRecherche', historiqueRechercheSchema);

export default HistoriqueRecherche;
