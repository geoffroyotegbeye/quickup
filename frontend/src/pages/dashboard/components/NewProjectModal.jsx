import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NewProjectModal = ({ isOpen, onClose, onCreateProject }) => {
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState({
    name: '',
    platform: 'youtube',
    template: 'blank'
  });
  const [isCreating, setIsCreating] = useState(false);

  const platforms = [
    {
      id: 'youtube',
      name: 'YouTube',
      description: 'Horizontal 16:9 format',
      icon: 'Youtube',
      aspectRatio: '16:9',
      resolution: '1920x1080'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      description: 'Vertical 9:16 format',
      icon: 'Smartphone',
      aspectRatio: '9:16',
      resolution: '1080x1920'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      description: 'Square 1:1 or Story 9:16',
      icon: 'Instagram',
      aspectRatio: '1:1',
      resolution: '1080x1080'
    }
  ];

  const templates = [
    {
      id: 'blank',
      name: 'Blank Project',
      description: 'Start from scratch',
      icon: 'FileVideo'
    },
    {
      id: 'tutorial',
      name: 'Tutorial Template',
      description: 'Educational content layout',
      icon: 'BookOpen'
    },
    {
      id: 'product',
      name: 'Product Showcase',
      description: 'Product demonstration format',
      icon: 'Package'
    },
    {
      id: 'vlog',
      name: 'Vlog Template',
      description: 'Personal content style',
      icon: 'User'
    }
  ];

  const handleCreate = async () => {
    if (!projectData?.name?.trim()) return;

    setIsCreating(true);
    try {
      const newProject = {
        id: Date.now()?.toString(),
        name: projectData?.name?.trim(),
        platform: projectData?.platform,
        template: projectData?.template,
        status: 'draft',
        createdAt: new Date()?.toISOString(),
        duration: 0,
        clipCount: 0,
        thumbnail: 'https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=400'
      };

      await onCreateProject(newProject);
      onClose();
      navigate('/video-editor', { state: { projectId: newProject?.id } });
    } catch (error) {
      console.error('Failed to create project:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleInputChange = (field, value) => {
    setProjectData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Create New Project</h2>
            <p className="text-sm text-muted-foreground mt-1">Choose your platform and template to get started</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            iconSize={20}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Project Name */}
          <div>
            <Input
              label="Project Name"
              type="text"
              placeholder="Enter project name..."
              value={projectData?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
              required
              className="w-full"
            />
          </div>

          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Target Platform</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {platforms?.map((platform) => (
                <button
                  key={platform?.id}
                  onClick={() => handleInputChange('platform', platform?.id)}
                  className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                    projectData?.platform === platform?.id
                      ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-muted-foreground hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon name={platform?.icon} size={20} />
                    <span className="font-medium">{platform?.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{platform?.description}</p>
                  <p className="text-xs font-mono text-muted-foreground">
                    {platform?.aspectRatio} • {platform?.resolution}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Template Selection */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Template</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {templates?.map((template) => (
                <button
                  key={template?.id}
                  onClick={() => handleInputChange('template', template?.id)}
                  className={`p-4 border rounded-lg text-left transition-all duration-200 ${
                    projectData?.template === template?.id
                      ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-muted-foreground hover:bg-muted/50'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon name={template?.icon} size={18} />
                    <span className="font-medium">{template?.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{template?.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isCreating}
          >
            Cancel
          </Button>
          
          <Button
            variant="default"
            onClick={handleCreate}
            loading={isCreating}
            disabled={!projectData?.name?.trim() || isCreating}
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
          >
            {isCreating ? 'Creating...' : 'Create Project'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewProjectModal;