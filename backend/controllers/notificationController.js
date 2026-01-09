import Notification from '../models/notification.model.js';
import Utilisateur from '../models/Utilisateur.js';

// Ajouter une notification
export const ajouterNotification = async (req, res) => {
  try {
    const { utilisateurId, message } = req.body;

    if (!utilisateurId || !message) {
      return res.status(400).json({ message: 'Champs requis manquants.' });
    }

    const utilisateur = await Utilisateur.findById(utilisateurId);
    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const nouvelleNotification = new Notification({
      utilisateurId,
      message,
    });

    // Sauvegarder la notification
    await nouvelleNotification.save();

    // Peupler le champ utilisateurId pour inclure le nom et prénom de l'utilisateur
    const notificationPopule = await Notification.findById(nouvelleNotification._id)
      .populate('utilisateurId', 'nom prenom');

    res.status(201).json({
      message: 'Notification créée avec succès',
      notification: notificationPopule,
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la création de la notification', error: error.message });
  }
};

// Récupérer toutes les notifications d'un utilisateur
export const getNotifications = async (req, res) => {
  try {
    const { utilisateurId } = req.params;

    const notifications = await Notification.find({ utilisateurId })
      .populate('utilisateurId', 'nom prenom')
      .sort({ date: -1 }); // Trier par date, de la plus récente à la plus ancienne

    if (notifications.length === 0) {
      return res.status(404).json({ message: 'Aucune notification trouvée pour cet utilisateur' });
    }

    res.status(200).json({
      message: 'Notifications récupérées avec succès',
      notifications,
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des notifications', error: error.message });
  }
};

// Récupérer toutes les notifications
export const getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('utilisateurId', 'nom prenom')  // Peupler utilisateurId avec le nom et prénom
      .sort({ date: -1 });  // Trier par date de manière décroissante

    if (notifications.length === 0) {
      return res.status(404).json({ message: 'Aucune notification trouvée.' });
    }

    res.status(200).json({
      message: 'Toutes les notifications récupérées avec succès.',
      notifications,
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des notifications', error: error.message });
  }
};

// Marquer une notification comme lue
export const marquerCommeLue = async (req, res) => {
  try {
    const { notificationId } = req.params;

    const notification = await Notification.findById(notificationId);
    if (!notification) {
      return res.status(404).json({ message: 'Notification non trouvée' });
    }

    notification.lu = true;
    await notification.save();

    res.status(200).json({
      message: 'Notification marquée comme lue avec succès',
      notification,
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la mise à jour de la notification', error: error.message });
  }
};
// Récupérer les notifications du user connecté
export const getMesNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ utilisateurId: req.user.id })
      .populate('utilisateurId', 'nom prenom')
      .sort({ date: -1 });

    if (notifications.length === 0) {
      return res.status(404).json({ message: 'Aucune notification trouvée' });
    }

    res.status(200).json({
      message: 'Mes notifications récupérées avec succès',
      notifications,
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération de mes notifications', error: error.message });
  }
};


// Supprimer une notification
export const supprimerNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;

    const notification = await Notification.findByIdAndDelete(notificationId);
    if (!notification) {
      return res.status(404).json({ message: 'Notification non trouvée' });
    }

    res.status(200).json({ message: 'Notification supprimée avec succès' });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la suppression de la notification', error: error.message });
  }
};
