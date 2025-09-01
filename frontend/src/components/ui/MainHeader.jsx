import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const MainHeader = ({ user = null, onLogout = () => {} }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isAuthenticated = !!user;
  const currentPath = location?.pathname;

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event?.target?.closest('.user-menu') && !event?.target?.closest('.user-menu-button')) {
        setIsUserMenuOpen(false);
      }
      if (!event?.target?.closest('.mobile-menu') && !event?.target?.closest('.mobile-menu-button')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const navigationItems = [
    { label: 'Projects', path: '/dashboard', icon: 'FolderOpen', requiresAuth: true },
    { label: 'Video Editor', path: '/video-editor', icon: 'Video', requiresAuth: true },
    { label: 'Export & Share', path: '/export-share', icon: 'Share2', requiresAuth: true },
  ];

  const userMenuItems = [
    { label: 'Project Settings', path: '/project-settings', icon: 'Settings' },
    { label: 'Account', path: '/account', icon: 'User' },
    { label: 'Help', path: '/help', icon: 'HelpCircle' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    onLogout();
    setIsUserMenuOpen(false);
    navigate('/login');
  };

  const Logo = () => (
    <div 
      className="flex items-center cursor-pointer transition-opacity duration-200 hover:opacity-80"
      onClick={() => handleNavigation(isAuthenticated ? '/dashboard' : '/')}
    >
      <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center mr-3">
        <Icon name="Video" size={20} color="white" />
      </div>
      <span className="text-xl font-semibold text-foreground">QuickUp</span>
    </div>
  );

  if (!isAuthenticated) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Logo />
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/login')}
                className={currentPath === '/login' ? 'bg-muted' : ''}
              >
                Sign In
              </Button>
              <Button
                variant="default"
                onClick={() => navigate('/register')}
                className={currentPath === '/register' ? 'bg-primary/90' : ''}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant="ghost"
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={18}
                className={`px-4 py-2 ${
                  currentPath === item?.path 
                    ? 'bg-muted text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {item?.label}
              </Button>
            ))}
          </nav>

          {/* Desktop User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <button
                className="user-menu-button flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50 transition-colors duration-150"
                onClick={handleUserMenuToggle}
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <span className="text-sm font-medium text-foreground">{user?.name || 'User'}</span>
                <Icon 
                  name="ChevronDown" 
                  size={16} 
                  className={`text-muted-foreground transition-transform duration-200 ${
                    isUserMenuOpen ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="user-menu absolute right-0 mt-2 w-56 bg-popover border border-border rounded-md shadow-lg animate-fade-in">
                  <div className="py-1">
                    {userMenuItems?.map((item) => (
                      <button
                        key={item?.path}
                        onClick={() => {
                          handleNavigation(item?.path);
                          setIsUserMenuOpen(false);
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm text-popover-foreground hover:bg-muted/50 transition-colors duration-150"
                      >
                        <Icon name={item?.icon} size={16} className="mr-3 text-muted-foreground" />
                        {item?.label}
                      </button>
                    ))}
                    <hr className="my-1 border-border" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors duration-150"
                    >
                      <Icon name="LogOut" size={16} className="mr-3" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button md:hidden p-2 rounded-md hover:bg-muted/50 transition-colors duration-150"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={24} className="text-foreground" />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu md:hidden border-t border-border bg-background animate-slide-in">
            <div className="py-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center w-full px-4 py-3 text-left rounded-md transition-colors duration-150 ${
                    currentPath === item?.path
                      ? 'bg-muted text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={20} className="mr-3" />
                  {item?.label}
                </button>
              ))}
              
              <hr className="my-2 border-border" />
              
              {userMenuItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className="flex items-center w-full px-4 py-3 text-left text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors duration-150"
                >
                  <Icon name={item?.icon} size={20} className="mr-3" />
                  {item?.label}
                </button>
              ))}
              
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-3 text-left text-destructive hover:bg-destructive/10 rounded-md transition-colors duration-150"
              >
                <Icon name="LogOut" size={20} className="mr-3" />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default MainHeader;