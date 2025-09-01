import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const EmptyState = ({ onNewProject, isFiltered = false }) => {
  const navigate = useNavigate();

  if (isFiltered) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No projects found</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          We couldn't find any projects matching your current filters. Try adjusting your search criteria or clearing filters.
        </p>
        <Button
          variant="outline"
          onClick={() => window.location?.reload()}
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={16}
        >
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-8 text-center">
      <div className="max-w-md mx-auto">
        {/* Illustration */}
        <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Icon name="Video" size={40} className="text-primary" />
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-3">Welcome to QuickUp!</h3>
        <p className="text-muted-foreground mb-8">
          Start creating amazing videos for social media. Upload your footage and let our AI help you create professional content in minutes.
        </p>

        {/* Quick Start Actions */}
        <div className="space-y-4 mb-8">
          <Button
            variant="default"
            size="lg"
            fullWidth
            onClick={onNewProject}
            iconName="Plus"
            iconPosition="left"
            iconSize={20}
          >
            Create Your First Project
          </Button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => navigate('/templates')}
              iconName="Layout"
              iconPosition="left"
              iconSize={16}
            >
              Browse Templates
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/help')}
              iconName="PlayCircle"
              iconPosition="left"
              iconSize={16}
            >
              Watch Tutorial
            </Button>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Zap" size={16} className="text-success" />
            </div>
            <h4 className="font-medium text-foreground mb-1">AI-Powered</h4>
            <p className="text-xs text-muted-foreground">Automatic scene detection and smart editing suggestions</p>
          </div>
          
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Smartphone" size={16} className="text-accent" />
            </div>
            <h4 className="font-medium text-foreground mb-1">Social Ready</h4>
            <p className="text-xs text-muted-foreground">Optimized exports for TikTok, Instagram, and YouTube</p>
          </div>
          
          <div className="p-4 bg-muted/50 rounded-lg">
            <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center mb-3">
              <Icon name="Clock" size={16} className="text-warning" />
            </div>
            <h4 className="font-medium text-foreground mb-1">Fast Export</h4>
            <p className="text-xs text-muted-foreground">Professional videos ready in 10-15 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;