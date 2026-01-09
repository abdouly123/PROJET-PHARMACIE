import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Swagger imports
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

// Importation des routes
import userRoutes from './routes/userRoutes.js';
import pharmacieRoutes from './routes/pharmacieRoutes.js';
import mapsRoutes from './routes/googleMapsRoutes.js';
import clientRoutes from './routes/clientRoutes.js';
import medicamentRoutes from './routes/medicamentRoutes.js';
import avisRoutes from './routes/avisRoutes.js';
import favorisRoutes from './routes/favorisRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import itineraireRoutes from './routes/itineraireRoutes.js';
import historiqueRechercheRoutes from './routes/historiqueRechercheRoutes.js';
import pharmacienRoutes from './routes/pharmacienRoutes.js'; // <-- Ajout

// Connexion MongoDB
import { connectDB } from './config/mongoClient.js';

// Configuration des variables d'environnement
dotenv.config();

// Création de l'application Express
const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connexion à MongoDB
connectDB();

// Swagger documentation route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  swaggerOptions: {
    docExpansion: 'none',
    defaultModelsExpandDepth: -1,
    tagsSorter: 'manual',
    operationsSorter: 'alpha',
  },
  customCss: `
    .swagger-ui .topbar { display: none }
    .swagger-ui .info { margin-bottom: 20px }
    .swagger-ui .scheme-container { display: none }
  `,
}));

// Routes
app.use('/api/utilisateurs', userRoutes);
app.use('/api/pharmacies', pharmacieRoutes);
app.use('/api/maps', mapsRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/medicaments', medicamentRoutes);
app.use('/api/avis', avisRoutes);
app.use('/api/favoris', favorisRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/itineraire', itineraireRoutes);
app.use('/api/historique', historiqueRechercheRoutes);
app.use('/api/pharmaciens', pharmacienRoutes);

// Route de base
app.get('/', (req, res) => {
  res.send('API fonctionnelle ✅');
});

// Gestion des routes non trouvées
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée ❌' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`✅ Serveur en cours d'exécution sur http://localhost:${PORT}`);
  console.log(`📚 Documentation Swagger sur http://localhost:${PORT}/api-docs`);
});

export default app;
