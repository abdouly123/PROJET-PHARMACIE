import axios from 'axios';

export const getPharmaciesNearby = async (req, res) => {
  const { lat, lng } = req.query;

  if (!lat || !lng) {
    return res.status(400).json({ message: 'Coordonnées manquantes (lat, lng)' });
  }

  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;

    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json`, {
        params: {
          location: `${lat},${lng}`,
          radius: 5000, // rayon en mètres
          type: 'pharmacy',
          key: apiKey,
        }
      }
    );

    res.status(200).json(response.data.results);
  } catch (error) {
    console.error('Erreur avec l\'API Google Maps', error.message);
    res.status(500).json({ message: 'Erreur lors de la récupération des pharmacies', error: error.message });
  }
};
