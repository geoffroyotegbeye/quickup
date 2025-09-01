import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainHeader from '../../components/ui/MainHeader';
import ProjectNavigationBreadcrumb from '../../components/ui/ProjectNavigationBreadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const ProjectSettings = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

  const mockProject = {
    id: projectId,
    name: "Summer Product Launch",
    description: "Marketing video for our new summer product collection",
    platform: "youtube",
    status: "draft",
    createdAt: "2025-08-29T10:30:00Z",
    settings: {
      resolution: "1920x1080",
      framerate: 30,
      duration: 185,
      quality: "high",
      format: "mp4",
      codec: "h264",
      bitrate: "auto",
      aspectRatio: "16:9",
      colorSpace: "rec709"
    },
    permissions: {
      owner: "sarah.johnson@example.com",
      collaborators: [
        { email: "john.doe@example.com", role: "editor", joinedAt: "2025-08-30T09:00:00Z" },
        { email: "jane.smith@example.com", role: "viewer", joinedAt: "2025-08-30T14:30:00Z" }
      ],
      isPublic: false,
      allowComments: true
    },
    export: {
      watermark: false,
      brandLogo: null,
      endScreen: true,
      credits: true,
      customThumbnail: null
    }
  };

  const mockUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
    plan: "Pro"
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      // Check authentication
      const token = localStorage.getItem('auth_token');
      if (!token) {
        navigate('/login');
        return;
      }

      // Load project data
      setTimeout(() => {
        setUser(mockUser);
        setProject(mockProject);
        setIsLoading(false);
      }, 1000);
    };

    loadData();
  }, [projectId, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
    navigate('/login');
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate save API call
    setTimeout(() => {
      setIsSaving(false);
      console.log('Project settings saved:', project);
    }, 1000);
  };

  const handleProjectUpdate = (updates) => {
    setProject(prev => ({ ...prev, ...updates }));
  };

  const handleSettingsUpdate = (updates) => {
    setProject(prev => ({
      ...prev,
      settings: { ...prev?.settings, ...updates }
    }));
  };

  const handlePermissionsUpdate = (updates) => {
    setProject(prev => ({
      ...prev,
      permissions: { ...prev?.permissions, ...updates }
    }));
  };

  const handleExportUpdate = (updates) => {
    setProject(prev => ({
      ...prev,
      export: { ...prev?.export, ...updates }
    }));
  };

  const addCollaborator = (email, role) => {
    const newCollaborator = {
      email,
      role,
      joinedAt: new Date()?.toISOString()
    };

    setProject(prev => ({
      ...prev,
      permissions: {
        ...prev?.permissions,
        collaborators: [...(prev?.permissions?.collaborators || []), newCollaborator]
      }
    }));
  };

  const removeCollaborator = (email) => {
    setProject(prev => ({
      ...prev,
      permissions: {
        ...prev?.permissions,
        collaborators: prev?.permissions?.collaborators?.filter(c => c?.email !== email)
      }
    }));
  };

  const breadcrumbItems = [
    { label: 'Projects', href: '/dashboard' },
    { label: project?.name || 'Loading...', href: `/editor/${projectId}` },
    { label: 'Settings', current: true }
  ];

  const tabs = [
    { id: 'general', label: 'General', icon: 'Settings' },
    { id: 'video', label: 'Video', icon: 'Video' },
    { id: 'sharing', label: 'Sharing', icon: 'Users' },
    { id: 'export', label: 'Export', icon: 'Download' }
  ];

  const resolutionOptions = [
    { value: '3840x2160', label: '4K (3840×2160)' },
    { value: '1920x1080', label: 'Full HD (1920×1080)' },
    { value: '1280x720', label: 'HD (1280×720)' },
    { value: '1080x1920', label: 'Vertical (1080×1920)' },
    { value: '1080x1080', label: 'Square (1080×1080)' },
    { value: '720x1280', label: 'Vertical HD (720×1280)' }
  ];

  const framerateOptions = [
    { value: 24, label: '24 fps (Cinema)' },
    { value: 25, label: '25 fps (PAL)' },
    { value: 30, label: '30 fps (Standard)' },
    { value: 60, label: '60 fps (Smooth)' },
    { value: 120, label: '120 fps (High Speed)' }
  ];

  const formatOptions = [
    { value: 'mp4', label: 'MP4 (Recommended)' },
    { value: 'mov', label: 'MOV (QuickTime)' },
    { value: 'avi', label: 'AVI (Windows)' },
    { value: 'webm', label: 'WebM (Web)' }
  ];

  const qualityOptions = [
    { value: 'draft', label: 'Draft (Fast)' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High (Recommended)' },
    { value: 'best', label: 'Best (Slow)' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MainHeader user={user} onLogout={handleLogout} />
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
              <Icon name="Settings" size={24} color="white" />
            </div>
            <div className="text-lg font-medium text-foreground mb-2">Loading Settings...</div>
            <div className="text-sm text-muted-foreground">Preparing project configuration</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <MainHeader user={user} onLogout={handleLogout} />
      {/* Header */}
      <div className="pt-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <ProjectNavigationBreadcrumb items={breadcrumbItems} />
              <h1 className="text-2xl font-semibold text-foreground mt-2">Project Settings</h1>
              <p className="text-muted-foreground">Configure your project settings and preferences</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => navigate(`/editor/${projectId}`)}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={16}
              >
                Back to Editor
              </Button>
              <Button
                variant="default"
                onClick={handleSave}
                disabled={isSaving}
                iconName={isSaving ? "Loader" : "Save"}
                iconPosition="left"
                iconSize={16}
                className={isSaving ? "animate-spin" : ""}
              >
                {isSaving ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <div className="w-64 space-y-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
                onClick={() => setActiveTab(tab?.id)}
              >
                <div className="flex items-center space-x-3">
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-2xl">
            <div className="bg-card border border-border rounded-lg">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">General Information</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Project Name</label>
                        <Input
                          type="text"
                          value={project?.name || ''}
                          onChange={(e) => handleProjectUpdate({ name: e?.target?.value })}
                          placeholder="Enter project name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                        <textarea
                          value={project?.description || ''}
                          onChange={(e) => handleProjectUpdate({ description: e?.target?.value })}
                          placeholder="Describe your project..."
                          className="w-full p-3 border border-border rounded-lg bg-background resize-none"
                          rows="3"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Target Platform</label>
                        <Select
                          value={project?.platform}
                          onChange={(e) => handleProjectUpdate({ platform: e?.target?.value })}
                          options={[
                            { value: 'youtube', label: 'YouTube' },
                            { value: 'tiktok', label: 'TikTok' },
                            { value: 'instagram', label: 'Instagram' },
                            { value: 'facebook', label: 'Facebook' },
                            { value: 'twitter', label: 'Twitter' },
                            { value: 'linkedin', label: 'LinkedIn' }
                          ]}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Project Status</label>
                        <Select
                          value={project?.status}
                          onChange={(e) => handleProjectUpdate({ status: e?.target?.value })}
                          options={[
                            { value: 'draft', label: 'Draft' },
                            { value: 'in_progress', label: 'In Progress' },
                            { value: 'review', label: 'Under Review' },
                            { value: 'completed', label: 'Completed' },
                            { value: 'archived', label: 'Archived' }
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Settings */}
              {activeTab === 'video' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">Video Configuration</h3>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Resolution</label>
                          <Select
                            value={project?.settings?.resolution}
                            onChange={(e) => handleSettingsUpdate({ resolution: e?.target?.value })}
                            options={resolutionOptions}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Frame Rate</label>
                          <Select
                            value={project?.settings?.framerate}
                            onChange={(e) => handleSettingsUpdate({ framerate: parseInt(e?.target?.value) })}
                            options={framerateOptions}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Format</label>
                          <Select
                            value={project?.settings?.format}
                            onChange={(e) => handleSettingsUpdate({ format: e?.target?.value })}
                            options={formatOptions}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">Quality</label>
                          <Select
                            value={project?.settings?.quality}
                            onChange={(e) => handleSettingsUpdate({ quality: e?.target?.value })}
                            options={qualityOptions}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Bitrate</label>
                        <Select
                          value={project?.settings?.bitrate}
                          onChange={(e) => handleSettingsUpdate({ bitrate: e?.target?.value })}
                          options={[
                            { value: 'auto', label: 'Auto (Recommended)' },
                            { value: '1000', label: '1 Mbps (Low)' },
                            { value: '5000', label: '5 Mbps (Medium)' },
                            { value: '10000', label: '10 Mbps (High)' },
                            { value: '25000', label: '25 Mbps (Ultra)' }
                          ]}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Color Space</label>
                        <Select
                          value={project?.settings?.colorSpace}
                          onChange={(e) => handleSettingsUpdate({ colorSpace: e?.target?.value })}
                          options={[
                            { value: 'rec709', label: 'Rec. 709 (Standard)' },
                            { value: 'rec2020', label: 'Rec. 2020 (HDR)' },
                            { value: 'srgb', label: 'sRGB (Web)' }
                          ]}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/30 border border-border rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Icon name="Info" size={20} className="text-primary mt-0.5" />
                      <div>
                        <h4 className="font-medium text-foreground">Platform Recommendations</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          Based on your selected platform ({project?.platform}), we recommend using specific settings for optimal performance.
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => {
                            // Apply platform-specific settings
                            const platformSettings = {
                              youtube: { resolution: '1920x1080', framerate: 30, format: 'mp4' },
                              tiktok: { resolution: '1080x1920', framerate: 30, format: 'mp4' },
                              instagram: { resolution: '1080x1080', framerate: 30, format: 'mp4' }
                            };
                            
                            const settings = platformSettings?.[project?.platform] || {};
                            handleSettingsUpdate(settings);
                          }}
                        >
                          Apply Recommended Settings
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sharing Settings */}
              {activeTab === 'sharing' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">Project Sharing</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Public Project</h4>
                          <p className="text-sm text-muted-foreground">Anyone with the link can view this project</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={project?.permissions?.isPublic}
                            onChange={(e) => handlePermissionsUpdate({ isPublic: e?.target?.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Allow Comments</h4>
                          <p className="text-sm text-muted-foreground">Enable comments and feedback on this project</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={project?.permissions?.allowComments}
                            onChange={(e) => handlePermissionsUpdate({ allowComments: e?.target?.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-foreground">Collaborators</h3>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="Plus"
                        iconPosition="left"
                        iconSize={16}
                        onClick={() => {
                          const email = prompt('Enter collaborator email:');
                          const role = prompt('Enter role (editor/viewer):') || 'viewer';
                          if (email) {
                            addCollaborator(email, role);
                          }
                        }}
                      >
                        Add Collaborator
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <Icon name="Crown" size={14} color="white" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{project?.permissions?.owner}</p>
                            <p className="text-sm text-muted-foreground">Owner</p>
                          </div>
                        </div>
                      </div>

                      {project?.permissions?.collaborators?.map((collaborator) => (
                        <div key={collaborator?.email} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                              <Icon name="User" size={14} className="text-muted-foreground" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{collaborator?.email}</p>
                              <p className="text-sm text-muted-foreground capitalize">{collaborator?.role}</p>
                            </div>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeCollaborator(collaborator?.email)}
                            iconName="X"
                            iconSize={14}
                          />
                        </div>
                      ))}

                      {(!project?.permissions?.collaborators || project?.permissions?.collaborators?.length === 0) && (
                        <div className="text-center py-8 text-muted-foreground">
                          <Icon name="Users" size={48} className="mx-auto mb-4 opacity-30" />
                          <p>No collaborators added yet</p>
                          <p className="text-sm">Invite team members to work on this project</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Export Settings */}
              {activeTab === 'export' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">Export Configuration</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Include Watermark</h4>
                          <p className="text-sm text-muted-foreground">Add your brand watermark to exported videos</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={project?.export?.watermark}
                            onChange={(e) => handleExportUpdate({ watermark: e?.target?.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">End Screen</h4>
                          <p className="text-sm text-muted-foreground">Show branding and call-to-action at the end</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={project?.export?.endScreen}
                            onChange={(e) => handleExportUpdate({ endScreen: e?.target?.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Include Credits</h4>
                          <p className="text-sm text-muted-foreground">Add creator credits to the exported video</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={project?.export?.credits}
                            onChange={(e) => handleExportUpdate({ credits: e?.target?.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Brand Logo</label>
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                          {project?.export?.brandLogo ? (
                            <div className="space-y-2">
                              <img
                                src={project?.export?.brandLogo}
                                alt="Brand Logo"
                                className="w-16 h-16 object-contain mx-auto"
                              />
                              <p className="text-sm text-foreground">Brand logo uploaded</p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleExportUpdate({ brandLogo: null })}
                              >
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Icon name="Upload" size={24} className="mx-auto text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">
                                Upload your brand logo (PNG, JPG, SVG)
                              </p>
                              <label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e?.target?.files?.[0];
                                    if (file) {
                                      handleExportUpdate({ brandLogo: URL.createObjectURL(file) });
                                    }
                                  }}
                                />
                                <Button variant="outline" size="sm" className="cursor-pointer">
                                  Choose File
                                </Button>
                              </label>
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Custom Thumbnail</label>
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                          {project?.export?.customThumbnail ? (
                            <div className="space-y-2">
                              <img
                                src={project?.export?.customThumbnail}
                                alt="Custom Thumbnail"
                                className="w-32 h-18 object-cover mx-auto rounded"
                              />
                              <p className="text-sm text-foreground">Custom thumbnail uploaded</p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleExportUpdate({ customThumbnail: null })}
                              >
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <Icon name="Image" size={24} className="mx-auto text-muted-foreground" />
                              <p className="text-sm text-muted-foreground">
                                Upload a custom thumbnail (1280×720 recommended)
                              </p>
                              <label>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e?.target?.files?.[0];
                                    if (file) {
                                      handleExportUpdate({ customThumbnail: URL.createObjectURL(file) });
                                    }
                                  }}
                                />
                                <Button variant="outline" size="sm" className="cursor-pointer">
                                  Choose Image
                                </Button>
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSettings;