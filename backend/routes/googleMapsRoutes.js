import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config(); // Pour charger les variables d'environnement

const router = express.Router();

/**
 * @swagger
 * /api/maps/directions:
 *   get:
 *     summary: Obtenir l'itinéraire entre deux points
 *     description: Utilise l'API Google Maps pour récupérer un itinéraire entre l'origine et la destination spécifiées.
 *     parameters:
 *       - in: query
 *         name: origin
 *         required: true
 *         description: Point de départ pour l'itinéraire.
 *         schema:
 *           type: string
 *       - in: query
 *         name: destination
 *         required: true
 *         description: Point d'arrivée pour l'itinéraire.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Itinéraire récupéré avec succès.
 *       400:
 *         description: Paramètres manquants.
 *       500:
 *         description: Erreur lors de la récupération de l'itinéraire.
 */
router.get('/directions', async (req, res) => {
  const { origin, destination } = req.query;

  if (!origin || !destination) {
    return res.status(400).json({ message: 'Origin et destination sont requis.' });
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ message: 'Clé API manquante dans .env' });
  }

  try {
    const response = await axios.get('https://maps.googleapis.com/maps/api/directions/json', {
      params: {
        origin,
        destination,
        key: apiKey,
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error('Erreur lors de la requête Google Maps:', error.response?.data || error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération de l’itinéraire.' });
  }
});

export default router;
