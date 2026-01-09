import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './monprofil.css'; // CSS correspondant pour les styles

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  address: string;
  city: string;
  postalCode: string;
  profileImage: string | null;
  chronicConditions: string[];
  allergies: string[];
}

const MonProfil: React.FC = () => {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // État initial du profil utilisateur
  const [profile, setProfile] = useState<UserProfile>({
    firstName: 'Abdou',
    lastName: 'Diop',
    email: 'abdou.diop@example.com',
    phone: '77 123 45 67',
    birthDate: '1985-06-12',
    address: '123 Avenue Cheikh Anta Diop',
    city: 'Dakar',
    postalCode: '10000',
    profileImage: null,
    chronicConditions: ['Hypertension', 'Diabète'],
    allergies: ['Pénicilline']
  });

  // État temporaire pour l'édition
  const [editableProfile, setEditableProfile] = useState<UserProfile>({...profile});
  
  // Chargement des styles externes pour les icônes
  useEffect(() => {
    const linkElement = document.createElement('link');
    linkElement.rel = 'stylesheet';
    linkElement.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
    document.head.appendChild(linkElement);
    
    return () => {
      if (document.head.contains(linkElement)) {
        document.head.removeChild(linkElement);
      }
    };
  }, []);

  // Fonction pour retourner à la page précédente
  const goBack = () => {
    navigate(-1);
  };

  // Activer le mode édition
  const enableEditMode = () => {
    setEditableProfile({...profile});
    setEditMode(true);
  };

  // Annuler les modifications
  const cancelEdit = () => {
    setEditMode(false);
  };

  // Gérer les changements dans le formulaire
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditableProfile({
      ...editableProfile,
      [name]: value
    });
  };

  // Ajouter un élément à une liste (conditions chroniques ou allergies)
  const addListItem = (listName: 'chronicConditions' | 'allergies', item: string) => {
    if (item.trim() && !editableProfile[listName].includes(item.trim())) {
      setEditableProfile({
        ...editableProfile,
        [listName]: [...editableProfile[listName], item.trim()]
      });
    }
  };

  // Supprimer un élément d'une liste
  const removeListItem = (listName: 'chronicConditions' | 'allergies', index: number) => {
    const newList = [...editableProfile[listName]];
    newList.splice(index, 1);
    setEditableProfile({
      ...editableProfile,
      [listName]: newList
    });
  };

  // Gérer l'upload d'image de profil
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validation du type de fichier
    const validImageTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!validImageTypes.includes(file.type)) {
      alert('Veuillez sélectionner une image au format JPG, PNG ou GIF.');
      return;
    }
    
    // Validation de la taille (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      alert('L\'image ne doit pas dépasser 5MB.');
      return;
    }
    
    // Lecture et conversion en base64
    const reader = new FileReader();
    reader.onloadend = () => {
      // Prévisualisation de l'image
      setEditableProfile({
        ...editableProfile,
        profileImage: reader.result as string
      });
      
      // Dans une application réelle, vous enverriez probablement le fichier 
      // à votre serveur ici, ou le stockeriez pour un envoi ultérieur
    };
    reader.readAsDataURL(file);
  };
  // Sauvegarder les modifications
  const saveProfile = () => {
    setProfile({...editableProfile});
    setEditMode(false);
    
    // Afficher le message de succès
    setSaveSuccess(true);
    
    // Cacher le message après 3 secondes
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
    
    // Ici vous pourriez envoyer les données à une API ou les stocker localement
    localStorage.setItem('user_profile', JSON.stringify(editableProfile));
  };

  // État pour les champs temporaires (pour ajouter des conditions ou allergies)
  const [newCondition, setNewCondition] = useState('');
  const [newAllergy, setNewAllergy] = useState('');

  return (
    <div className="profile-container">
      <header className="profile-header">
        <div className="back-button" onClick={goBack}>
          <i className="fas fa-arrow-left"></i>
        </div>
        <h1>Mon Profil</h1>
        {!editMode ? (
          <div className="edit-button" onClick={enableEditMode}>
            <i className="fas fa-edit"></i>
          </div>
        ) : (
          <div className="save-button" onClick={saveProfile}>
            <i className="fas fa-save"></i>
          </div>
        )}
      </header>

      {saveSuccess && (
        <div className="save-notification">
          <i className="fas fa-check-circle"></i>
          Profil mis à jour avec succès!
        </div>
      )}

      <div className="profile-content">
        <section className="profile-section user-info">
          <div className="profile-image-container">
            <div className="profile-image">
              {profile.profileImage ? 
                <img src={profile.profileImage} alt="Photo de profil" /> : 
                <i className="fas fa-user-circle"></i>
              }
              {editMode && (
                <div className="image-upload-overlay">
                  <label htmlFor="profile-image-upload">
                    <i className="fas fa-camera"></i>
                  </label>
                  <input 
                    type="file" 
                    id="profile-image-upload" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </div>
              )}
            </div>
            <h2>{profile.firstName} {profile.lastName}</h2>
          </div>

          <div className="profile-details">
            {editMode ? (
              <form className="edit-form">
                <div className="form-group">
                  <label htmlFor="firstName">Prénom</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName" 
                    value={editableProfile.firstName} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="lastName">Nom</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName" 
                    value={editableProfile.lastName} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={editableProfile.email} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={editableProfile.phone} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="birthDate">Date de naissance</label>
                  <input 
                    type="date" 
                    id="birthDate" 
                    name="birthDate" 
                    value={editableProfile.birthDate} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="address">Adresse</label>
                  <input 
                    type="text" 
                    id="address" 
                    name="address" 
                    value={editableProfile.address} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="city">Ville</label>
                  <input 
                    type="text" 
                    id="city" 
                    name="city" 
                    value={editableProfile.city} 
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="postalCode">Code postal</label>
                  <input 
                    type="text" 
                    id="postalCode" 
                    name="postalCode" 
                    value={editableProfile.postalCode} 
                    onChange={handleChange}
                  />
                </div>
              </form>
            ) : (
              <div className="info-display">
                <div className="info-item">
                  <i className="fas fa-envelope"></i>
                  <span>{profile.email}</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-phone"></i>
                  <span>{profile.phone}</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-birthday-cake"></i>
                  <span>{new Date(profile.birthDate).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{profile.address}, {profile.city} {profile.postalCode}</span>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="profile-section">
          <h2><i className="fas fa-heartbeat"></i> Conditions médicales chroniques</h2>
          
          <div className="medical-list">
            {editMode ? (
              <>
                <ul className="editable-list">
                  {editableProfile.chronicConditions.map((condition, index) => (
                    <li key={index}>
                      {condition}
                      <button 
                        type="button" 
                        className="remove-item" 
                        onClick={() => removeListItem('chronicConditions', index)}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="add-item-form">
                  <input 
                    type="text" 
                    value={newCondition} 
                    onChange={(e) => setNewCondition(e.target.value)}
                    placeholder="Ajouter une condition"
                  />
                  <button 
                    type="button" 
                    onClick={() => {
                      addListItem('chronicConditions', newCondition);
                      setNewCondition('');
                    }}
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </>
            ) : (
              <ul>
                {profile.chronicConditions.length > 0 ? 
                  profile.chronicConditions.map((condition, index) => (
                    <li key={index}>{condition}</li>
                  )) : 
                  <li className="empty-list">Aucune condition médicale enregistrée</li>
                }
              </ul>
            )}
          </div>
        </section>

        <section className="profile-section">
          <h2><i className="fas fa-allergies"></i> Allergies</h2>
          
          <div className="medical-list">
            {editMode ? (
              <>
                <ul className="editable-list">
                  {editableProfile.allergies.map((allergy, index) => (
                    <li key={index}>
                      {allergy}
                      <button 
                        type="button" 
                        className="remove-item" 
                        onClick={() => removeListItem('allergies', index)}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="add-item-form">
                  <input 
                    type="text" 
                    value={newAllergy} 
                    onChange={(e) => setNewAllergy(e.target.value)}
                    placeholder="Ajouter une allergie"
                  />
                  <button 
                    type="button" 
                    onClick={() => {
                      addListItem('allergies', newAllergy);
                      setNewAllergy('');
                    }}
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </>
            ) : (
              <ul>
                {profile.allergies.length > 0 ? 
                  profile.allergies.map((allergy, index) => (
                    <li key={index}>{allergy}</li>
                  )) : 
                  <li className="empty-list">Aucune allergie enregistrée</li>
                }
              </ul>
            )}
          </div>
        </section>

        {editMode && (
          <div className="button-group">
            <button className="cancel-button" onClick={cancelEdit}>
              <i className="fas fa-times"></i> Annuler
            </button>
            <button className="save-button-full" onClick={saveProfile}>
              <i className="fas fa-save"></i> Enregistrer
            </button>
          </div>
        )}

        <div className="button-group">
          <button className="password-button" onClick={() => navigate('/change-password')}>
            <i className="fas fa-lock"></i> Changer le mot de passe
          </button>
          <button className="settings-button" onClick={() => navigate('/parametres')}>
            <i className="fas fa-cog"></i> Paramètres
          </button>
        </div>
      </div>
    </div>
  );
};

export default MonProfil;