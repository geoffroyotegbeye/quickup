import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainHeader from '../../components/ui/MainHeader';
import ProjectNavigationBreadcrumb from '../../components/ui/ProjectNavigationBreadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const ExportAndShare = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [project, setProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [exportSettings, setExportSettings] = useState({
    format: 'mp4',
    quality: 'high',
    resolution: '1920x1080',
    framerate: 30,
    compressionLevel: 'medium',
    includeWatermark: false,
    includeSubtitles: true
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportComplete, setExportComplete] = useState(false);
  const [shareUrl, setShareUrl] = useState(null);
  const [activeTab, setActiveTab] = useState('export');

  const mockProject = {
    id: projectId,
    name: "Summer Product Launch",
    platform: "youtube",
    status: "draft",
    settings: {
      resolution: "1920x1080",
      framerate: 30,
      duration: 185
    },
    estimatedSize: "45.2 MB",
    thumbnail: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=400"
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

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);
    setExportComplete(false);

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setExportComplete(true);
          setShareUrl(`https://share.videoeditor.com/video/${projectId}`);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleDownload = () => {
    // Simulate file download
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${project?.name}.${exportSettings?.format}`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const handleShare = (platform) => {
    const shareUrls = {
      youtube: `https://studio.youtube.com/`,
      facebook: `https://facebook.com/`,
      twitter: `https://twitter.com/compose/tweet?text=Check out my video!&url=${shareUrl}`,
      instagram: `https://instagram.com/`,
      tiktok: `https://tiktok.com/`,
      linkedin: `https://linkedin.com/`
    };

    if (shareUrls?.[platform]) {
      window.open(shareUrls?.[platform], '_blank');
    }
  };

  const copyShareUrl = () => {
    navigator.clipboard?.writeText(shareUrl);
    // Show toast notification (simplified)
    alert('Share URL copied to clipboard!');
  };

  const breadcrumbItems = [
    { label: 'Projects', href: '/dashboard' },
    { label: project?.name || 'Loading...', href: `/editor/${projectId}` },
    { label: 'Export & Share', current: true }
  ];

  const formatOptions = [
    { value: 'mp4', label: 'MP4 (Recommended)' },
    { value: 'mov', label: 'MOV (QuickTime)' },
    { value: 'avi', label: 'AVI (Windows)' },
    { value: 'webm', label: 'WebM (Web)' },
    { value: 'gif', label: 'GIF (Animation)' }
  ];

  const qualityOptions = [
    { value: 'draft', label: 'Draft (Fast, 720p)' },
    { value: 'medium', label: 'Medium (1080p)' },
    { value: 'high', label: 'High (1080p, Better Quality)' },
    { value: 'best', label: 'Best (4K, Slow)' }
  ];

  const resolutionOptions = [
    { value: '3840x2160', label: '4K (3840×2160)' },
    { value: '1920x1080', label: 'Full HD (1920×1080)' },
    { value: '1280x720', label: 'HD (1280×720)' },
    { value: '1080x1920', label: 'Vertical (1080×1920)' },
    { value: '1080x1080', label: 'Square (1080×1080)' }
  ];

  const compressionOptions = [
    { value: 'low', label: 'Low (Larger file, better quality)' },
    { value: 'medium', label: 'Medium (Balanced)' },
    { value: 'high', label: 'High (Smaller file, good quality)' }
  ];

  const socialPlatforms = [
    { id: 'youtube', name: 'YouTube', icon: 'Video', color: 'bg-red-500' },
    { id: 'facebook', name: 'Facebook', icon: 'Facebook', color: 'bg-blue-600' },
    { id: 'twitter', name: 'Twitter', icon: 'Twitter', color: 'bg-blue-400' },
    { id: 'instagram', name: 'Instagram', icon: 'Instagram', color: 'bg-pink-500' },
    { id: 'tiktok', name: 'TikTok', icon: 'Music', color: 'bg-black' },
    { id: 'linkedin', name: 'LinkedIn', icon: 'Linkedin', color: 'bg-blue-700' }
  ];

  const tabs = [
    { id: 'export', label: 'Export', icon: 'Download' },
    { id: 'share', label: 'Share', icon: 'Share2' },
    { id: 'history', label: 'History', icon: 'History' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MainHeader user={user} onLogout={handleLogout} />
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
              <Icon name="Download" size={24} color="white" />
            </div>
            <div className="text-lg font-medium text-foreground mb-2">Loading Export...</div>
            <div className="text-sm text-muted-foreground">Preparing export options</div>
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
              <h1 className="text-2xl font-semibold text-foreground mt-2">Export & Share</h1>
              <p className="text-muted-foreground">Export your video and share it across platforms</p>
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
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Preview */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-8">
              <h3 className="font-semibold text-foreground mb-4">Preview</h3>
              
              <div className="aspect-video bg-black rounded-lg overflow-hidden mb-4">
                <img
                  src={project?.thumbnail}
                  alt={project?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <p className="font-medium text-foreground">{project?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {Math.floor(project?.settings?.duration / 60)}:{(project?.settings?.duration % 60)?.toString()?.padStart(2, '0')} • {project?.settings?.resolution}
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Estimated Size</span>
                  <span className="font-medium text-foreground">{project?.estimatedSize}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Format</span>
                  <span className="font-medium text-foreground uppercase">{exportSettings?.format}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Quality</span>
                  <span className="font-medium text-foreground capitalize">{exportSettings?.quality}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg">
              {/* Tabs */}
              <div className="border-b border-border">
                <div className="flex">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                        activeTab === tab?.id
                          ? 'text-foreground bg-muted border-b-2 border-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                      onClick={() => setActiveTab(tab?.id)}
                    >
                      <div className="flex items-center justify-center space-x-2">
                        <Icon name={tab?.icon} size={16} />
                        <span>{tab?.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Export Tab */}
              {activeTab === 'export' && (
                <div className="p-6 space-y-6">
                  {!exportComplete ? (
                    <>
                      <div>
                        <h3 className="text-lg font-medium text-foreground mb-4">Export Settings</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Format</label>
                            <Select
                              value={exportSettings?.format}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, format: e?.target?.value }))}
                              options={formatOptions}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Quality</label>
                            <Select
                              value={exportSettings?.quality}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, quality: e?.target?.value }))}
                              options={qualityOptions}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Resolution</label>
                            <Select
                              value={exportSettings?.resolution}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, resolution: e?.target?.value }))}
                              options={resolutionOptions}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Compression</label>
                            <Select
                              value={exportSettings?.compressionLevel}
                              onChange={(e) => setExportSettings(prev => ({ ...prev, compressionLevel: e?.target?.value }))}
                              options={compressionOptions}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground mb-3">Additional Options</h4>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div>
                              <p className="font-medium text-foreground">Include Watermark</p>
                              <p className="text-sm text-muted-foreground">Add your brand watermark</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={exportSettings?.includeWatermark}
                                onChange={(e) => setExportSettings(prev => ({ ...prev, includeWatermark: e?.target?.checked }))}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                          </div>

                          <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                            <div>
                              <p className="font-medium text-foreground">Include Subtitles</p>
                              <p className="text-sm text-muted-foreground">Burn subtitles into video</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={exportSettings?.includeSubtitles}
                                onChange={(e) => setExportSettings(prev => ({ ...prev, includeSubtitles: e?.target?.checked }))}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Export Progress */}
                      {isExporting && (
                        <div className="bg-muted/30 border border-border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-foreground">Exporting Video...</span>
                            <span className="text-sm text-muted-foreground">{exportProgress}%</span>
                          </div>
                          <div className="w-full bg-background rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full transition-all duration-300"
                              style={{ width: `${exportProgress}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground mt-2">
                            This may take a few minutes depending on video length and quality.
                          </p>
                        </div>
                      )}

                      {/* Export Button */}
                      <div className="flex justify-end">
                        <Button
                          variant="default"
                          size="lg"
                          onClick={handleExport}
                          disabled={isExporting}
                          iconName={isExporting ? "Loader" : "Download"}
                          iconPosition="left"
                          iconSize={20}
                          className={isExporting ? "animate-spin" : ""}
                        >
                          {isExporting ? 'Exporting...' : 'Start Export'}
                        </Button>
                      </div>
                    </>
                  ) : (
                    /* Export Complete */
                    (<div className="text-center space-y-6">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <Icon name="CheckCircle" size={32} className="text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">Export Complete!</h3>
                        <p className="text-muted-foreground">Your video has been successfully exported and is ready to download.</p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Button
                          variant="default"
                          onClick={handleDownload}
                          iconName="Download"
                          iconPosition="left"
                          iconSize={16}
                        >
                          Download Video
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setActiveTab('share')}
                          iconName="Share2"
                          iconPosition="left"
                          iconSize={16}
                        >
                          Share Now
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setExportComplete(false);
                          setExportProgress(0);
                        }}
                        iconName="RefreshCw"
                        iconPosition="left"
                        iconSize={14}
                      >
                        Export Again
                      </Button>
                    </div>)
                  )}
                </div>
              )}

              {/* Share Tab */}
              {activeTab === 'share' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">Share Your Video</h3>
                    
                    {shareUrl && (
                      <div className="bg-muted/30 border border-border rounded-lg p-4 mb-6">
                        <label className="block text-sm font-medium text-foreground mb-2">Share URL</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={shareUrl}
                            readOnly
                            className="flex-1 p-2 text-sm border border-border rounded bg-background"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={copyShareUrl}
                            iconName="Copy"
                            iconSize={16}
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {socialPlatforms?.map((platform) => (
                        <button
                          key={platform?.id}
                          onClick={() => handleShare(platform?.id)}
                          className={`p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-center`}
                          disabled={!shareUrl}
                        >
                          <div className={`w-12 h-12 ${platform?.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                            <Icon name={platform?.icon} size={20} color="white" />
                          </div>
                          <p className="font-medium text-foreground">{platform?.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {!shareUrl && (
                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="Share2" size={48} className="mx-auto mb-4 opacity-30" />
                      <p>Export your video first to enable sharing</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveTab('export')}
                        className="mt-3"
                      >
                        Go to Export
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-4">Export History</h3>
                    
                    <div className="space-y-3">
                      {[
                        {
                          date: '2025-01-01 15:30',
                          format: 'MP4',
                          quality: 'High',
                          size: '45.2 MB',
                          status: 'completed'
                        },
                        {
                          date: '2024-12-31 10:15',
                          format: 'MOV',
                          quality: 'Best',
                          size: '89.1 MB',
                          status: 'completed'
                        },
                        {
                          date: '2024-12-30 08:45',
                          format: 'MP4',
                          quality: 'Medium',
                          size: '28.7 MB',
                          status: 'failed'
                        }
                      ]?.map((export_, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              export_?.status === 'completed' 
                                ? 'bg-green-100 text-green-600' :'bg-red-100 text-red-600'
                            }`}>
                              <Icon 
                                name={export_?.status === 'completed' ? 'CheckCircle' : 'XCircle'} 
                                size={20} 
                              />
                            </div>
                            
                            <div>
                              <p className="font-medium text-foreground">
                                {export_?.format} • {export_?.quality} Quality
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {export_?.date} • {export_?.size}
                              </p>
                            </div>
                          </div>
                          
                          {export_?.status === 'completed' && (
                            <Button
                              variant="outline"
                              size="sm"
                              iconName="Download"
                              iconSize={14}
                              onClick={handleDownload}
                            >
                              Download
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="text-center py-8 text-muted-foreground">
                      <Icon name="History" size={48} className="mx-auto mb-4 opacity-30" />
                      <p>All your exports will appear here</p>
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

export default ExportAndShare;