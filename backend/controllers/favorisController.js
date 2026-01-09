import Favoris from '../models/favoris.model.js';
import Utilisateur from '../models/Utilisateur.js';
import Pharmacie from '../models/Pharmacie.model.js';

// Ajouter un favori
export const ajouterFavori = async (req, res) => {
  try {
    const { utilisateurId, pharmacieId } = req.body;

    if (!utilisateurId || !pharmacieId) {
      return res.status(400).json({ message: 'Les champs utilisateurId et pharmacieId sont requis.' });
    }

    const utilisateur = await Utilisateur.findById(utilisateurId);
    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const pharmacie = await Pharmacie.findById(pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ message: 'Pharmacie non trouvée' });
    }

    const nouveauFavori = new Favoris({
      utilisateurId,
      pharmacieId
    });

    await nouveauFavori.save();

    const favoriAvecDetails = await Favoris.findById(nouveauFavori._id)
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse telephone');

    res.status(201).json({ message: 'Pharmacie ajoutée aux favoris avec succès', favori: favoriAvecDetails });
  } catch (error) {
    console.error('Erreur lors de l\'ajout du favori:', error.message);
    res.status(500).json({ message: 'Erreur lors de l\'ajout du favori', error: error.message });
  }
};

// Récupérer les favoris d'un utilisateur spécifique
export const getFavorisParUtilisateur = async (req, res) => {
  try {
    const { userId } = req.params;

    const favoris = await Favoris.find({ utilisateurId: userId })
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse telephone');

    res.status(200).json({
      message: 'Liste des favoris pour cet utilisateur',
      favoris: favoris
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des favoris:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des favoris', error: error.message });
  }
};

// Récupérer les favoris de l'utilisateur connecté
export const getMesFavoris = async (req, res) => {
  try {
    const favoris = await Favoris.find({ utilisateurId: req.user.id })
      .populate('utilisateurId', 'nom prenom email')
      .populate('pharmacieId', 'nom adresse telephone');

    res.status(200).json({
      message: 'Liste de mes favoris',
      favoris: favoris
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de mes favoris:', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération de mes favoris', error: error.message });
  }
};

// Supprimer un favori
export const supprimerFavori = async (req, res) => {
  try {
    const { favorisId } = req.params;

    if (!favorisId) {
      return res.status(400).json({ message: 'favorisId est requis.' });
    }

    const favori = await Favoris.findByIdAndDelete(favorisId);

    if (!favori) {
      return res.status(404).json({ message: 'Favori non trouvé.' });
    }

    res.status(200).json({ message: 'Favori supprimé avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression du favori:', error.message);
    res.status(500).json({ message: 'Erreur lors de la suppression du favori', error: error.message });
  }
};
