import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ClipLibrary = ({ 
  activeTab, 
  clips = [], 
  onAddClip, 
  onClipSelect, 
  selectedClip 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [draggedItem, setDraggedItem] = useState(null);

  const filteredClips = clips?.filter(clip => 
    clip?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const mockEffects = [
    { id: 'fade_in', name: 'Fade In', icon: 'TrendingUp', category: 'transition' },
    { id: 'fade_out', name: 'Fade Out', icon: 'TrendingDown', category: 'transition' },
    { id: 'brightness', name: 'Brightness', icon: 'Sun', category: 'color' },
    { id: 'contrast', name: 'Contrast', icon: 'Circle', category: 'color' },
    { id: 'blur', name: 'Blur', icon: 'Layers', category: 'filter' },
    { id: 'sharpen', name: 'Sharpen', icon: 'Focus', category: 'filter' },
    { id: 'zoom_in', name: 'Zoom In', icon: 'ZoomIn', category: 'motion' },
    { id: 'zoom_out', name: 'Zoom Out', icon: 'ZoomOut', category: 'motion' }
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event?.target?.files || []);
    
    files?.forEach(file => {
      const isVideo = file?.type?.startsWith('video/');
      const isAudio = file?.type?.startsWith('audio/');
      const isImage = file?.type?.startsWith('image/');
      
      if (isVideo || isAudio || isImage) {
        const url = URL.createObjectURL(file);
        const newClip = {
          name: file?.name?.replace(/\.[^/.]+$/, ''),
          type: isVideo ? 'video' : isAudio ? 'audio' : 'image',
          url: url,
          duration: isImage ? 5 : 30, // Default durations
          thumbnail: isVideo || isImage ? url : null,
          file: file
        };
        
        onAddClip?.(newClip);
      }
    });
    
    // Reset input
    event.target.value = '';
  };

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e?.dataTransfer?.setData('text/plain', item?.id);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const renderClipItem = (clip) => {
    const isSelected = selectedClip?.id === clip?.id;
    
    return (
      <div
        key={clip?.id}
        className={`group relative p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
          isSelected 
            ? 'border-primary bg-primary/10' :'border-border bg-background hover:border-primary/50'
        }`}
        onClick={() => onClipSelect?.(clip)}
        draggable
        onDragStart={(e) => handleDragStart(e, clip)}
        onDragEnd={handleDragEnd}
      >
        {/* Thumbnail */}
        <div className="aspect-video bg-muted rounded-md mb-2 overflow-hidden">
          {clip?.thumbnail ? (
            <img
              src={clip?.thumbnail}
              alt={clip?.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className="w-full h-full flex items-center justify-center">
            <Icon 
              name={clip?.type === 'video' ? 'Video' : clip?.type === 'audio' ? 'Volume2' : 'Image'} 
              size={24} 
              className="text-muted-foreground" 
            />
          </div>
        </div>

        {/* Clip Info */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground truncate">{clip?.name}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="capitalize">{clip?.type}</span>
            {clip?.duration && (
              <span>
                {Math.floor(clip?.duration / 60)}:{(clip?.duration % 60)?.toString()?.padStart(2, '0')}
              </span>
            )}
          </div>
        </div>

        {/* Drag Indicator */}
        {draggedItem?.id === clip?.id && (
          <div className="absolute inset-0 bg-primary/20 border-2 border-dashed border-primary rounded-lg flex items-center justify-center">
            <Icon name="Move" size={20} className="text-primary" />
          </div>
        )}
      </div>
    );
  };

  const renderEffectItem = (effect) => {
    return (
      <div
        key={effect?.id}
        className="group relative p-3 rounded-lg border border-border bg-background hover:border-primary/50 cursor-pointer transition-all duration-200 hover:shadow-sm"
        draggable
        onDragStart={(e) => handleDragStart(e, effect)}
        onDragEnd={handleDragEnd}
      >
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={effect?.icon} size={16} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">{effect?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{effect?.category}</p>
          </div>
        </div>

        {/* Drag Indicator */}
        {draggedItem?.id === effect?.id && (
          <div className="absolute inset-0 bg-primary/20 border-2 border-dashed border-primary rounded-lg flex items-center justify-center">
            <Icon name="Move" size={16} className="text-primary" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Search */}
      <div className="p-4 border-b border-border">
        <Input
          type="text"
          placeholder="Search media..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="w-full"
          iconName="Search"
        />
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'clips' ? (
          <div className="p-4 space-y-4">
            {/* Upload Section */}
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
              <Icon name="Upload" size={24} className="mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-3">
                Drag files here or click to upload
              </p>
              <input
                type="file"
                multiple
                accept="video/*,audio/*,image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => document.getElementById('file-upload')?.click()}
                iconName="Plus"
                iconPosition="left"
                iconSize={16}
              >
                Add Media
              </Button>
            </div>

            {/* Clips Grid */}
            {filteredClips?.length > 0 ? (
              <div className="grid grid-cols-1 gap-3">
                {filteredClips?.map(renderClipItem)}
              </div>
            ) : (
              <div className="text-center py-8">
                <Icon name="Film" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? 'No clips found' : 'No media files yet'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload videos, audio, or images to get started
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Effects Tab */
          (<div className="p-4 space-y-3">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
              Video Effects
            </div>
            {mockEffects?.map(renderEffectItem)}
            <div className="text-center py-8 border-t border-border">
              <Icon name="Sparkles" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-sm text-muted-foreground">More effects coming soon</p>
            </div>
          </div>)
        )}
      </div>
    </div>
  );
};

export default ClipLibrary;