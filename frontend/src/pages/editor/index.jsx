import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainHeader from '../../components/ui/MainHeader';
import ProjectNavigationBreadcrumb from '../../components/ui/ProjectNavigationBreadcrumb';
import VideoPlayer from './components/VideoPlayer';
import AdvancedTimeline from './components/AdvancedTimeline';
import ClipLibrary from './components/ClipLibrary';
import EnhancedEditingToolbar from './components/EnhancedEditingToolbar';
import PropertiesPanel from './components/PropertiesPanel';
import EffectsPanel from './components/EffectsPanel';
import TransitionsPanel from './components/TransitionsPanel';
import AudioMixer from './components/AudioMixer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const VideoEditor = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [project, setProject] = useState(null);
  const [selectedClip, setSelectedClip] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [activeTab, setActiveTab] = useState('clips');
  const [showProperties, setShowProperties] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [showAudioMixer, setShowAudioMixer] = useState(false);
  const timelineRef = useRef(null);

  // Mock project data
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
    clips: [
      {
        id: "clip-1",
        name: "Opening Scene",
        type: "video",
        startTime: 0,
        endTime: 15,
        duration: 15,
        thumbnail: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=200",
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        effects: [],
        position: { x: 0, y: 0 },
        scale: 1,
        rotation: 0,
        opacity: 1
      },
      {
        id: "clip-2", 
        name: "Product Demo",
        type: "video",
        startTime: 15,
        endTime: 45,
        duration: 30,
        thumbnail: "https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=200",
        url: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4",
        effects: ["fade_in", "brightness"],
        position: { x: 0, y: 0 },
        scale: 1.2,
        rotation: 0,
        opacity: 0.9
      },
      {
        id: "clip-3",
        name: "Background Music",
        type: "audio",
        startTime: 0,
        endTime: 60,
        duration: 60,
        thumbnail: null,
        url: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
        effects: ["fade_in", "fade_out"],
        volume: 0.6
      }
    ],
    subtitles: [
      {
        id: "sub-1",
        startTime: 2,
        endTime: 5,
        text: "Welcome to our amazing product!",
        style: {
          fontSize: 24,
          color: "#ffffff",
          backgroundColor: "rgba(0,0,0,0.7)",
          position: "bottom"
        }
      },
      {
        id: "sub-2", 
        startTime: 16,
        endTime: 20,
        text: "Here\'s how it works...",
        style: {
          fontSize: 22,
          color: "#ffffff", 
          backgroundColor: "rgba(0,0,0,0.7)",
          position: "bottom"
        }
      }
    ]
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

  const handleSaveProject = () => {
    // Save project logic
    console.log('Saving project...', project);
  };

  const handleExportProject = () => {
    navigate(`/export/${projectId}`);
  };

  const handleSettingsClick = () => {
    navigate(`/project-settings/${projectId}`);
  };

  const handleClipSelect = (clip) => {
    setSelectedClip(clip);
    setCurrentTime(clip?.startTime || 0);
  };

  const handleTimelineUpdate = (time) => {
    setCurrentTime(time);
  };

  const handleAddClip = (clipData) => {
    const newClip = {
      ...clipData,
      id: `clip-${Date.now()}`,
      startTime: project?.clips?.reduce((max, clip) => Math.max(max, clip?.endTime || 0), 0),
      endTime: (project?.clips?.reduce((max, clip) => Math.max(max, clip?.endTime || 0), 0)) + (clipData?.duration || 10)
    };

    setProject(prev => ({
      ...prev,
      clips: [...(prev?.clips || []), newClip]
    }));
  };

  const handleDeleteClip = (clipId) => {
    setProject(prev => ({
      ...prev,
      clips: prev?.clips?.filter(clip => clip?.id !== clipId)
    }));
    
    if (selectedClip?.id === clipId) {
      setSelectedClip(null);
    }
  };

  const breadcrumbItems = [
    { label: 'Projects', href: '/dashboard' },
    { label: project?.name || 'Loading...', current: true }
  ];

  // Enhanced state management with undo/redo
  const saveState = (newState) => {
    setUndoStack(prev => [...prev, project]);
    setRedoStack([]);
    setProject(newState);
  };

  const handleUndo = () => {
    if (undoStack?.length === 0) return;
    
    const previousState = undoStack?.[undoStack?.length - 1];
    setRedoStack(prev => [project, ...prev]);
    setUndoStack(prev => prev?.slice(0, -1));
    setProject(previousState);
  };

  const handleRedo = () => {
    if (redoStack?.length === 0) return;
    
    const nextState = redoStack?.[0];
    setUndoStack(prev => [...prev, project]);
    setRedoStack(prev => prev?.slice(1));
    setProject(nextState);
  };

  const handleClipUpdate = (clipId, updates) => {
    const newProject = {
      ...project,
      clips: project?.clips?.map(clip => 
        clip?.id === clipId ? { ...clip, ...updates } : clip
      )
    };
    saveState(newProject);
  };

  const handleAddTransition = (transition) => {
    const clipIndex = project?.clips?.findIndex(c => c?.id === transition?.clipId);
    if (clipIndex === -1) return;

    const newProject = {
      ...project,
      clips: project?.clips?.map((clip, index) => 
        index === clipIndex 
          ? { 
              ...clip, 
              transitions: [...(clip?.transitions || []), transition] 
            } 
          : clip
      )
    };
    saveState(newProject);
  };

  const handleRemoveTransition = (transitionId) => {
    const newProject = {
      ...project,
      clips: project?.clips?.map(clip => ({
        ...clip,
        transitions: clip?.transitions?.filter(t => t?.id !== transitionId) || []
      }))
    };
    saveState(newProject);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MainHeader user={user} onLogout={handleLogout} />
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
              <Icon name="Video" size={24} color="white" />
            </div>
            <div className="text-lg font-medium text-foreground mb-2">Loading Editor...</div>
            <div className="text-sm text-muted-foreground">Preparing your project</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <MainHeader user={user} onLogout={handleLogout} />
      
      {/* Editor Header */}
      <div className="pt-16 bg-card border-b border-border">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <ProjectNavigationBreadcrumb items={breadcrumbItems} />
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>{Math.floor(project?.settings?.duration / 60)}:{(project?.settings?.duration % 60)?.toString()?.padStart(2, '0')}</span>
                <span>•</span>
                <span>{project?.settings?.resolution}</span>
                <span>•</span>
                <span>{project?.settings?.framerate}fps</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant={showAudioMixer ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setShowAudioMixer(!showAudioMixer)}
                iconName="Volume2"
                iconPosition="left"
                iconSize={16}
              >
                Mixer
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSettingsClick}
                iconName="Settings"
                iconPosition="left"
                iconSize={16}
              >
                Settings
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveProject}
                iconName="Save"
                iconPosition="left"
                iconSize={16}
              >
                Save
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleExportProject}
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 bg-card border-r border-border flex flex-col">
          <div className="flex border-b border-border">
            <button
              className={`flex-1 px-3 py-3 text-sm font-medium transition-colors ${
                activeTab === 'clips' ? 'text-foreground bg-muted' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={() => setActiveTab('clips')}
            >
              <Icon name="Film" size={16} className="mr-2" />
              Media
            </button>
            <button
              className={`flex-1 px-3 py-3 text-sm font-medium transition-colors ${
                activeTab === 'effects' ? 'text-foreground bg-muted' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={() => setActiveTab('effects')}
            >
              <Icon name="Sparkles" size={16} className="mr-2" />
              Effects
            </button>
            <button
              className={`flex-1 px-3 py-3 text-sm font-medium transition-colors ${
                activeTab === 'transitions' ? 'text-foreground bg-muted' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={() => setActiveTab('transitions')}
            >
              <Icon name="ArrowRightLeft" size={16} className="mr-2" />
              Transitions
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'clips' && (
              <ClipLibrary
                activeTab={activeTab}
                clips={project?.clips}
                onAddClip={handleAddClip}
                onClipSelect={handleClipSelect}
                selectedClip={selectedClip}
              />
            )}
            {activeTab === 'effects' && (
              <EffectsPanel
                selectedClip={selectedClip}
                onClipUpdate={handleClipUpdate}
                onAddEffect={(effect) => {
                  // Handle add effect
                  console.log('Adding effect:', effect);
                }}
                activeTab="effects"
              />
            )}
            {activeTab === 'transitions' && (
              <TransitionsPanel
                selectedClip={selectedClip}
                adjacentClips={project?.clips?.filter(clip => clip?.id !== selectedClip?.id) || []}
                onAddTransition={handleAddTransition}
                onRemoveTransition={handleRemoveTransition}
                onUpdateTransition={(transition) => {
                  // Handle transition update
                  console.log('Updating transition:', transition);
                }}
              />
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Video Player */}
          <div className="flex-1 bg-black/5 flex items-center justify-center p-6">
            <VideoPlayer
              project={project}
              currentTime={currentTime}
              isPlaying={isPlaying}
              onTimeUpdate={handleTimelineUpdate}
              onPlayPause={setIsPlaying}
              selectedClip={selectedClip}
              playbackRate={playbackRate}
            />
          </div>

          {/* Enhanced Editing Toolbar */}
          <EnhancedEditingToolbar
            selectedClip={selectedClip}
            onClipUpdate={handleClipUpdate}
            onDeleteClip={handleDeleteClip}
            zoom={zoom}
            onZoomChange={setZoom}
            onUndo={handleUndo}
            onRedo={handleRedo}
            canUndo={undoStack?.length > 0}
            canRedo={redoStack?.length > 0}
            playbackRate={playbackRate}
            onPlaybackRateChange={setPlaybackRate}
          />

          {/* Advanced Timeline */}
          <AdvancedTimeline
            ref={timelineRef}
            project={project}
            currentTime={currentTime}
            onTimeUpdate={handleTimelineUpdate}
            onClipSelect={handleClipSelect}
            selectedClip={selectedClip}
            zoom={zoom}
            onClipUpdate={handleClipUpdate}
            onDeleteClip={handleDeleteClip}
            onZoomChange={setZoom}
          />
        </div>

        {/* Right Sidebar */}
        <div className="flex">
          {/* Properties Panel */}
          {showProperties && (
            <div className="w-80 bg-card border-l border-border flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-medium text-foreground">Properties</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowProperties(false)}
                  iconName="X"
                  iconSize={16}
                />
              </div>
              
              <div className="flex-1 overflow-y-auto">
                <PropertiesPanel
                  project={project}
                  selectedClip={selectedClip}
                  onClipUpdate={handleClipUpdate}
                  onProjectUpdate={setProject}
                />
              </div>
            </div>
          )}

          {/* Audio Mixer Panel */}
          {showAudioMixer && (
            <div className="w-80 bg-card border-l border-border">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-medium text-foreground">Audio Mixer</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAudioMixer(false)}
                  iconName="X"
                  iconSize={16}
                />
              </div>
              
              <AudioMixer
                project={project}
                selectedClip={selectedClip}
                onClipUpdate={handleClipUpdate}
                onProjectUpdate={setProject}
                isPlaying={isPlaying}
              />
            </div>
          )}
        </div>

        {/* Toggle Panels Buttons */}
        {!showProperties && (
          <div className="absolute top-24 right-4 z-10">
            <Button
              variant="default"
              size="sm"
              onClick={() => setShowProperties(true)}
              iconName="Settings"
              iconSize={16}
              className="shadow-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoEditor;