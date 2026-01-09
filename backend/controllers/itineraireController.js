import axios from 'axios';

export const obtenirItineraire = async (req, res) => {
  try {
    const { latOrigine, lngOrigine, latDestination, lngDestination } = req.body;

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Clé API Google Maps non configurée.' });
    }

    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${latOrigine},${lngOrigine}&destination=${latDestination},${lngDestination}&key=${apiKey}`;

    const response = await axios.get(url);

    if (response.data.status === 'OK') {
      res.json(response.data.routes[0].legs[0]);
    } else {
      res.status(400).json({ message: 'Impossible de trouver un itinéraire.' });
    }
  } catch (error) {
    console.error('Erreur obtenirItineraire:', error.message);
    res.status(500).json({ message: 'Erreur interne du serveur.' });
  }
};
