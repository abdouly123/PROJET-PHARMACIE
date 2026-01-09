import express from 'express';
import {
  ajouterNotification,
  getNotifications,
  getAllNotifications,
  marquerCommeLue,
  supprimerNotification,
  getMesNotifications
} from '../controllers/notificationController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Notifications
 *   description: Gestion des notifications
 */

/**
 * @swagger
 * /api/notifications:
 *   post:
 *     summary: Envoyer une notification
 *     tags: [Notifications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               utilisateurId:
 *                 type: string
 *                 example: "66302aa2f13b8c8cf4163a49"
 *               message:
 *                 type: string
 *                 example: "Nouvelle ordonnance disponible."
 *     responses:
 *       201:
 *         description: Notification envoyée avec succès.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Notification ajoutée avec succès"
 *                 data:
 *                   $ref: '#/components/schemas/Notification'
 *       500:
 *         description: Erreur serveur.
 */
router.post('/', ajouterNotification);

/**
 * @swagger
 * /api/notifications/{utilisateurId}:
 *   get:
 *     summary: Récupérer les notifications d'un utilisateur
 *     tags: [Notifications]
 *     parameters:
 *       - in: path
 *         name: utilisateurId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de l'utilisateur
 *     responses:
 *       200:
 *         description: Liste des notifications de l'utilisateur.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Voici vos notifications"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Notification'
 *       404:
 *         description: Aucune notification trouvée.
 *       500:
 *         description: Erreur serveur.
 */
router.get('/:utilisateurId', getNotifications);

/**
 * @swagger
 * /api/notifications:
 *   get:
 *     summary: Récupérer toutes les notifications
 *     tags: [Notifications]
 *     responses:
 *       200:
 *         description: Liste de toutes les notifications.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Voici toutes les notifications"
 *                 notifications:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Notification'
 *       404:
 *         description: Aucune notification trouvée.
 *       500:
 *         description: Erreur serveur.
 */
router.get('/', getAllNotifications); // Route pour récupérer toutes les notifications

/**
 * @swagger
 * /api/notifications/{notificationId}/lue:
 *   put:
 *     summary: Marquer une notification comme lue
 *     tags: [Notifications]
 *     parameters:
 *       - in: path
 *         name: notificationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la notification
 *     responses:
 *       200:
 *         description: Notification marquée comme lue.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Notification marquée comme lue"
 *       404:
 *         description: Notification introuvable.
 *       500:
 *         description: Erreur serveur.
 */
router.put('/:notificationId/lue', marquerCommeLue);

/**
 * @swagger
 * /api/notifications/{notificationId}:
 *   delete:
 *     summary: Supprimer une notification
 *     tags: [Notifications]
 *     parameters:
 *       - in: path
 *         name: notificationId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la notification
 *     responses:
 *       200:
 *         description: Notification supprimée avec succès.
 *       404:
 *         description: Notification non trouvée.
 *       500:
 *         description: Erreur serveur.
 */
router.delete('/:notificationId', supprimerNotification);

/**
 * @swagger
 * /api/notifications/mes:
 *   get:
 *     summary: Récupérer les notifications du user connecté
 *     tags: [Notifications]
 *     responses:
 *       200:
 *         description: Liste des notifications du user connecté.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Voici vos notifications"
 *                 notifications:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Notification'
 *       404:
 *         description: Aucune notification trouvée.
 *       500:
 *         description: Erreur serveur.
 */
router.get('/mes', getMesNotifications);

export default router;
