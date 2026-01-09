import Utilisateur from '../models/Utilisateur.js';

export const creerUtilisateur = async (req, res) => {
  try {
    const { email, telephone, nom, prenom, motDePasse, role } = req.body;

    // Vérification si l'email existe déjà
    const utilisateurExistantEmail = await Utilisateur.findOne({ email });
    if (utilisateurExistantEmail) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // Vérification si le téléphone existe déjà
    const utilisateurExistantTelephone = await Utilisateur.findOne({ telephone });
    if (utilisateurExistantTelephone) {
      return res.status(400).json({ message: 'Ce numéro de téléphone est déjà utilisé' });
    }

    // Création de l'utilisateur si les validations sont passées
    const nouvelUtilisateur = new Utilisateur({
      email,
      telephone,
      nom,
      prenom,
      motDePasse,
      role
    });

    await nouvelUtilisateur.save();
    res.status(201).json({ message: 'Utilisateur créé avec succès', utilisateur: nouvelUtilisateur });
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la création de l\'utilisateur', error: err.message });
  }
};
