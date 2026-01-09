import express from 'express';
import {
  enregistrerRecherche,
  obtenirHistorique,
  modifierRecherche,
  supprimerRecherche,
  obtenirToutesLesRecherches,
} from '../controllers/historiqueRechercheController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Historique de Recherches
 *     description: Gestion de l’historique des recherches de médicaments ou de pharmacies
 */

/* -------------------------------------------------------------------------- */
/*                      🔎 Gestion Historique de Recherche                   */
/* -------------------------------------------------------------------------- */

/**
 * @swagger
 * /api/historique:
 *   post:
 *     summary: Enregistrer une nouvelle recherche
 *     tags: [Historique de Recherches]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               terme:
 *                 type: string
 *                 example: "Paracétamol"
 *               utilisateurId:
 *                 type: string
 *                 example: "642cf5c...abc"
 *     responses:
 *       201:
 *         description: Recherche enregistrée avec succès
 *       400:
 *         description: Données invalides
 */
router.post('/', enregistrerRecherche);

/**
 * @swagger
 * /api/historique/{utilisateurId}:
 *   get:
 *     summary: Récupérer l'historique d'un utilisateur spécifique
 *     tags: [Historique de Recherches]
 *     parameters:
 *       - in: path
 *         name: utilisateurId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'utilisateur
 *     responses:
 *       200:
 *         description: Liste des recherches de l'utilisateur
 *       404:
 *         description: Utilisateur non trouvé
 */
router.get('/:utilisateurId', obtenirHistorique);

/**
 * @swagger
 * /api/historique/{rechercheId}:
 *   put:
 *     summary: Modifier une recherche existante
 *     tags: [Historique de Recherches]
 *     parameters:
 *       - in: path
 *         name: rechercheId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la recherche à modifier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               terme:
 *                 type: string
 *                 example: "Amoxicilline"
 *     responses:
 *       200:
 *         description: Recherche mise à jour avec succès
 *       404:
 *         description: Recherche non trouvée
 */
router.put('/:rechercheId', modifierRecherche);

/**
 * @swagger
 * /api/historique/{rechercheId}:
 *   delete:
 *     summary: Supprimer une recherche
 *     tags: [Historique de Recherches]
 *     parameters:
 *       - in: path
 *         name: rechercheId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la recherche à supprimer
 *     responses:
 *       200:
 *         description: Recherche supprimée avec succès
 *       404:
 *         description: Recherche non trouvée
 */
router.delete('/:rechercheId', supprimerRecherche);

/**
 * @swagger
 * /api/historique:
 *   get:
 *     summary: Récupérer tout l'historique de recherches
 *     tags: [Historique de Recherches]
 *     responses:
 *       200:
 *         description: Liste complète de toutes les recherches
 */
router.get('/', obtenirToutesLesRecherches);

export default router;
