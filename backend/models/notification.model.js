import mongoose from 'mongoose';

// Définir le schéma pour les notifications
const notificationSchema = new mongoose.Schema({
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true
  },
  message: {
    type: String,
    required: true,
  },
  lu: {
    type: Boolean,
    default: false // Par défaut, la notification est non lue
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Créer le modèle Notification
const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
