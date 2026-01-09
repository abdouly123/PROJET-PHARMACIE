import jwt from 'jsonwebtoken';

// Middleware d'authentification
const auth = (req, res, next) => {
  // Récupérer le token depuis le header d'autorisation
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
  }

  try {
    // Vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Ajouter les informations de l'utilisateur à l'objet requête
    req.utilisateur = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalide', error: error.message });
  }
};

// Middleware pour vérifier le rôle de l'utilisateur
const checkRole = (roles) => {
  return (req, res, next) => {
    // Vérifier si le rôle de l'utilisateur est dans la liste des rôles autorisés
    if (!roles.includes(req.utilisateur.role)) {
      return res.status(403).json({ 
        message: 'Accès refusé. Vous n\'avez pas les permissions nécessaires.' 
      });
    }
    next();
  };
};

// Vous avez deux options pour corriger l'erreur :

// Option 1: Exporter les deux fonctions nommées
export { auth, checkRole };

// Option 2: Exporter un objet contenant les deux middlewares
// export default { auth, checkRole };