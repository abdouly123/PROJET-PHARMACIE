import Medicament from '../models/Medicament.model.js';

// Ajouter un médicament
export const createMedicament = async (req, res) => {
  const { nomCommercial, dci, classeTherapeutique, prescriptionObligatoire } = req.body;

  try {
    const nouveauMedicament = new Medicament({
      nomCommercial,
      dci,
      classeTherapeutique,
      prescriptionObligatoire
    });

    await nouveauMedicament.save();
    res.status(201).json({ message: `Le médicament "${nomCommercial}" a été ajouté avec succès 😊`, medicament: nouveauMedicament });
  } catch (err) {
    res.status(400).json({ message: "Oups, il y a eu un problème lors de l'ajout de ce médicament 😓", error: err.message });
  }
};

// Récupérer tous les médicaments
export const getAllMedicaments = async (req, res) => {
  try {
    const medicaments = await Medicament.find();
    if (medicaments.length === 0) {
      return res.status(200).json({ message: "Aucun médicament n'a été trouvé pour le moment. 😌" });
    }
    res.status(200).json({ message: "Voici la liste des médicaments disponibles 🏥", medicaments });
  } catch (err) {
    res.status(500).json({ message: "Désolé, un problème est survenu avec la récupération des médicaments 😔", error: err.message });
  }
};

// Modifier un médicament
export const updateMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!medicament) {
      return res.status(404).json({ message: "Oups, ce médicament est introuvable 🧐" });
    }
    res.status(200).json({ message: `Le médicament "${medicament.nomCommercial}" a été mis à jour avec succès ✏️`, medicament });
  } catch (err) {
    res.status(500).json({ message: "Désolé, il y a eu un problème lors de la modification du médicament 😞", error: err.message });
  }
};

// Supprimer un médicament
export const deleteMedicament = async (req, res) => {
  try {
    const medicament = await Medicament.findByIdAndDelete(req.params.id);
    if (!medicament) {
      return res.status(404).json({ message: "Désolé, ce médicament est introuvable 🧐" });
    }
    res.status(200).json({ message: `Le médicament "${medicament.nomCommercial}" a été supprimé avec succès 🗑️` });
  } catch (err) {
    res.status(500).json({ message: "Désolé, il y a eu un problème lors de la suppression du médicament 😔", error: err.message });
  }
};

// Rechercher un médicament par son nom
export const rechercherMedicamentParNom = async (req, res) => {
  try {
    const medicament = await Medicament.findOne({ nomCommercial: req.params.nom });
    if (!medicament) {
      return res.status(404).json({ message: `Oups, le médicament "${req.params.nom}" n'a pas été trouvé 🧐` });
    }
    res.status(200).json({ message: `Voici les détails du médicament "${medicament.nomCommercial}" 🏥`, medicament });
  } catch (err) {
    res.status(500).json({ message: "Désolé, un problème est survenu lors de la recherche du médicament 😔", error: err.message });
  }
};
// Voir un médicament par ID
export const getMedicamentById = async (req, res) => {
  try {
    const medicament = await Medicament.findById(req.params.id);
    if (!medicament) {
      return res.status(404).json({ message: 'Médicament non trouvé' });
    }
    res.status(200).json({
      message: `Voici le médicament demandé 🏥`,
      medicament
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};
