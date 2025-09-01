import api from './api';

export const login = async (username, password) => {
  const formData = new FormData();
  formData.append('username', username);
  formData.append('password', password);
  
  const response = await api.post('/api/token', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  // Stocker le token
  const token = response.data.access_token;
  
  // Récupérer les informations de l'utilisateur
  const userResponse = await getCurrentUser(token);
  
  return { token, user: userResponse };
};

export const register = async (userData) => {
  const response = await api.post('/api/register', userData);
  
  // Connecter automatiquement l'utilisateur après l'inscription
  const { username, password } = userData;
  return login(username, password);
};

export const getCurrentUser = async (token = null) => {
  // Si un token est fourni, l'utiliser pour cette requête uniquement
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  const response = await api.get('/api/users/me/', config);
  return response.data;
};

export const logout = () => {
  // Le token sera supprimé par l'intercepteur en cas d'erreur 401
  return Promise.resolve();
};
