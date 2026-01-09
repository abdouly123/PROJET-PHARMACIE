import express from 'express';
import {
  ajouterAvis,
  getAvisPharmacie,
  getAvis,
  supprimerAvis,
  getTousLesAvis,
  updateAvis
} from '../controllers/avisController.js';

const router = express.Router();

/**
 * @swagger
 * /api/avis/pharmacie/{pharmacieId}:
 *   post:
 *     summary: Ajouter un avis sur une pharmacie
 *     tags: [Avis]
 *     parameters:
 *       - in: path
 *         name: pharmacieId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la pharmacie
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - utilisateurId
 *               - note
 *             properties:
 *               utilisateurId:
 *                 type: string
 *               note:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *               commentaire:
 *                 type: string
 *     responses:
 *       201:
 *         description: Avis ajouté avec succès
 */
router.post('/pharmacie/:pharmacieId', ajouterAvis);

/**
 * @swagger
 * /api/avis/pharmacie/{pharmacieId}:
 *   get:
 *     summary: Obtenir tous les avis d'une pharmacie
 *     tags: [Avis]
 *     parameters:
 *       - in: path
 *         name: pharmacieId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la pharmacie
 *     responses:
 *       200:
 *         description: Liste des avis pour cette pharmacie
 */
router.get('/pharmacie/:pharmacieId', getAvisPharmacie);

/**
 * @swagger
 * /api/avis/{avisId}:
 *   get:
 *     summary: Obtenir un avis spécifique
 *     tags: [Avis]
 *     parameters:
 *       - in: path
 *         name: avisId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Détails de l'avis
 */
router.get('/:avisId', getAvis);

/**
 * @swagger
 * /api/avis/{avisId}:
 *   put:
 *     summary: Modifier un avis
 *     tags: [Avis]
 *     parameters:
 *       - in: path
 *         name: avisId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               note:
 *                 type: number
 *               commentaire:
 *                 type: string
 *     responses:
 *       200:
 *         description: Avis mis à jour
 */
router.put('/:avisId', updateAvis);

/**
 * @swagger
 * /api/avis/{avisId}:
 *   delete:
 *     summary: Supprimer un avis
 *     tags: [Avis]
 *     parameters:
 *       - in: path
 *         name: avisId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Avis supprimé
 */
router.delete('/:avisId', supprimerAvis);

/**
 * @swagger
 * /api/avis:
 *   get:
 *     summary: Obtenir tous les avis
 *     tags: [Avis]
 *     responses:
 *       200:
 *         description: Liste complète des avis
 */
router.get('/', getTousLesAvis);

export default router;
