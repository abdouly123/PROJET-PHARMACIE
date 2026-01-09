import Joi from 'joi';
import Utilisateur from '../models/Utilisateur.js';  // Assurez-vous d'importer votre modèle d'utilisateur
import Pharmacie from '../models/Pharmacie.model.js'; // Assurez-vous d'importer votre modèle de pharmacie

// Validation des données pour l'inscription d'un utilisateur
const inscriptionValidation = Joi.object({
  nom: Joi.string().min(2).max(50).required().messages({
    'string.base': 'Le nom doit être une chaîne de caractères',
    'string.min': 'Le nom doit contenir au moins 2 caractères',
    'string.max': 'Le nom doit contenir au maximum 50 caractères',
    'any.required': 'Le nom est obligatoire'
  }),
  prenom: Joi.string().min(3).max(50).required().messages({
    'string.base': 'Le prénom doit être une chaîne de caractères',
    'string.min': 'Le prénom doit contenir au moins 3 caractères',
    'string.max': 'Le prénom doit contenir au maximum 50 caractères',
    'any.required': 'Le prénom est obligatoire'
  }),
  email: Joi.string().email().required().messages({
    'string.base': 'L\'email doit être une chaîne de caractères',
    'string.email': 'Veuillez fournir une adresse email valide',
    'any.required': 'L\'email est obligatoire'
  }),
  telephone: Joi.string().pattern(/^\+?\d{9,15}$/).required().messages({
    'string.base': 'Le numéro de téléphone doit être une chaîne de caractères',
    'string.pattern.base': 'Le numéro de téléphone est incorrect',
    'any.required': 'Le numéro de téléphone est obligatoire'
  }),
  motDePasse: Joi.string().min(6).required().messages({
    'string.base': 'Le mot de passe doit être une chaîne de caractères',
    'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
    'any.required': 'Le mot de passe est obligatoire'
  }),
  role: Joi.string().valid('ADMIN', 'PHARMACIEN', 'CLIENT').required().messages({
    'string.base': 'Le rôle doit être une chaîne de caractères',
    'any.only': 'Le rôle doit être l\'un des suivants : ADMIN, PHARMACIEN, CLIENT',
    'any.required': 'Le rôle est obligatoire'
  }),
  pharmacieId: Joi.string().when('role', {
    is: 'PHARMACIEN',
    then: Joi.required().messages({
      'any.required': 'L\'ID de la pharmacie est obligatoire pour un pharmacien'
    })
  })
});

// Validation pour vérifier l'unicité du numéro de téléphone (3 personnes ne peuvent pas avoir le même numéro)
const telephoneUniqueValidation = async (telephone, { req }) => {
  const utilisateurExistant = await Utilisateur.findOne({ telephone: telephone });
  if (utilisateurExistant) {
    throw new Error('Ce numéro de téléphone est déjà utilisé par un autre utilisateur');
  }
  return true;
};

// Validation pour modifier le profil d'un utilisateur
const profilValidation = Joi.object({
  nom: Joi.string().min(2).max(50).optional(),
  prenom: Joi.string().min(3).max(50).optional(),
  email: Joi.string().email().optional(),
  telephone: Joi.string().pattern(/^\+?\d{9,15}$/).optional().custom(telephoneUniqueValidation, 'Téléphone unique'),
  motDePasse: Joi.string().min(6).optional(),
});

// Validation pour la connexion
const connexionValidation = Joi.object({
  email: Joi.string().email().required().messages({
    'string.base': 'L\'email doit être une chaîne de caractères',
    'string.email': 'Veuillez fournir une adresse email valide',
    'any.required': 'L\'email est obligatoire'
  }),
  motDePasse: Joi.string().min(6).required().messages({
    'string.base': 'Le mot de passe doit être une chaîne de caractères',
    'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
    'any.required': 'Le mot de passe est obligatoire'
  })
});

// Validation pour vérifier que l'ID de la pharmacie est valide si le rôle est pharmacien
const pharmacieExistanteValidation = async (pharmacieId, { req }) => {
  const pharmacie = await Pharmacie.findById(pharmacieId);
  if (!pharmacie) {
    throw new Error('Cette pharmacie n\'existe pas');
  }
  return true;
};

// Fonction pour valider les données d'inscription
const validateInscription = (data) => {
  return inscriptionValidation.validate(data, { abortEarly: false });
};

// Fonction pour valider les données de connexion
const validateConnexion = (data) => {
  return connexionValidation.validate(data, { abortEarly: false });
};

// Fonction pour valider les données de modification de profil
const validateProfil = (data) => {
  return profilValidation.validate(data, { abortEarly: false });
};

export { validateInscription, validateConnexion, validateProfil };
