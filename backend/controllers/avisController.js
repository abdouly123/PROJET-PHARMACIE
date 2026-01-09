import AvisUtilisateurs from '../models/avis.model.js';
import Pharmacie from '../models/Pharmacie.model.js';
import Utilisateur from '../models/Utilisateur.js';

// Ajouter un avis
export const ajouterAvis = async (req, res) => {
  try {
    const { utilisateurId, note, commentaire } = req.body;
    const { pharmacieId } = req.params;

    if (!utilisateurId || !pharmacieId || note === undefined) {
      return res.status(400).json({ message: 'Champs requis manquants.' });
    }

    if (note < 1 || note > 5) {
      return res.status(400).json({ message: 'La note doit être entre 1 et 5.' });
    }

    const utilisateur = await Utilisateur.findById(utilisateurId);
    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const pharmacie = await Pharmacie.findById(pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ message: 'Pharmacie non trouvée' });
    }

    const nouvelAvis = new AvisUtilisateurs({
      utilisateurId,
      pharmacieId,
      note,
      commentaire
    });

    await nouvelAvis.save();

    const avisPopule = await AvisUtilisateurs.findById(nouvelAvis._id)
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse');

    res.status(201).json({ message: 'Avis ajouté avec succès', avis: avisPopule });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de l\'ajout de l\'avis', error: error.message });
  }
};

// Récupérer tous les avis d'une pharmacie
export const getAvisPharmacie = async (req, res) => {
  try {
    const { pharmacieId } = req.params;

    const avis = await AvisUtilisateurs.find({ pharmacieId })
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse');

    res.status(200).json({
      message: 'Voici les avis des utilisateurs pour cette pharmacie',
      avis: avis
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des avis', error: error.message });
  }
};

// Récupérer un seul avis
export const getAvis = async (req, res) => {
  try {
    const { avisId } = req.params;

    const avis = await AvisUtilisateurs.findById(avisId)
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse');

    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    res.status(200).json({
      message: "Voici l'avis demandé pour cette pharmacie",
      avis: avis
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: "Erreur lors de la récupération de l'avis", error: error.message });
  }
};

// Supprimer un avis
export const supprimerAvis = async (req, res) => {
  try {
    const { avisId } = req.params;

    const avis = await AvisUtilisateurs.findByIdAndDelete(avisId);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    res.status(200).json({ message: 'Avis supprimé avec succès' });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la suppression de l\'avis', error: error.message });
  }
};

// Récupérer tous les avis des utilisateurs
export const getTousLesAvis = async (req, res) => {
  try {
    // Récupérer tous les avis
    const avis = await AvisUtilisateurs.find()
      .populate('utilisateurId', 'nom prenom email')  // Peupler les informations sur l'utilisateur
      .populate('pharmacieId', 'nom adresse');  // Peupler les informations sur la pharmacie

    // Vérification s'il n'y a pas d'avis
    if (avis.length === 0) {
      return res.status(404).json({ message: 'Aucun avis trouvé' });
    }

    // Retourner tous les avis récupérés
    res.status(200).json({
      message: 'Voici tous les avis des utilisateurs',
      avis: avis
    });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des avis', error: error.message });
  }
};

// Mettre à jour un avis spécifique
export const updateAvis = async (req, res) => {
  try {
    const { avisId } = req.params;
    const { note, commentaire } = req.body;

    // Vérification si la note est valide
    if (note < 1 || note > 5) {
      return res.status(400).json({ message: 'La note doit être entre 1 et 5.' });
    }

    // Recherche de l'avis à mettre à jour
    const avis = await AvisUtilisateurs.findById(avisId);
    if (!avis) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }

    // Mise à jour des champs de l'avis
    if (note !== undefined) {
      avis.note = note;
    }
    if (commentaire !== undefined) {
      avis.commentaire = commentaire;
    }

    // Sauvegarde de l'avis mis à jour
    await avis.save();

    // Renvoyer l'avis mis à jour
    res.status(200).json({ message: 'Avis mis à jour avec succès', avis });
  } catch (error) {
    console.error('Erreur capturée:', error.message);
    res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'avis', error: error.message });
  }
};
