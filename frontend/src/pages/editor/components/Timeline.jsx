import React, { forwardRef, useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Timeline = forwardRef(({ 
  project, 
  currentTime,
  onTimeUpdate,
  onClipSelect,
  selectedClip,
  zoom,
  onClipUpdate,
  onDeleteClip,
  onZoomChange // Add this missing prop
}, ref) => {
  const timelineRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedClip, setDraggedClip] = useState(null);

  const totalDuration = project?.settings?.duration || 300;
  const pixelsPerSecond = zoom * 10;
  const timelineWidth = totalDuration * pixelsPerSecond;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleTimelineClick = (e) => {
    if (!timelineRef?.current) return;
    
    const rect = timelineRef?.current?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const scrollLeft = timelineRef?.current?.scrollLeft;
    const clickTime = (x + scrollLeft) / pixelsPerSecond;
    
    onTimeUpdate?.(Math.max(0, Math.min(clickTime, totalDuration)));
  };

  const handleClipClick = (clip, e) => {
    e?.stopPropagation();
    onClipSelect?.(clip);
  };

  const getClipColor = (clip) => {
    switch (clip?.type) {
      case 'video':
        return 'bg-blue-500 border-blue-600';
      case 'audio':
        return 'bg-green-500 border-green-600';
      case 'image':
        return 'bg-purple-500 border-purple-600';
      default:
        return 'bg-gray-500 border-gray-600';
    }
  };

  const renderTimeRuler = () => {
    const marks = [];
    const step = zoom > 2 ? 1 : zoom > 1 ? 5 : 10;
    
    for (let i = 0; i <= totalDuration; i += step) {
      marks?.push(
        <div
          key={i}
          className="absolute flex flex-col items-center"
          style={{ left: i * pixelsPerSecond }}
        >
          <div className="w-px h-3 bg-border" />
          <span className="text-xs text-muted-foreground mt-1">
            {formatTime(i)}
          </span>
        </div>
      );
    }
    
    return marks;
  };

  const renderPlayhead = () => (
    <div
      className="absolute top-0 bottom-0 w-px bg-primary z-20 pointer-events-none"
      style={{ left: currentTime * pixelsPerSecond }}
    >
      <div className="absolute -top-2 -left-1 w-3 h-3 bg-primary rounded-full" />
    </div>
  );

  const renderClip = (clip, trackIndex = 0) => {
    const clipWidth = (clip?.duration || 0) * pixelsPerSecond;
    const clipLeft = (clip?.startTime || 0) * pixelsPerSecond;
    const isSelected = selectedClip?.id === clip?.id;
    
    return (
      <div
        key={clip?.id}
        className={`absolute h-12 rounded border-2 cursor-pointer transition-all duration-200 hover:opacity-90 ${getClipColor(clip)} ${
          isSelected ? 'ring-2 ring-primary ring-offset-1' : ''
        }`}
        style={{
          left: clipLeft,
          width: Math.max(clipWidth, 20),
          top: 40 + (trackIndex * 60)
        }}
        onClick={(e) => handleClipClick(clip, e)}
        onContextMenu={(e) => {
          e?.preventDefault();
          // Add context menu logic here
        }}
      >
        <div className="p-2 h-full flex items-center justify-between text-white overflow-hidden">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">{clip?.name}</p>
            {clip?.type === 'video' && (
              <div className="flex items-center mt-1">
                <Icon name="Video" size={10} className="mr-1" />
                <span className="text-xs opacity-75">{formatTime(clip?.duration)}</span>
              </div>
            )}
            {clip?.type === 'audio' && (
              <div className="flex items-center mt-1">
                <Icon name="Volume2" size={10} className="mr-1" />
                <span className="text-xs opacity-75">{formatTime(clip?.duration)}</span>
              </div>
            )}
          </div>
          
          {isSelected && (
            <Button
              variant="ghost"
              size="xs"
              onClick={(e) => {
                e?.stopPropagation();
                onDeleteClip?.(clip?.id);
              }}
              iconName="X"
              iconSize={10}
              className="text-white hover:text-red-300 opacity-75 hover:opacity-100"
            />
          )}
        </div>
        {/* Resize handles */}
        {isSelected && (
          <>
            <div className="absolute left-0 top-0 w-1 h-full bg-primary cursor-ew-resize" />
            <div className="absolute right-0 top-0 w-1 h-full bg-primary cursor-ew-resize" />
          </>
        )}
      </div>
    );
  };

  const renderTracks = () => {
    const videoClips = project?.clips?.filter(clip => clip?.type === 'video') || [];
    const audioClips = project?.clips?.filter(clip => clip?.type === 'audio') || [];
    
    return (
      <div className="relative">
        {/* Video Track */}
        <div className="relative h-16 border-b border-border">
          <div className="absolute left-2 top-2 text-xs font-medium text-muted-foreground">
            Video Track
          </div>
          {videoClips?.map((clip) => renderClip(clip, 0))}
        </div>

        {/* Audio Track */}
        <div className="relative h-16 border-b border-border">
          <div className="absolute left-2 top-2 text-xs font-medium text-muted-foreground">
            Audio Track
          </div>
          {audioClips?.map((clip) => renderClip(clip, 0))}
        </div>

        {/* Subtitle Track */}
        <div className="relative h-12 border-b border-border">
          <div className="absolute left-2 top-2 text-xs font-medium text-muted-foreground">
            Subtitles
          </div>
          {project?.subtitles?.map((subtitle, index) => (
            <div
              key={subtitle?.id || index}
              className="absolute h-8 bg-yellow-500 border border-yellow-600 rounded px-2 flex items-center cursor-pointer hover:opacity-90"
              style={{
                left: (subtitle?.startTime || 0) * pixelsPerSecond,
                width: Math.max(((subtitle?.endTime || 0) - (subtitle?.startTime || 0)) * pixelsPerSecond, 40),
                top: 16
              }}
            >
              <span className="text-xs text-white truncate">{subtitle?.text}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (ref) {
      ref.current = timelineRef?.current;
    }
  }, [ref]);

  return (
    <div className="h-64 bg-card border-t border-border flex flex-col">
      {/* Timeline Controls */}
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center space-x-3">
          <span className="text-sm font-medium text-foreground">Timeline</span>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="xs"
              iconName="ZoomOut"
              iconSize={14}
              disabled={zoom <= 0.5}
              onClick={() => onZoomChange?.(Math.max(0.5, zoom - 0.5))}
            />
            <span className="text-xs text-muted-foreground px-2">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="xs"
              iconName="ZoomIn"
              iconSize={14}
              disabled={zoom >= 3}
              onClick={() => onZoomChange?.(Math.min(3, zoom + 0.5))}
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="xs"
            iconName="SkipBack"
            iconSize={14}
            onClick={() => onTimeUpdate?.(0)}
          />
          <Button
            variant="ghost"
            size="xs"
            iconName="RotateCcw"
            iconSize={14}
            onClick={() => onTimeUpdate?.(Math.max(0, currentTime - 5))}
          />
          <Button
            variant="ghost"
            size="xs"
            iconName="RotateCw"
            iconSize={14}
            onClick={() => onTimeUpdate?.(Math.min(totalDuration, currentTime + 5))}
          />
          <Button
            variant="ghost"
            size="xs"
            iconName="SkipForward"
            iconSize={14}
            onClick={() => onTimeUpdate?.(totalDuration)}
          />
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 relative overflow-hidden">
        <div
          ref={timelineRef}
          className="h-full overflow-x-auto overflow-y-hidden cursor-pointer"
          onClick={handleTimelineClick}
          style={{ scrollbarWidth: 'thin' }}
        >
          <div
            className="relative h-full bg-muted/30"
            style={{ width: Math.max(timelineWidth, 800) }}
          >
            {/* Time Ruler */}
            <div className="relative h-8 border-b border-border bg-background">
              {renderTimeRuler()}
            </div>

            {/* Tracks */}
            {renderTracks()}

            {/* Playhead */}
            {renderPlayhead()}
          </div>
        </div>
      </div>
    </div>
  );
});

Timeline.displayName = 'Timeline';

export default Timeline;