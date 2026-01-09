import express from 'express';
import { auth } from '../middleware/auth.js';
import {
  inscrirePharmacien,
  loginPharmacien,
  getMaPharmacie,
  modifierHoraires,
  changerStatut,
  importerInventaire,
  mettreAJourMedicaments
} from '../controllers/pharmacienController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Pharmacien
 *   description: Routes pour les pharmaciens
 */

/**
 * @swagger
 * /api/pharmaciens/inscription:
 *   post:
 *     summary: Inscrire un nouveau pharmacien
 *     tags: [Pharmacien]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nom, email, motDePasse, pharmacieId]
 *             properties:
 *               nom:
 *                 type: string
 *               email:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *               pharmacieId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Pharmacien inscrit avec succès
 */
router.post('/inscription', inscrirePharmacien);

/**
 * @swagger
 * /api/pharmaciens/login:
 *   post:
 *     summary: Connexion du pharmacien
 *     tags: [Pharmacien]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, motDePasse]
 *             properties:
 *               email:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *     responses:
 *       200:
 *         description: Connexion réussie
 */
router.post('/login', loginPharmacien);

/**
 * @swagger
 * /api/pharmaciens/ma-pharmacie:
 *   get:
 *     summary: Obtenir les infos de la pharmacie du pharmacien connecté
 *     tags: [Pharmacien]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Informations de la pharmacie
 */
router.get('/ma-pharmacie', auth, getMaPharmacie);

/**
 * @swagger
 * /api/pharmaciens/horaires:
 *   put:
 *     summary: Modifier les horaires d’ouverture
 *     tags: [Pharmacien]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               horaires:
 *                 type: object
 *     responses:
 *       200:
 *         description: Horaires mis à jour
 */
router.put('/horaires', auth, modifierHoraires);

/**
 * @swagger
 * /api/pharmaciens/statut:
 *   put:
 *     summary: Changer le statut (ouvert/fermé)
 *     tags: [Pharmacien]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               statut:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Statut mis à jour
 */
router.put('/statut', auth, changerStatut);

/**
 * @swagger
 * /api/pharmaciens/inventaire:
 *   post:
 *     summary: Importer un inventaire
 *     tags: [Pharmacien]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inventaire importé (à implémenter)
 */
router.post('/inventaire', auth, importerInventaire);

/**
 * @swagger
 * /api/pharmaciens/medicaments:
 *   put:
 *     summary: Mettre à jour la liste des médicaments
 *     tags: [Pharmacien]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               medicaments:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     medicamentId:
 *                       type: string
 *                     quantite:
 *                       type: number
 *     responses:
 *       200:
 *         description: Médicaments mis à jour
 */
router.put('/medicaments', auth, mettreAJourMedicaments);

export default router;
