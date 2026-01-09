// routes/userRoutes.js
import express from 'express';
import userController from '../controllers/userController.js';
import { auth, checkRole } from '../middleware/auth.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Utilisateurs
 *   description: Gestion des utilisateurs (inscription, connexion, profil, etc.)
 */

/**
 * @swagger
 * /api/utilisateurs/inscription:
 *   post:
 *     summary: Inscrire un nouvel utilisateur
 *     tags: [Utilisateurs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               prenom:
 *                 type: string
 *               email:
 *                 type: string
 *               telephone:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *               role:
 *                 type: string
 *     responses:
 *       201:
 *         description: Utilisateur inscrit avec succès
 */
router.post('/inscription', userController.inscription);

/**
 * @swagger
 * /api/utilisateurs/connexion:
 *   post:
 *     summary: Connecter un utilisateur
 *     tags: [Utilisateurs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               telephone:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *     responses:
 *       200:
 *         description: Connexion réussie
 */
router.post('/connexion', userController.connexion);

/**
 * @swagger
 * /api/utilisateurs/profil:
 *   get:
 *     summary: Obtenir le profil de l'utilisateur connecté
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil de l'utilisateur
 */
router.get('/profil', auth, userController.getProfil);

/**
 * @swagger
 * /api/utilisateurs/profil:
 *   put:
 *     summary: Modifier le profil de l'utilisateur connecté
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               prenom:
 *                 type: string
 *               telephone:
 *                 type: string
 *               email:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profil modifié
 */
router.put('/profil', auth, userController.modifierProfil);

/**
 * @swagger
 * /api/utilisateurs/all:
 *   get:
 *     summary: Obtenir tous les utilisateurs (admin seulement)
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste de tous les utilisateurs
 */
router.get('/all', auth, checkRole(['ADMIN']), userController.getAllUtilisateurs);

/**
 * @swagger
 * /api/utilisateurs/{id}:
 *   get:
 *     summary: Obtenir un utilisateur par ID (admin seulement)
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de l'utilisateur
 *     responses:
 *       200:
 *         description: Détails de l'utilisateur
 */
router.get('/:id', auth, checkRole(['ADMIN']), userController.getUtilisateurById);

/**
 * @swagger
 * /api/utilisateurs/{id}:
 *   delete:
 *     summary: Supprimer un utilisateur par ID (admin seulement)
 *     tags: [Utilisateurs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID de l'utilisateur
 *     responses:
 *       200:
 *         description: Utilisateur supprimé
 */
router.delete('/:id', auth, checkRole(['ADMIN']), userController.supprimerUtilisateur);

export default router;
