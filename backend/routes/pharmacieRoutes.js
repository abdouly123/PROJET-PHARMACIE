import express from 'express';
import {
  ajouterPharmacie,
  getAllPharmacies,
  getPharmacieById,
  modifierPharmacie,
  supprimerPharmacie,
  ajouterMedicamentExistantAPharmacie,
  modifierMedicamentDansPharmacie,
  supprimerMedicamentDePharmacie,
  rechercherPharmaciesParMedicament,
  detailsPharmacie,
  getAvisPharmacie,
  ajouterAvis,
  rechercherParNom,
  pharmaciesOuvertesActuellement,
  pharmaciesDeGarde,
  rechercherParZone,
  nettoyerMedicamentsInvalides,
} from '../controllers/pharmacieController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Pharmacies
 *   description: Gestion des pharmacies
 */

/**
 * @swagger
 * /api/pharmacies:
 *   post:
 *     summary: Ajouter une pharmacie
 *     tags: [Pharmacies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               adresse:
 *                 type: string
 *               coordonnees:
 *                 type: array
 *                 items:
 *                   type: number
 *               horaires:
 *                 type: object
 *                 properties:
 *                   ouverture:
 *                     type: string
 *                   fermeture:
 *                     type: string
 *     responses:
 *       200:
 *         description: Pharmacie ajoutée avec succès.
 *       400:
 *         description: Données invalides.
 */
router.post('/', ajouterPharmacie);

/**
 * @swagger
 * /api/pharmacies:
 *   get:
 *     summary: Obtenir toutes les pharmacies
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Liste des pharmacies.
 */
router.get('/', getAllPharmacies);

/**
 * @swagger
 * /api/pharmacies/rechercher-par-zone/{zone}:
 *   get:
 *     summary: Rechercher des pharmacies par zone
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: zone
 *         required: true
 *         description: Zone à rechercher.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des pharmacies dans la zone.
 */
router.get('/rechercher-par-zone/:zone', rechercherParZone);

/**
 * @swagger
 * /api/pharmacies/rechercher-par-medicament/{nom}:
 *   get:
 *     summary: Rechercher des pharmacies par médicament
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: nom
 *         required: true
 *         description: Nom du médicament à rechercher.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Liste des pharmacies qui vendent ce médicament.
 */
router.get('/rechercher-par-medicament/:nom', rechercherPharmaciesParMedicament);

/**
 * @swagger
 * /api/pharmacies/rechercher-par-nom/{nom}:
 *   get:
 *     summary: Rechercher des pharmacies par nom
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: nom
 *         required: true
 *         description: Nom de la pharmacie.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pharmacie trouvée.
 */
router.get('/rechercher-par-nom/:nom', rechercherParNom);

/**
 * @swagger
 * /api/pharmacies/ouvertes:
 *   get:
 *     summary: Obtenir les pharmacies ouvertes actuellement
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Liste des pharmacies ouvertes.
 */
router.get('/ouvertes', pharmaciesOuvertesActuellement);

/**
 * @swagger
 * /api/pharmacies/de-garde:
 *   get:
 *     summary: Obtenir les pharmacies de garde
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Liste des pharmacies de garde.
 */
router.get('/de-garde', pharmaciesDeGarde);

/**
 * @swagger
 * /api/pharmacies/nettoyer-medicaments-invalides:
 *   post:
 *     summary: Nettoyer les médicaments invalides
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Médicaments invalides nettoyés.
 */
router.post('/nettoyer-medicaments-invalides', nettoyerMedicamentsInvalides);

/**
 * @swagger
 * /api/pharmacies/{id}:
 *   get:
 *     summary: Obtenir les détails d'une pharmacie
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la pharmacie.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Détails de la pharmacie.
 *       404:
 *         description: Pharmacie non trouvée.
 */
router.get('/:id', getPharmacieById);

/**
 * @swagger
 * /api/pharmacies/{id}:
 *   put:
 *     summary: Modifier une pharmacie
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la pharmacie à modifier.
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               adresse:
 *                 type: string
 *               coordonnees:
 *                 type: array
 *                 items:
 *                   type: number
 *               horaires:
 *                 type: object
 *                 properties:
 *                   ouverture:
 *                     type: string
 *                   fermeture:
 *                     type: string
 *     responses:
 *       200:
 *         description: Pharmacie modifiée.
 *       404:
 *         description: Pharmacie non trouvée.
 */
router.put('/:id', modifierPharmacie);

/**
 * @swagger
 * /api/pharmacies/{id}:
 *   delete:
 *     summary: Supprimer une pharmacie
 *     tags: [Pharmacies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la pharmacie à supprimer.
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pharmacie supprimée avec succès.
 *       404:
 *         description: Pharmacie non trouvée.
 */
router.delete('/:id', supprimerPharmacie);

/**
 * @swagger
 * /api/pharmacies/ajouter-medicament:
 *   post:
 *     summary: Ajouter un médicament existant à une pharmacie
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Médicament ajouté avec succès.
 */
router.post('/ajouter-medicament', ajouterMedicamentExistantAPharmacie);

/**
 * @swagger
 * /api/pharmacies/{pharmacieId}/medicaments/{medicamentId}:
 *   put:
 *     summary: Modifier la quantité d'un médicament dans une pharmacie
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Médicament modifié avec succès.
 */
router.put('/:pharmacieId/medicaments/:medicamentId', modifierMedicamentDansPharmacie);

/**
 * @swagger
 * /api/pharmacies/{pharmacieId}/medicaments/{medicamentId}:
 *   delete:
 *     summary: Supprimer un médicament d'une pharmacie
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Médicament supprimé avec succès.
 */
router.delete('/:pharmacieId/medicaments/:medicamentId', supprimerMedicamentDePharmacie);

/**
 * @swagger
 * /api/pharmacies/{id}/avis:
 *   get:
 *     summary: Voir les avis d'une pharmacie
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Avis de la pharmacie.
 */
router.get('/:id/avis', getAvisPharmacie);

/**
 * @swagger
 * /api/pharmacies/{pharmacieId}/avis:
 *   post:
 *     summary: Ajouter un avis à une pharmacie
 *     tags: [Pharmacies]
 *     responses:
 *       200:
 *         description: Avis ajouté avec succès.
 */
router.post('/:pharmacieId/avis', ajouterAvis);

export default router;
