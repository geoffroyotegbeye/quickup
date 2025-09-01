import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    // Ajoutez d'autres reducers ici au besoin
  },
  // Activer les devtools en développement
  devTools: process.env.NODE_ENV !== 'production',
});

export { store };
