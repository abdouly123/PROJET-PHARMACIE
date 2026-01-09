import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Pharmacie Sénégal',
      version: '1.0.0',
      description: 'API pour la gestion des utilisateurs, pharmacies, médicaments, avis, favoris, notifications, itinéraires et historique des recherches.',
      contact: {
        name: 'Support API',
        url: 'http://localhost:5001/api-docs',
        email: 'support@pharmacie.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5001',
        description: 'Serveur de développement',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    tags: [
      { name: 'Utilisateurs', description: 'Gestion des utilisateurs' },
      { name: 'Pharmacien', description: 'Gestion des fonctionnalités du pharmacien' },
      { name: 'Pharmacies', description: 'Gestion des pharmacies' },
      { name: 'Médicaments', description: 'Gestion des médicaments' },
      { name: 'Avis', description: 'Gestion des avis' },
      { name: 'Favoris', description: 'Gestion des favoris' },
      { name: 'Notifications', description: 'Gestion des notifications' },
      { name: 'Itinéraires', description: 'Gestion des itinéraires' },
      { name: 'Historique de Recherches', description: 'Gestion de l’historique des recherches de médicaments ou de pharmacies' },
      { name: 'Maps', description: 'Gestion de la géolocalisation' },
      { name: 'Clients', description: 'Gestion des clients' },
    ],
  },
  apis: ['./routes/*.js'], // Scanner tous les fichiers de routes
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
