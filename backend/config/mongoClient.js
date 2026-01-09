import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

// Récupérer l'URI MongoDB depuis les variables d'environnement
const mongoURI = process.env.MONGODB_URI;

// Vérifier que l'URI MongoDB est définie
if (!mongoURI) {
  throw new Error('MONGODB_URI doit être définie dans le fichier .env');
}

// Options de connexion recommandées
const connectOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
};

// Fonction de connexion à la base de données
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI, connectOptions);
    console.log('Connexion à MongoDB réussie ✅');
  } catch (error) {
    console.error('Échec de la connexion à MongoDB ❌', error);
    // Quitter le processus en cas d'échec de connexion
    process.exit(1);
  }
};

// Gestion des événements de connexion
mongoose.connection.on('disconnected', () => {
  console.log('Déconnexion de MongoDB');
});

mongoose.connection.on('error', (error) => {
  console.error('Erreur de connexion MongoDB', error);
});

export { connectDB, mongoose };