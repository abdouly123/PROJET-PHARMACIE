import express from 'express';
import {
  createMedicament,
  getAllMedicaments,
  getMedicamentById,
  updateMedicament,
  deleteMedicament,
  rechercherMedicamentParNom,
} from '../controllers/medicamentController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Médicaments
 *   description: Gestion des médicaments
 */

/**
 * @swagger
 * /api/medicaments:
 *   post:
 *     summary: Ajouter un nouveau médicament
 *     tags: [Médicaments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nomCommercial:
 *                 type: string
 *                 example: "Doliprane"
 *               dci:
 *                 type: string
 *                 example: "Paracetamol"
 *               classeTherapeutique:
 *                 type: string
 *                 example: "Antalgique"
 *               prescription:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Médicament créé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Médicament ajouté avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Medicament'
 */
router.post('/', createMedicament);

/**
 * @swagger
 * /api/medicaments:
 *   get:
 *     summary: Obtenir la liste de tous les médicaments
 *     tags: [Médicaments]
 *     responses:
 *       200:
 *         description: Liste des médicaments.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Voici tous les médicaments"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Medicament'
 */
router.get('/', getAllMedicaments);

/**
 * @swagger
 * /api/medicaments/{id}:
 *   get:
 *     summary: Obtenir un médicament par son ID
 *     tags: [Médicaments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du médicament
 *     responses:
 *       200:
 *         description: Médicament trouvé.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Médicament trouvé"
 *                 data:
 *                   $ref: '#/components/schemas/Medicament'
 *       404:
 *         description: Médicament non trouvé.
 */
router.get('/:id', getMedicamentById);

/**
 * @swagger
 * /api/medicaments/{id}:
 *   put:
 *     summary: Mettre à jour un médicament
 *     tags: [Médicaments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du médicament
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nomCommercial:
 *                 type: string
 *                 example: "Doliprane 1000"
 *               dci:
 *                 type: string
 *                 example: "Paracetamol"
 *               classeTherapeutique:
 *                 type: string
 *                 example: "Antalgique"
 *               prescription:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Médicament mis à jour avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Mise à jour réussie"
 *                 data:
 *                   $ref: '#/components/schemas/Medicament'
 *       404:
 *         description: Médicament non trouvé.
 */
router.put('/:id', updateMedicament);

/**
 * @swagger
 * /api/medicaments/{id}:
 *   delete:
 *     summary: Supprimer un médicament
 *     tags: [Médicaments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du médicament
 *     responses:
 *       200:
 *         description: Médicament supprimé avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Médicament supprimé avec succès"
 *       404:
 *         description: Médicament non trouvé.
 */
router.delete('/:id', deleteMedicament);

/**
 * @swagger
 * /api/medicaments/rechercher/{nom}:
 *   get:
 *     summary: Rechercher un médicament par son nom
 *     tags: [Médicaments]
 *     parameters:
 *       - in: path
 *         name: nom
 *         required: true
 *         schema:
 *           type: string
 *         description: Nom du médicament à rechercher
 *     responses:
 *       200:
 *         description: Médicament(s) trouvé(s).
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Résultat de la recherche"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Medicament'
 *       404:
 *         description: Aucun médicament correspondant.
 */
router.get('/rechercher/:nom', rechercherMedicamentParNom);

export default router;
