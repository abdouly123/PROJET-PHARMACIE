import HistoriqueRecherche from '../models/historiqueRecherche.model.js';
import Utilisateur from '../models/Utilisateur.js'; // Importer le modèle utilisateur

// Enregistrer une recherche
export const enregistrerRecherche = async (req, res) => {
  try {
    const { utilisateurId, recherche } = req.body;

    const nouvelleRecherche = new HistoriqueRecherche({
      utilisateur: utilisateurId,
      recherche
    });

    await nouvelleRecherche.save();

    res.status(201).json({ message: 'Recherche enregistrée avec succès.' });
  } catch (error) {
    console.error('Erreur lors de l\'enregistrement de la recherche :', error);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// Obtenir l'historique d'un utilisateur (avec nom)
export const obtenirHistorique = async (req, res) => {
  try {
    const { utilisateurId } = req.params;

    // Récupérer l'utilisateur pour avoir son nom
    const utilisateur = await Utilisateur.findById(utilisateurId);
    if (!utilisateur) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }

    const historique = await HistoriqueRecherche.find({ utilisateur: utilisateurId }).sort({ date: -1 });

    res.status(200).json({
      message: `Voici les recherches de l'utilisateur ${utilisateur.nom}`,
      recherches: historique
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'historique :', error);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};

// Modifier une recherche
export const modifierRecherche = async (req, res) => {
  try {
    const { rechercheId } = req.params;
    const { recherche } = req.body;

    const rechercheExistante = await HistoriqueRecherche.findById(rechercheId);
    if (!rechercheExistante) {
      return res.status(404).json({ message: 'Recherche non trouvée.' });
    }

    rechercheExistante.recherche = recherche;
    await rechercheExistante.save();

    res.status(200).json({ message: 'Recherche modifiée avec succès.' });
  } catch (error) {
    console.error('Erreur lors de la modification de la recherche :', error);
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};
// Obtenir toutes les recherches de tous les utilisateurs (avec leur nom)
export const obtenirToutesLesRecherches = async (req, res) => {
    try {
      const recherches = await HistoriqueRecherche.find()
        .populate('utilisateur', 'nom') // => remplir le champ utilisateur, mais ne ramener que son nom
        .sort({ date: -1 }); // trie par date décroissante
  
      res.status(200).json({
        message: 'Voici toutes les recherches des utilisateurs.',
        recherches
      });
    } catch (error) {
      console.error('Erreur lors de la récupération des recherches :', error);
      res.status(500).json({ message: 'Erreur serveur.' });
    }
  };
  

// Supprimer une recherche
export const supprimerRecherche = async (req, res) => {
    try {
      const { rechercheId } = req.params;
  
      const rechercheExistante = await HistoriqueRecherche.findById(rechercheId);
  
      if (!rechercheExistante) {
        return res.status(404).json({ message: 'Recherche non trouvée.' });
      }
  
      await rechercheExistante.deleteOne(); // <-- ici la correction
  
      res.status(200).json({ message: 'Recherche supprimée avec succès.' });
    } catch (error) {
      console.error('Erreur lors de la suppression de la recherche :', error);
      res.status(500).json({ message: 'Erreur serveur.' });
    }
  };
  