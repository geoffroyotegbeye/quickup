import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  login as loginAction, 
  register as registerAction, 
  logout as logoutAction,
  setCredentials 
} from '../store/slices/authSlice';
import { login as loginApi, register as registerApi, getCurrentUser } from '../services/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté au chargement de l'application
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const userData = await getCurrentUser();
          dispatch(setCredentials(userData));
        }
      } catch (err) {
        console.error('Erreur de vérification de l\'authentification:', err);
        localStorage.removeItem('token');
      }
    };

    checkAuth();
  }, [dispatch]);

  const login = async (username, password) => {
    try {
      const resultAction = await dispatch(loginAction({ username, password }));
      if (loginAction.fulfilled.match(resultAction)) {
        navigate('/dashboard');
        return { success: true };
      } else {
        return { 
          success: false, 
          error: resultAction.error?.message || 'Échec de la connexion' 
        };
      }
    } catch (err) {
      return { 
        success: false, 
        error: err.message || 'Une erreur est survenue lors de la connexion' 
      };
    }
  };

  const register = async (userData) => {
    try {
      const resultAction = await dispatch(registerAction(userData));
      if (registerAction.fulfilled.match(resultAction)) {
        navigate('/dashboard');
        return { success: true };
      } else {
        return { 
          success: false, 
          error: resultAction.error?.message || 'Échec de l\'inscription' 
        };
      }
    } catch (err) {
      return { 
        success: false, 
        error: err.message || 'Une erreur est survenue lors de l\'inscription' 
      };
    }
  };

  const logout = async () => {
    try {
      await dispatch(logoutAction());
      navigate('/login');
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAuthenticated, 
        loading, 
        error, 
        login, 
        register, 
        logout 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
