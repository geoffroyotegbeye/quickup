import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const EditingToolbar = ({ 
  currentProject = null, 
  editingState = { isEditing: false, hasUnsavedChanges: false },
  onSave = () => {},
  onExport = () => {},
  onUndo = () => {},
  onRedo = () => {},
  canUndo = false,
  canRedo = false
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);

  const currentPath = location?.pathname;
  const isVideoEditor = currentPath === '/video-editor';
  const isProjectSettings = currentPath === '/project-settings';
  const isExportShare = currentPath === '/export-share';

  // Only show toolbar on editing-related pages
  if (!isVideoEditor && !isProjectSettings && !isExportShare) {
    return null;
  }

  const exportOptions = [
    { label: 'Quick Export', action: 'quick', icon: 'Zap', description: '1080p MP4' },
    { label: 'Custom Export', action: 'custom', icon: 'Settings', description: 'Choose settings' },
    { label: 'Export for Social', action: 'social', icon: 'Share2', description: 'Platform optimized' },
  ];

  const handleExportOption = (action) => {
    setIsExportMenuOpen(false);
    if (action === 'custom') {
      navigate('/export-share');
    } else {
      onExport(action);
    }
  };

  const handleNavigation = (path) => {
    if (editingState?.hasUnsavedChanges) {
      const confirmLeave = window.confirm('You have unsaved changes. Do you want to save before leaving?');
      if (confirmLeave) {
        onSave();
      }
    }
    navigate(path);
  };

  return (
    <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Left Section - Project Info & Navigation */}
          <div className="flex items-center space-x-4">
            {currentProject && (
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm font-medium text-foreground truncate max-w-48">
                  {currentProject?.name || 'Untitled Project'}
                </span>
                {editingState?.hasUnsavedChanges && (
                  <span className="text-xs text-warning">• Unsaved</span>
                )}
              </div>
            )}
            
            <div className="hidden sm:flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigation('/video-editor')}
                iconName="Video"
                iconPosition="left"
                iconSize={16}
                className={`${
                  isVideoEditor 
                    ? 'bg-muted text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Editor
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigation('/project-settings')}
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
                className={`${
                  isProjectSettings 
                    ? 'bg-muted text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Settings
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigation('/export-share')}
                iconName="Share2"
                iconPosition="left"
                iconSize={16}
                className={`${
                  isExportShare 
                    ? 'bg-muted text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                Export
              </Button>
            </div>
          </div>

          {/* Center Section - Editing Controls (Video Editor only) */}
          {isVideoEditor && (
            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onUndo}
                disabled={!canUndo}
                iconName="Undo2"
                iconSize={16}
                className="text-muted-foreground hover:text-foreground disabled:opacity-50"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={onRedo}
                disabled={!canRedo}
                iconName="Redo2"
                iconSize={16}
                className="text-muted-foreground hover:text-foreground disabled:opacity-50"
              />
              <div className="w-px h-6 bg-border mx-2" />
              <Button
                variant="ghost"
                size="sm"
                iconName="Play"
                iconSize={16}
                className="text-muted-foreground hover:text-foreground"
              >
                Preview
              </Button>
            </div>
          )}

          {/* Right Section - Actions */}
          <div className="flex items-center space-x-2">
            {editingState?.hasUnsavedChanges && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onSave}
                iconName="Save"
                iconPosition="left"
                iconSize={16}
                className="text-muted-foreground hover:text-foreground"
              >
                Save
              </Button>
            )}

            {/* Export Menu */}
            <div className="relative">
              <Button
                variant="default"
                size="sm"
                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                iconName="Download"
                iconPosition="left"
                iconSize={16}
                className="bg-primary hover:bg-primary/90"
              >
                Export
                <Icon name="ChevronDown" size={14} className="ml-1" />
              </Button>

              {isExportMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-md shadow-lg animate-fade-in z-50">
                  <div className="py-1">
                    {exportOptions?.map((option) => (
                      <button
                        key={option?.action}
                        onClick={() => handleExportOption(option?.action)}
                        className="flex items-start w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors duration-150"
                      >
                        <Icon name={option?.icon} size={16} className="mr-3 mt-0.5 text-muted-foreground" />
                        <div>
                          <div className="text-sm font-medium text-popover-foreground">
                            {option?.label}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {option?.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="sm:hidden"
              iconName="MoreVertical"
              iconSize={16}
            />
          </div>
        </div>

        {/* Mobile Navigation (shown on small screens) */}
        <div className="sm:hidden border-t border-border">
          <div className="flex items-center justify-around py-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/video-editor')}
              iconName="Video"
              iconSize={16}
              className={`flex-1 ${
                isVideoEditor 
                  ? 'text-primary' :'text-muted-foreground'
              }`}
            >
              Editor
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/project-settings')}
              iconName="Settings"
              iconSize={16}
              className={`flex-1 ${
                isProjectSettings 
                  ? 'text-primary' :'text-muted-foreground'
              }`}
            >
              Settings
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/export-share')}
              iconName="Share2"
              iconSize={16}
              className={`flex-1 ${
                isExportShare 
                  ? 'text-primary' :'text-muted-foreground'
              }`}
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      {/* Close export menu on outside click */}
      {isExportMenuOpen && (
        <div 
          className="fixed inset-0 z-30" 
          onClick={() => setIsExportMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default EditingToolbar;