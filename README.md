# QuickUp - Éditeur Vidéo en Ligne

QuickUp est une application web de montage vidéo moderne construite avec React, FastAPI et MongoDB.

## Fonctionnalités

- Inscription et authentification des utilisateurs
- Tableau de bord pour gérer les projets
- Éditeur vidéo (à implémenter)
- Export et partage de vidéos (à implémenter)

## Prérequis

- Node.js (v16 ou supérieur)
- Python (3.8 ou supérieur)
- MongoDB (v4.4 ou supérieur)
- npm ou yarn

## Installation

### Backend

1. Accédez au dossier backend :
   ```bash
   cd backend
   ```

2. Créez un environnement virtuel et activez-le :
   ```bash
   python -m venv venv
   source venv/bin/activate  # Sur Windows : .\venv\Scripts\activate
   ```

3. Installez les dépendances :
   ```bash
   pip install -r requirements.txt
   ```

4. Créez un fichier `.env` à la racine du dossier backend avec les variables d'environnement :
   ```
   SECRET_KEY=votre_secret_tres_secret
   MONGODB_URI=mongodb://localhost:27017/
   ```

### Frontend

1. Accédez au dossier frontend :
   ```bash
   cd frontend
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

## Démarrage

### Backend

Depuis le dossier backend :

```bash
uvicorn main:app --reload
```

Le serveur sera accessible à l'adresse : http://localhost:8000

### Frontend

Depuis le dossier frontend :

```bash
npm run dev
```

L'application sera accessible à l'adresse : http://localhost:3000

## API Documentation

Une fois le serveur backend démarré, vous pouvez accéder à la documentation interactive de l'API à l'adresse :
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Structure du Projet

```
quickup/
├── backend/               # API FastAPI
│   ├── main.py           # Point d'entrée de l'API
│   ├── requirements.txt  # Dépendances Python
│   └── .env              # Variables d'environnement
└── frontend/             # Application React
    ├── public/           # Fichiers statiques
    ├── src/
    │   ├── components/   # Composants réutilisables
    │   ├── pages/        # Pages de l'application
    │   ├── services/     # Services API
    │   ├── store/        # Gestion d'état avec Redux
    │   └── styles/       # Fichiers de style
    ├── package.json      # Dépendances et scripts
    └── vite.config.js    # Configuration de Vite
```

## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.
