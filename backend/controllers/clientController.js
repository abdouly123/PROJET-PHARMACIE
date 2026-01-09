import Client from '../models/client.model.js';

// Obtenir un client par ID
export const getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).populate('positionActuelle');
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Rechercher les pharmacies (exemple simplifié)
export const rechercherPharmacies = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id).populate('positionActuelle');
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }

    const resultats = await client.rechercherPharmacies(); // À implémenter dans le modèle
    res.json(resultats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Activer le mode urgence
export const activerModeUrgence = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client non trouvé' });
    }

    const result = await client.activerModeUrgence(); // À implémenter
    res.json({ message: 'Mode urgence activé', result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
