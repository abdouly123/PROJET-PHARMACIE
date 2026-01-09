import express from 'express';
import { 
  getClientById, 
  rechercherPharmacies, 
  activerModeUrgence 
} from '../controllers/clientController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Clients
 *   description: Gestion des clients
 */

/**
 * @swagger
 * /api/clients/{id}:
 *   get:
 *     tags:
 *       - Clients
 *     summary: Obtenir un client par son ID
 *     description: Récupère les informations d'un client spécifique.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID du client à récupérer.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Client récupéré avec succès.
 *       404:
 *         description: Client non trouvé.
 */
router.get('/:id', getClientById);

/**
 * @swagger
 * /api/clients/{id}/pharmacies:
 *   get:
 *     tags:
 *       - Clients
 *     summary: Rechercher les pharmacies d'un client
 *     description: Récupère les pharmacies correspondant aux critères d'un client spécifique.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID du client pour rechercher ses pharmacies.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pharmacies récupérées avec succès.
 *       404:
 *         description: Aucun résultat trouvé.
 */
router.get('/:id/pharmacies', rechercherPharmacies);

/**
 * @swagger
 * /api/clients/{id}/mode-urgence:
 *   post:
 *     tags:
 *       - Clients
 *     summary: Activer le mode urgence pour un client
 *     description: Active le mode urgence pour un client spécifique.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID du client pour activer le mode urgence.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mode urgence activé avec succès.
 *       400:
 *         description: Erreur dans l'activation du mode urgence.
 */
router.post('/:id/mode-urgence', activerModeUrgence);

export default router;
