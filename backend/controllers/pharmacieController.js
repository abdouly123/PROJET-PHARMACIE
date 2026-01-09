// controllers/pharmacieController.js

import Pharmacie from '../models/Pharmacie.model.js';
import Medicament from '../models/Medicament.model.js';
import Horaires from '../models/horaires.model.js';


// Ajouter une pharmacie
export const ajouterPharmacie = async (req, res) => {
  try {
    // Vérification si l'email existe déjà
    const emailExistant = await Pharmacie.findOne({ email: req.body.email });
    if (emailExistant) {
      return res.status(400).json({ success: false, message: 'Erreur : cet email est déjà utilisé.' });
    }

    // Vérification si le numéro de téléphone existe déjà
    const telephoneExistant = await Pharmacie.findOne({ telephone: req.body.telephone });
    if (telephoneExistant) {
      return res.status(400).json({ success: false, message: 'Erreur : ce numéro de téléphone est déjà utilisé.' });
    }

    // Si tout est ok, création de la pharmacie
    const pharmacie = new Pharmacie(req.body);
    await pharmacie.save();
    res.status(201).json({ success: true, message: 'Pharmacie ajoutée avec succès', pharmacie });

  } catch (error) {
    // Capture d'erreurs autres que celles liées à l'email ou au téléphone
    res.status(400).json({ success: false, message: error.message });
  }
};

// Récupérer toutes les pharmacies
export const getAllPharmacies = async (req, res) => {
  try {
    const pharmacies = await Pharmacie.find().populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });
    res.json({ success: true, pharmacies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Récupérer une pharmacie par ID
export const getPharmacieById = async (req, res) => {
  try {
    const pharmacie = await Pharmacie.findById(req.params.id).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    res.json({ success: true, pharmacie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Modifier une pharmacie
export const modifierPharmacie = async (req, res) => {
  try {
    const pharmacie = await Pharmacie.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    res.json({ success: true, message: 'Pharmacie mise à jour avec succès', pharmacie });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Supprimer une pharmacie
export const supprimerPharmacie = async (req, res) => {
  try {
    const pharmacie = await Pharmacie.findByIdAndDelete(req.params.id);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    res.json({ success: true, message: 'Pharmacie supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Ajouter un médicament existant à une pharmacie
export const ajouterMedicamentExistantAPharmacie = async (req, res) => {
  const { pharmacieId, medicamentId, quantite } = req.body;

  try {
    const pharmacie = await Pharmacie.findById(pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: "Pharmacie non trouvée" });
    }

    const medicament = await Medicament.findById(medicamentId);
    if (!medicament) {
      return res.status(404).json({ success: false, message: "Médicament non trouvé" });
    }

    const existant = pharmacie.medicaments.find(m => m.medicamentId.toString() === medicamentId);
    if (existant) {
      existant.quantite += quantite;
    } else {
      pharmacie.medicaments.push({ medicamentId, quantite });
    }

    await pharmacie.save({ validateBeforeSave: false });

    const pharmacieAvecInfos = await Pharmacie.findById(pharmacieId).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });

    res.status(200).json({
      success: true,
      message: "Médicament ajouté à la pharmacie",
      pharmacie: pharmacieAvecInfos
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur", error: error.message });
  }
};

// Modifier la quantité d'un médicament dans une pharmacie
export const modifierMedicamentDansPharmacie = async (req, res) => {
  const { pharmacieId, medicamentId } = req.params;
  const { quantite } = req.body;

  try {
    const pharmacie = await Pharmacie.findById(pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }

    const medicament = pharmacie.medicaments.find(m => m.medicamentId.toString() === medicamentId);
    if (!medicament) {
      return res.status(404).json({ success: false, message: 'Médicament non trouvé dans la pharmacie' });
    }

    medicament.quantite = quantite;

    await pharmacie.save({ validateBeforeSave: false });

    const pharmacieAvecInfos = await Pharmacie.findById(pharmacieId).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });

    res.json({ success: true, message: 'Quantité de médicament mise à jour', pharmacie: pharmacieAvecInfos });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Supprimer un médicament d'une pharmacie
export const supprimerMedicamentDePharmacie = async (req, res) => {
  const { pharmacieId, medicamentId } = req.params;
  try {
    const pharmacie = await Pharmacie.findById(pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    pharmacie.medicaments = pharmacie.medicaments.filter(m => m.medicamentId.toString() !== medicamentId);
    await pharmacie.save({ validateBeforeSave: false });

    const pharmacieAvecInfos = await Pharmacie.findById(pharmacieId).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });

    res.json({ success: true, message: 'Médicament supprimé de la pharmacie', pharmacie: pharmacieAvecInfos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Rechercher pharmacies par nom de médicament
// Rechercher les pharmacies qui ont un médicament donné
export const rechercherPharmaciesParMedicament = async (req, res) => {
  try {
    const { nom } = req.params;

    if (!nom) {
      return res.status(400).json({
        success: false,
        message: "Le nom du médicament est requis."
      });
    }

    // Chercher le médicament par son nom commercial ou DCI
    const medicament = await Medicament.findOne({
      $or: [
        { nomCommercial: { $regex: nom, $options: 'i' } },
        { dci: { $regex: nom, $options: 'i' } }
      ]
    });

    if (!medicament) {
      return res.status(404).json({
        success: false,
        message: `Aucun médicament trouvé avec le nom : ${nom}`
      });
    }

    // Trouver toutes les pharmacies qui ont ce médicament
    const pharmacies = await Pharmacie.find({
      'medicaments.medicamentId': medicament._id
    }).populate('medicaments.medicamentId');

    if (!pharmacies || pharmacies.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Aucune pharmacie ne possède actuellement le médicament : ${nom}`
      });
    }

    // Formater les données proprement
    const pharmaciesAvecMedicaments = pharmacies.map(pharmacie => {
      const medicamentsFiltres = pharmacie.medicaments
        .filter(m => m.medicamentId && m.medicamentId._id.toString() === medicament._id.toString())
        .map(m => ({
          quantite: m.quantite,
          medicamentDetails: {
            _id: m.medicamentId._id,
            nomCommercial: m.medicamentId.nomCommercial,
            dci: m.medicamentId.dci,
            classeTherapeutique: m.medicamentId.classeTherapeutique,
            prescriptionRequise: m.medicamentId.prescriptionRequise,
          }
        }));

      return {
        _id: pharmacie._id,
        nom: pharmacie.nom,
        adresse: pharmacie.adresse,
        ville: pharmacie.ville,
        region: pharmacie.region,
        telephone: pharmacie.telephone,
        email: pharmacie.email,
        ouvert: pharmacie.ouvert,
        coordonneesGPS: pharmacie.coordonneesGPS,
        horaires: pharmacie.horaires,
        medicaments: medicamentsFiltres
      };
    });

    // Répondre
    res.status(200).json({
      success: true,
      message: `Pharmacies ayant le médicament : ${nom}`,
      data: pharmaciesAvecMedicaments
    });

  } catch (error) {
    console.error('Erreur lors de la recherche de pharmacies par médicament:', error);
    res.status(500).json({
      success: false,
      message: "Erreur interne du serveur",
      error: error.message
    });
  }
};


// Détails pharmacie
export const detailsPharmacie = async (req, res) => {
  try {
    const pharmacie = await Pharmacie.findById(req.params.id).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });

    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }

    res.json({ success: true, pharmacie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtenir les avis d'une pharmacie
export const getAvisPharmacie = async (req, res) => {
  try {
    const pharmacie = await Pharmacie.findById(req.params.id);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    res.json({ success: true, avis: pharmacie.avis });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Ajouter un avis à une pharmacie
export const ajouterAvis = async (req, res) => {
  const { utilisateurId, note, commentaire } = req.body;
  try {
    const pharmacie = await Pharmacie.findById(req.params.pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ success: false, message: 'Pharmacie non trouvée' });
    }
    pharmacie.avis.push({ utilisateurId, note, commentaire });
    await pharmacie.save({ validateBeforeSave: false });
    res.status(201).json({ success: true, message: 'Avis ajouté', pharmacie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Rechercher pharmacies par leur nom
export const rechercherParNom = async (req, res) => {
  try {
    const { nom } = req.params;
    const pharmacies = await Pharmacie.find({ nom: { $regex: nom, $options: 'i' } });

    if (pharmacies.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Aucune pharmacie trouvée pour le nom : ${nom}`,
      });
    }

    res.json({
      success: true,
      message: `Voici ${pharmacies.length === 1 ? 'la pharmacie' : 'les pharmacies'} trouvée${pharmacies.length === 1 ? '' : 's'} pour le nom : ${nom}`,
      pharmacies,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtenir pharmacies ouvertes
export const pharmaciesOuvertesActuellement = async (req, res) => {
  try {
    const pharmacies = await Pharmacie.find({ ouvert: true });
    
    if (pharmacies.length === 0) {
      return res.json({ success: true, message: 'Aucune pharmacie n\'est ouverte actuellement.' });
    }

    res.json({
      success: true,
      message: 'Voici les pharmacies ouvertes actuellement.',
      pharmacies
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Obtenir pharmacies de garde


export const pharmaciesDeGarde = async (req, res) => {
  try {
    const pharmacies = await Pharmacie.find({ deGarde: true });
    
    if (!pharmacies || pharmacies.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Aucune pharmacie en garde pour le moment.'
      });
    }

    res.json({
      success: true,
      message: 'Pharmacies de garde trouvées',
      pharmacies
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur',
      error: error.message
    });
  }
};

// Rechercher pharmacies par zone géographique
export const rechercherParZone = async (req, res) => {
  try {
    const { zone } = req.params;

    const pharmacies = await Pharmacie.find({
      $or: [
        { quartier: { $regex: zone, $options: 'i' } },
        { ville: { $regex: zone, $options: 'i' } },
        { commune: { $regex: zone, $options: 'i' } },
        { departement: { $regex: zone, $options: 'i' } }
      ]
    }).populate({
      path: 'medicaments.medicamentId',
      select: 'nom dci classeTherapeutique prescription'
    });

    // Si des pharmacies sont trouvées
    if (pharmacies.length > 0) {
      return res.json({
        success: true,
        message: `Pharmacies trouvées dans la zone: ${zone}`,
        pharmacies
      });
    }

    // Si aucune pharmacie n'est trouvée
    return res.status(404).json({
      success: false,
      message: `Aucune pharmacie trouvée pour la zone: ${zone}`,
      pharmacies: []
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
 
//netoyer medoc null
export const nettoyerMedicamentsInvalides = async (req, res) => {
  try {
    const pharmacies = await Pharmacie.find({
      'medicaments.medicamentId': null,
      $or: [
        { "horaires": { $exists: false } },
        { "coordonneesGPS.lat": { $exists: false } },
        { "coordonneesGPS.lng": { $exists: false } },
        { "telephone": { $exists: false } },
        { "email": { $exists: false } }
      ]
    });

    let pharmaciesModifiees = 0;
    let medicamentsSupprimes = 0;

    for (let pharmacie of pharmacies) {
      let medicamentsAConserver = [];

      // Vérifier si les horaires sont corrects avant de traiter la pharmacie
      if (!pharmacie.horaires || typeof pharmacie.horaires !== 'object') {
        continue; // Ignorer cette pharmacie si les horaires sont incorrects
      }

      // Nettoyage des médicaments invalides
      for (let medicament of pharmacie.medicaments) {
        if (medicament.medicamentId !== null) {
          medicamentsAConserver.push(medicament);
        } else {
          medicamentsSupprimes++; // Compter les médicaments invalides supprimés
        }
      }

      // Mise à jour de la pharmacie si des médicaments invalides ont été supprimés
      if (medicamentsAConserver.length !== pharmacie.medicaments.length) {
        pharmacie.medicaments = medicamentsAConserver;
        await pharmacie.save();
        pharmaciesModifiees++; // Incrémenter le nombre de pharmacies modifiées
      }
    }

    res.json({
      success: true,
      message: "Nettoyage terminé",
      details: {
        pharmaciesModifiees,
        medicamentsSupprimes
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors du nettoyage des pharmacies',
      error: error.message
    });
  }
};
