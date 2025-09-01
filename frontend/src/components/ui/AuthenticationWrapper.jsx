import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from '../AppIcon';
import Button from './Button';

const AuthenticationWrapper = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  
  const currentPath = location?.pathname;
  const isAuthPage = currentPath === '/login' || currentPath === '/register';

  // Redirect logic
  useEffect(() => {
    if (loading) return; // Don't redirect while loading
    
    if (isAuthenticated && isAuthPage) {
      // Redirect authenticated users away from auth pages
      const redirectTo = new URLSearchParams(location.search)?.get('redirect') || '/dashboard';
      navigate(redirectTo, { replace: true });
    } else if (!isAuthenticated && !isAuthPage) {
      // Redirect unauthenticated users to login
      const currentUrl = encodeURIComponent(location?.pathname + location?.search);
      navigate(`/login?redirect=${currentUrl}`, { replace: true });
    }
  }, [isAuthenticated, isAuthPage, loading, navigate, location]);

  // Show loading state during auth check
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
            <Icon name="Video" size={24} color="white" />
          </div>
          <div className="text-lg font-medium text-foreground mb-2">QuickUp</div>
          <div className="text-sm text-muted-foreground">Loading...</div>
        </div>
      </div>
    );
  }

  // Show auth pages for unauthenticated users
  if (!isAuthenticated && isAuthPage) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex min-h-screen">
          {/* Left Panel - Branding */}
          <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-accent items-center justify-center p-12">
            <div className="text-center text-white">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Icon name="Video" size={32} color="white" />
              </div>
              <h1 className="text-4xl font-semibold mb-4">QuickUp</h1>
              <p className="text-xl text-white/90 mb-8 max-w-md">
                Professional video editing made simple. Create stunning content with AI-powered tools.
              </p>
              <div className="grid grid-cols-1 gap-4 text-left max-w-sm mx-auto">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="Zap" size={16} color="white" />
                  </div>
                  <span className="text-white/90">AI-powered editing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="Share2" size={16} color="white" />
                  </div>
                  <span className="text-white/90">One-click social sharing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="Clock" size={16} color="white" />
                  </div>
                  <span className="text-white/90">Real-time collaboration</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Auth Form */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="w-full max-w-md">
              {/* Mobile Logo */}
              <div className="lg:hidden text-center mb-8">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Icon name="Video" size={24} color="white" />
                </div>
                <h1 className="text-2xl font-semibold text-foreground">QuickUp</h1>
              </div>

              {/* Auth Form Container */}
              <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
                {children}
              </div>

              {/* Footer Links */}
              <div className="mt-8 text-center">
                <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                  <button className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </button>
                  <button className="hover:text-foreground transition-colors">
                    Terms of Service
                  </button>
                  <button className="hover:text-foreground transition-colors">
                    Help
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show protected content for authenticated users
  if (isAuthenticated && !isAuthPage) {
    return <>{children}</>;
  }

  // Default return (should be unreachable due to redirects)
  return null;
};

export default AuthenticationWrapper;