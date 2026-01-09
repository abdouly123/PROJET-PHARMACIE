import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Pharmacien from '../models/pharmacien.model.js';
import Pharmacie from '../models/Pharmacie.model.js';
import Utilisateur from '../models/Utilisateur.js';

// 🔐 Inscription du pharmacien
export const inscrirePharmacien = async (req, res) => {
  try {
    const { nom, email, motDePasse, telephone, pharmacieId } = req.body;

    const utilisateurExistant = await Utilisateur.findOne({ email });
    if (utilisateurExistant) {
      return res.status(400).json({ message: 'Un utilisateur avec cet email existe déjà.' });
    }

    const hash = await bcrypt.hash(motDePasse, 10);
    const nouveauPharmacien = await Pharmacien.create({
      nom,
      email,
      motDePasse: hash,
      telephone,
      pharmacieId,
      role: 'pharmacien'
    });

    const token = jwt.sign({ id: nouveauPharmacien._id, role: 'pharmacien' }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(201).json({ message: 'Pharmacien inscrit avec succès', token });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de l’inscription', error: error.message });
  }
};

// 🔐 Connexion du pharmacien
export const loginPharmacien = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    const pharmacien = await Pharmacien.findOne({ email });

    if (!pharmacien) {
      return res.status(404).json({ message: 'Pharmacien introuvable' });
    }

    const passwordMatch = await bcrypt.compare(motDePasse, pharmacien.motDePasse);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    const token = jwt.sign({ id: pharmacien._id, role: 'pharmacien' }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    });

    res.status(200).json({ message: 'Connexion réussie', token });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la connexion', error: error.message });
  }
};

// 👨‍⚕️ Obtenir la pharmacie du pharmacien connecté
export const getMaPharmacie = async (req, res) => {
  try {
    const pharmacien = await Pharmacien.findById(req.user.id);
    if (!pharmacien) {
      return res.status(404).json({ message: 'Pharmacien non trouvé' });
    }

    const pharmacie = await Pharmacie.findById(pharmacien.pharmacieId);
    if (!pharmacie) {
      return res.status(404).json({ message: 'Pharmacie non trouvée' });
    }

    res.status(200).json({ pharmacie });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération de la pharmacie', error: error.message });
  }
};

// 🕐 Modifier les horaires
export const modifierHoraires = async (req, res) => {
  try {
    const { horaires } = req.body;

    const pharmacien = await Pharmacien.findById(req.user.id);
    const pharmacie = await Pharmacie.findById(pharmacien.pharmacieId);

    if (!horaires || typeof horaires !== 'object') {
      return res.status(400).json({ message: 'Les horaires sont requis au bon format.' });
    }

    pharmacie.horaires = horaires;
    await pharmacie.save();

    res.status(200).json({ message: 'Horaires mis à jour', horaires });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour des horaires', error: error.message });
  }
};

// 🔁 Changer le statut (ouvert/fermé)
export const changerStatut = async (req, res) => {
  try {
    const { statut } = req.body;

    const pharmacien = await Pharmacien.findById(req.user.id);
    const pharmacie = await Pharmacie.findById(pharmacien.pharmacieId);

    pharmacie.ouvert = statut === 'ouvert';
    await pharmacie.save();

    res.status(200).json({ message: 'Statut mis à jour', statut });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la modification du statut', error: error.message });
  }
};

// 📦 Importer un inventaire (à améliorer avec CSV/JSON ou multer)
export const importerInventaire = async (req, res) => {
  try {
    res.status(200).json({ message: 'Fonction d’importation à implémenter (CSV ou JSON)' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de l’importation', error: error.message });
  }
};

// 💊 Mettre à jour les médicaments
export const mettreAJourMedicaments = async (req, res) => {
  try {
    const { medicaments } = req.body;

    const pharmacien = await Pharmacien.findById(req.user.id);
    const pharmacie = await Pharmacie.findById(pharmacien.pharmacieId);

    pharmacie.medicaments = medicaments; // pour fusionner au lieu d’écraser, il faut adapter
    await pharmacie.save();

    res.status(200).json({ message: 'Médicaments mis à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour des médicaments', error: error.message });
  }
};
