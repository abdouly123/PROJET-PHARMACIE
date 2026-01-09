import express from 'express';
import { obtenirItineraire } from '../controllers/itineraireController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Itinéraires
 *   description: Navigation vers les pharmacies
 */

/* -------------------------------------------------------------------------- */
/*                        🧭 Itinéraire vers une pharmacie                    */
/* -------------------------------------------------------------------------- */

/**
 * @swagger
 * /api/maps/itineraire/{pharmacieId}:
 *   get:
 *     summary: Obtenir l'itinéraire vers une pharmacie
 *     tags: [Itinéraires]
 *     parameters:
 *       - in: path
 *         name: pharmacieId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la pharmacie
 *     responses:
 *       200:
 *         description: Itinéraire trouvé avec succès
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 distance:
 *                   type: string
 *                   example: "2.3 km"
 *                 duree:
 *                   type: string
 *                   example: "5 minutes"
 *                 instructions:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example: ["Tournez à gauche", "Continuez tout droit"]
 *       404:
 *         description: Pharmacie non trouvée
 *       500:
 *         description: Erreur serveur
 */

router.get('/itineraire/:pharmacieId', obtenirItineraire);

export default router;
