import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const ProjectNavigationBreadcrumb = ({ 
  currentProject = null,
  projectStats = { duration: null, clips: 0, lastSaved: null }
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentPath = location?.pathname;
  const isVideoEditor = currentPath === '/video-editor';
  const isProjectSettings = currentPath === '/project-settings';
  const isExportShare = currentPath === '/export-share';

  // Only show breadcrumb on editing-related pages
  if (!isVideoEditor && !isProjectSettings && !isExportShare) {
    return null;
  }

  const getPageTitle = () => {
    switch (currentPath) {
      case '/video-editor':
        return 'Video Editor';
      case '/project-settings':
        return 'Project Settings';
      case '/export-share':
        return 'Export & Share';
      default:
        return 'Project';
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const formatLastSaved = (timestamp) => {
    if (!timestamp) return 'Never';
    const now = new Date();
    const saved = new Date(timestamp);
    const diffMs = now - saved;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return saved?.toLocaleDateString();
  };

  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dashboard')}
              iconName="ArrowLeft"
              iconPosition="left"
              iconSize={16}
              className="text-muted-foreground hover:text-foreground px-2"
            >
              Projects
            </Button>
            
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            
            <div className="flex items-center space-x-2">
              {currentProject ? (
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-foreground truncate max-w-48 sm:max-w-none">
                    {currentProject?.name || 'Untitled Project'}
                  </span>
                  <div className="hidden sm:flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{formatDuration(projectStats?.duration)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Film" size={12} />
                      <span>{projectStats?.clips} clips</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Save" size={12} />
                      <span>Saved {formatLastSaved(projectStats?.lastSaved)}</span>
                    </span>
                  </div>
                </div>
              ) : (
                <span className="text-muted-foreground">Loading project...</span>
              )}
            </div>
            
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            
            <span className="text-primary font-medium">{getPageTitle()}</span>
          </nav>

          {/* Quick Actions */}
          <div className="hidden md:flex items-center space-x-2">
            {currentProject && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Copy"
                  iconSize={16}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Duplicate
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Share"
                  iconSize={16}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Share
                </Button>
                <div className="w-px h-4 bg-border" />
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MoreHorizontal"
                  iconSize={16}
                  className="text-muted-foreground hover:text-foreground"
                />
              </>
            )}
          </div>

          {/* Mobile Project Stats */}
          <div className="sm:hidden">
            {currentProject && (
              <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{formatDuration(projectStats?.duration)}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Film" size={12} />
                  <span>{projectStats?.clips}</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Project Stats (Extended) */}
        <div className="sm:hidden pb-2">
          {currentProject && (
            <div className="text-xs text-muted-foreground">
              Last saved {formatLastSaved(projectStats?.lastSaved)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectNavigationBreadcrumb;