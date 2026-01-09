import express from 'express'; 
import { 
  ajouterFavori, 
  getFavorisParUtilisateur, 
  supprimerFavori, 
  getMesFavoris 
} from '../controllers/favorisController.js'; 
import { auth } from '../middleware/auth.js'; // Middleware pour la vérification de l'utilisateur

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Favoris
 *     description: Gestion des favoris des utilisateurs
 */

/**
 * @swagger
 * /api/favoris/ajouter:
 *   post:
 *     tags: [Favoris]
 *     summary: Ajouter un favori
 *     description: Ajoute un favori à un utilisateur.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               utilisateurId:
 *                 type: string
 *               pharmacieId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Favori ajouté avec succès.
 *       400:
 *         description: Données manquantes ou invalides.
 */
router.post('/ajouter', ajouterFavori);

/**
 * @swagger
 * /api/favoris/mes-favoris:
 *   get:
 *     tags: [Favoris]
 *     summary: Obtenir mes favoris
 *     description: Récupère tous mes favoris (utilisateur connecté).
 *     responses:
 *       200:
 *         description: Liste de mes favoris récupérée avec succès.
 *       404:
 *         description: Aucun favori trouvé pour cet utilisateur.
 */
router.get('/mes-favoris', auth, getMesFavoris);

/**
 * @swagger
 * /api/favoris/{userId}:
 *   get:
 *     tags: [Favoris]
 *     summary: Obtenir les favoris d'un utilisateur spécifique
 *     description: Récupère tous les favoris d'un utilisateur.
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         description: ID de l'utilisateur pour lequel les favoris sont récupérés.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Favoris récupérés avec succès.
 *       404:
 *         description: Aucun favori trouvé pour cet utilisateur.
 */
router.get('/:userId', getFavorisParUtilisateur);

/**
 * @swagger
 * /api/favoris/{favorisId}:
 *   delete:
 *     tags: [Favoris]
 *     summary: Supprimer un favori
 *     description: Supprime un favori spécifique pour un utilisateur.
 *     parameters:
 *       - in: path
 *         name: favorisId
 *         required: true
 *         description: ID du favori à supprimer.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Favori supprimé avec succès.
 *       404:
 *         description: Favori non trouvé.
 */
router.delete('/:favorisId', supprimerFavori);

export default router;
