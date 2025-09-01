import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    registerStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    registerSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
    },
    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
    setCredentials: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    updateProfileSuccess: (state, action) => {
      state.user = {
        ...state.user,
        ...action.payload.profile
      };
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Gestion des états de updateProfile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          ...state.user,
          ...action.payload.profile
        };
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Gestion des états de loginWithProvider
      .addCase(loginWithProvider.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithProvider.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginWithProvider.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  logout,
  setCredentials,
  clearError,
  setLoading,
  updateProfileSuccess,
} = authSlice.actions;

// Thunk pour la connexion utilisateur
export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(loginStart());
      const response = await api.post('/auth/login', { username, password });
      const { token, user } = response.data;
      
      // Stocker le token
      localStorage.setItem('token', token);
      
      // Mettre à jour le state
      dispatch(loginSuccess({ token, user }));
      return { token, user };
    } catch (error) {
      const message = error.response?.data?.message || 'Échec de la connexion';
      dispatch(loginFailure(message));
      return rejectWithValue(message);
    }
  }
);

// Thunk pour la mise à jour du profil
export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (profileData, { rejectWithValue, getState }) => {
    try {
      const { token } = getState().auth;
      const response = await api.patch('/api/users/me', profileData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update profile');
    }
  }
);

// Thunk pour l'inscription utilisateur
export const register = createAsyncThunk(
  'auth/register',
  async ({ username, email, password }, { rejectWithValue, dispatch }) => {
    try {
      dispatch(registerStart());
      const response = await api.post('/auth/register', { username, email, password });
      const { token, user } = response.data;
      
      // Stocker le token
      localStorage.setItem('token', token);
      
      // Mettre à jour le state
      dispatch(registerSuccess({ token, user }));
      return { token, user };
    } catch (error) {
      const message = error.response?.data?.message || 'Échec de l\'inscription';
      dispatch(registerFailure(message));
      return rejectWithValue(message);
    }
  }
);

// Thunk pour la connexion avec un fournisseur (Google, GitHub, etc.)
export const loginWithProvider = createAsyncThunk(
  'auth/loginWithProvider',
  async (provider, { rejectWithValue }) => {
    try {
      // Ici, vous devrez implémenter la logique spécifique au fournisseur
      // Par exemple, rediriger vers l'URL d'authentification du fournisseur
      // ou appeler votre API backend qui gère l'authentification OAuth
      
      // Exemple de structure de réponse attendue (à adapter selon votre API)
      const response = await api.post(`/auth/${provider}`, {});
      
      // Stocker le token reçu
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      
      return { token, user };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to authenticate with provider');
    }
  }
);

export default authSlice.reducer;
