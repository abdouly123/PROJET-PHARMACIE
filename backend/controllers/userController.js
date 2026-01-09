import Utilisateur from '../models/Utilisateur.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { validateInscription, validateProfil } from '../middleware/validation.js';

const userController = {
  // Inscription
  inscription: async (req, res) => {
    const { error } = validateInscription(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    try {
      const { nom, prenom, email, telephone, motDePasse, role } = req.body;

      const utilisateurExistant = await Utilisateur.findOne({ email });
      if (utilisateurExistant) {
        return res.status(400).json({ message: 'Un utilisateur avec cet email existe déjà' });
      }

      const utilisateurTelephone = await Utilisateur.findOne({ telephone });
      if (utilisateurTelephone) {
        return res.status(400).json({ message: 'Ce numéro est déjà utilisé' });
      }

      const salt = await bcrypt.genSalt(10);
      const motDePasseHashe = await bcrypt.hash(motDePasse, salt);

      const nouvelUtilisateur = new Utilisateur({
        nom,
        prenom,
        email,
        telephone,
        motDePasse: motDePasseHashe,
        role
      });

      await nouvelUtilisateur.save();

      const token = jwt.sign(
        { id: nouvelUtilisateur._id, role: nouvelUtilisateur.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(201).json({
        message: 'Utilisateur créé avec succès',
        token,
        utilisateur: {
          id: nouvelUtilisateur._id,
          nom,
          prenom,
          email,
          telephone,
          role
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de l\'inscription', error: error.message });
    }
  },

  // Connexion
  connexion: async (req, res) => {
    try {
      const { email, motDePasse } = req.body;

      const utilisateur = await Utilisateur.findOne({ email });
      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      const motDePasseValide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
      if (!motDePasseValide) {
        return res.status(401).json({ message: 'Mot de passe incorrect' });
      }

      const token = jwt.sign(
        { id: utilisateur._id, role: utilisateur.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(200).json({
        message: 'Connexion réussie',
        token,
        utilisateur: {
          id: utilisateur._id,
          nom: utilisateur.nom,
          prenom: utilisateur.prenom,
          email: utilisateur.email,
          telephone: utilisateur.telephone,
          role: utilisateur.role
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la connexion', error: error.message });
    }
  },

  // Récupération du profil
  getProfil: async (req, res) => {
    try {
      const utilisateur = await Utilisateur.findById(req.utilisateur.id).select('-motDePasse');
      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      res.status(200).json({ utilisateur });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la récupération du profil', error: error.message });
    }
  },

  // Modification du profil
  modifierProfil: async (req, res) => {
    const { error } = validateProfil(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    try {
      const { nom, prenom, telephone, motDePasse } = req.body;
      const miseAJour = {};

      if (nom) miseAJour.nom = nom;
      if (prenom) miseAJour.prenom = prenom;
      if (telephone) miseAJour.telephone = telephone;

      if (motDePasse) {
        const salt = await bcrypt.genSalt(10);
        miseAJour.motDePasse = await bcrypt.hash(motDePasse, salt);
      }

      const utilisateur = await Utilisateur.findByIdAndUpdate(
        req.utilisateur.id,
        { $set: miseAJour },
        { new: true }
      ).select('-motDePasse');

      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      res.status(200).json({ message: 'Profil mis à jour avec succès', utilisateur });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la modification', error: error.message });
    }
  },

  // Récupération de tous les utilisateurs (admin)
  getAllUtilisateurs: async (req, res) => {
    try {
      const utilisateurs = await Utilisateur.find().select('-motDePasse');
      res.status(200).json({ utilisateurs });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la récupération', error: error.message });
    }
  },

  // Récupération d’un utilisateur par ID (admin)
  getUtilisateurById: async (req, res) => {
    try {
      const utilisateur = await Utilisateur.findById(req.params.id).select('-motDePasse');
      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      res.status(200).json({ utilisateur });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la récupération', error: error.message });
    }
  },

  // Suppression d’un utilisateur (admin)
  supprimerUtilisateur: async (req, res) => {
    try {
      const utilisateur = await Utilisateur.findByIdAndDelete(req.params.id);
      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur lors de la suppression', error: error.message });
    }
  }
};

export default userController;
