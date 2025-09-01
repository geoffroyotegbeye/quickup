import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT aux requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Gestion des réponses d'erreur
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Gestion des erreurs HTTP
      if (error.response.status === 401) {
        // Déconnexion si non autorisé
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      return Promise.reject(
        error.response.data?.detail || 'Une erreur est survenue'
      );
    }
    return Promise.reject('Erreur de connexion au serveur');
  }
);

export default api;
