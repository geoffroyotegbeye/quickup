import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import AuthenticationWrapper from '../../components/ui/AuthenticationWrapper';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import ProgressiveFields from './components/ProgressiveFields';
import Icon from '../../components/AppIcon';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, error } = useSelector((state) => state.auth);
  
  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = new URLSearchParams(location.search).get('redirect') || '/dashboard';
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  return (
    <AuthenticationWrapper>
      <div className="w-full max-w-md mx-auto">
        <RegistrationForm />
        
        <div className="mt-4">
          <SocialRegistration />
        </div>

        {/* Global Error Display */}
        {error && (
          <div className="mt-3 p-3 bg-error/10 border border-error/20 rounded-md">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error" />
              <span className="text-sm text-error">{error}</span>
            </div>
          </div>
        )}
      </div>
    </AuthenticationWrapper>
  );
};

export default Register;