import React, { forwardRef, useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AdvancedTimeline = forwardRef(({ 
  project, 
  currentTime,
  onTimeUpdate,
  onClipSelect,
  selectedClip,
  zoom,
  onClipUpdate,
  onDeleteClip,
  onZoomChange
}, ref) => {
  const timelineRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [draggedClip, setDraggedClip] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [selectedClips, setSelectedClips] = useState([]);
  const [contextMenu, setContextMenu] = useState(null);

  const totalDuration = project?.settings?.duration || 300;
  const pixelsPerSecond = zoom * 10;
  const timelineWidth = totalDuration * pixelsPerSecond;

  // Enhanced timeline controls with keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case '=': case'+':
            e?.preventDefault();
            onZoomChange?.(Math.min(4, zoom + 0.25));
            break;
          case '-':
            e?.preventDefault();
            onZoomChange?.(Math.max(0.25, zoom - 0.25));
            break;
          case '0':
            e?.preventDefault();
            onZoomChange?.(1);
            break;
        }
      }

      switch (e?.key) {
        case ' ':
          e?.preventDefault();
          break;
        case 'Delete':
        case 'Backspace':
          if (selectedClip) {
            onDeleteClip?.(selectedClip?.id);
          }
          break;
        case 'Home':
          onTimeUpdate?.(0);
          break;
        case 'End':
          onTimeUpdate?.(totalDuration);
          break;
        case 'ArrowLeft':
          onTimeUpdate?.(Math.max(0, currentTime - 1));
          break;
        case 'ArrowRight':
          onTimeUpdate?.(Math.min(totalDuration, currentTime + 1));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [zoom, onZoomChange, selectedClip, onDeleteClip, onTimeUpdate, currentTime, totalDuration]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 30);
    return `${mins}:${secs?.toString()?.padStart(2, '0')}:${frames?.toString()?.padStart(2, '0')}`;
  };

  // Enhanced timeline click with precise cursor positioning
  const handleTimelineClick = useCallback((e) => {
    if (!timelineRef?.current || isDragging) return;
    
    const rect = timelineRef?.current?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const scrollLeft = timelineRef?.current?.scrollLeft;
    let clickTime = (x + scrollLeft) / pixelsPerSecond;
    
    // Snap to grid if enabled
    if (snapToGrid) {
      const snapInterval = zoom > 2 ? 0.1 : zoom > 1 ? 0.5 : 1;
      clickTime = Math.round(clickTime / snapInterval) * snapInterval;
    }
    
    onTimeUpdate?.(Math.max(0, Math.min(clickTime, totalDuration)));
  }, [timelineRef, isDragging, pixelsPerSecond, snapToGrid, zoom, onTimeUpdate, totalDuration]);

  // Enhanced scrolling with momentum and smooth scrolling
  const handleTimelineScroll = useCallback((direction) => {
    if (!timelineRef?.current) return;
    
    const scrollAmount = 100;
    const currentScroll = timelineRef?.current?.scrollLeft;
    const targetScroll = direction === 'left' 
      ? Math.max(0, currentScroll - scrollAmount)
      : Math.min(timelineWidth - timelineRef?.current?.clientWidth, currentScroll + scrollAmount);
    
    timelineRef?.current?.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  }, [timelineRef, timelineWidth]);

  // Wheel scroll handling for horizontal scrolling and zooming
  const handleWheel = useCallback((e) => {
    if (!timelineRef?.current) return;
    
    if (e?.ctrlKey || e?.metaKey) {
      // Zoom with Ctrl + Scroll
      e?.preventDefault();
      const zoomDelta = e?.deltaY > 0 ? -0.25 : 0.25;
      onZoomChange?.(Math.max(0.25, Math.min(4, zoom + zoomDelta)));
    } else if (e?.shiftKey) {
      // Horizontal scroll with Shift + Scroll
      e?.preventDefault();
      timelineRef?.current?.scrollTo({
        left: timelineRef?.current?.scrollLeft + e?.deltaY,
        behavior: 'smooth'
      });
    }
  }, [zoom, onZoomChange]);

  const handleClipClick = (clip, e) => {
    e?.stopPropagation();
    
    if (e?.ctrlKey || e?.metaKey) {
      // Multi-select mode
      if (selectedClips?.includes(clip?.id)) {
        setSelectedClips(prev => prev?.filter(id => id !== clip?.id));
      } else {
        setSelectedClips(prev => [...prev, clip?.id]);
      }
    } else {
      setSelectedClips([clip?.id]);
      onClipSelect?.(clip);
    }
  };

  const handleContextMenu = (e, clip) => {
    e?.preventDefault();
    setContextMenu({
      x: e?.clientX,
      y: e?.clientY,
      clip: clip
    });
  };

  const getClipColor = (clip) => {
    const colors = {
      video: 'from-blue-500 to-blue-600',
      audio: 'from-green-500 to-green-600',
      image: 'from-purple-500 to-purple-600',
      text: 'from-yellow-500 to-yellow-600'
    };
    return colors?.[clip?.type] || 'from-gray-500 to-gray-600';
  };

  const renderTimeRuler = () => {
    const marks = [];
    const step = zoom > 3 ? 0.5 : zoom > 2 ? 1 : zoom > 1 ? 5 : 10;
    
    for (let i = 0; i <= totalDuration; i += step) {
      const isMajor = i % (step * 5) === 0;
      marks?.push(
        <div
          key={i}
          className="absolute flex flex-col items-center"
          style={{ left: i * pixelsPerSecond }}
        >
          <div className={`w-px bg-border ${isMajor ? 'h-6' : 'h-3'}`} />
          {isMajor && (
            <span className="text-xs text-muted-foreground mt-1 font-mono">
              {formatTime(i)}
            </span>
          )}
        </div>
      );
    }
    
    return marks;
  };

  const renderPlayhead = () => (
    <motion.div
      className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-30 pointer-events-none"
      style={{ left: currentTime * pixelsPerSecond }}
      initial={false}
      animate={{ left: currentTime * pixelsPerSecond }}
      transition={{ type: 'tween', duration: 0.1 }}
    >
      <div className="absolute -top-2 -left-2 w-4 h-4 bg-red-500 rounded-full shadow-lg">
        <div className="absolute inset-1 bg-red-400 rounded-full" />
      </div>
      <div className="absolute top-0 w-0.5 h-full bg-gradient-to-b from-red-500 to-red-600 shadow-sm" />
    </motion.div>
  );

  const renderClip = (clip, trackIndex = 0, layerIndex = 0) => {
    const clipWidth = Math.max((clip?.duration || 0) * pixelsPerSecond, 30);
    const clipLeft = (clip?.startTime || 0) * pixelsPerSecond;
    const isSelected = selectedClip?.id === clip?.id || selectedClips?.includes(clip?.id);
    
    return (
      <motion.div
        key={clip?.id}
        className={`absolute h-14 rounded-lg border-2 cursor-move transition-all duration-200 hover:shadow-lg bg-gradient-to-r ${getClipColor(clip)} ${
          isSelected ? 'ring-2 ring-primary ring-offset-1 border-primary' : 'border-white/20'
        } group overflow-hidden`}
        style={{
          left: clipLeft,
          width: clipWidth,
          top: 40 + (trackIndex * 70) + (layerIndex * 20)
        }}
        onClick={(e) => handleClipClick(clip, e)}
        onContextMenu={(e) => handleContextMenu(e, clip)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        layout
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
        {/* Clip Content */}
        <div className="relative p-2 h-full flex items-center justify-between text-white overflow-hidden">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate">{clip?.name}</p>
            <div className="flex items-center mt-1 space-x-2">
              <Icon 
                name={clip?.type === 'video' ? 'Video' : clip?.type === 'audio' ? 'Volume2' : 'Image'} 
                size={10} 
                className="opacity-75" 
              />
              <span className="text-xs opacity-75 font-mono">{formatTime(clip?.duration)}</span>
              {clip?.effects?.length > 0 && (
                <Icon name="Sparkles" size={10} className="opacity-75" />
              )}
            </div>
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
        {/* Waveform visualization for audio clips */}
        {clip?.type === 'audio' && (
          <div className="absolute bottom-1 left-2 right-2 h-4 flex items-end space-x-px">
            {Array.from({ length: Math.floor(clipWidth / 3) }, (_, i) => (
              <div
                key={i}
                className="bg-white/40 rounded-sm"
                style={{
                  height: `${Math.random() * 100}%`,
                  width: '2px'
                }}
              />
            ))}
          </div>
        )}
        {/* Resize handles */}
        {isSelected && clipWidth > 40 && (
          <>
            <div className="absolute left-0 top-0 w-2 h-full bg-primary cursor-ew-resize opacity-75 hover:opacity-100" />
            <div className="absolute right-0 top-0 w-2 h-full bg-primary cursor-ew-resize opacity-75 hover:opacity-100" />
          </>
        )}
        {/* Transition indicators */}
        {clip?.transition && (
          <div className="absolute -right-1 top-1 w-2 h-2 bg-yellow-400 rounded-full border border-white/50" />
        )}
      </motion.div>
    );
  };

  const renderTracks = () => {
    const videoClips = project?.clips?.filter(clip => clip?.type === 'video') || [];
    const audioClips = project?.clips?.filter(clip => clip?.type === 'audio') || [];
    const imageClips = project?.clips?.filter(clip => clip?.type === 'image') || [];
    
    return (
      <div className="relative">
        {/* Video Tracks */}
        <div className="relative h-20 border-b border-border bg-slate-50/50">
          <div className="absolute left-2 top-2 text-xs font-semibold text-muted-foreground flex items-center">
            <Icon name="Video" size={14} className="mr-1" />
            Video Track 1
          </div>
          {videoClips?.map((clip) => renderClip(clip, 0, 0))}
        </div>
        <div className="relative h-20 border-b border-border bg-slate-50/30">
          <div className="absolute left-2 top-2 text-xs font-semibold text-muted-foreground flex items-center">
            <Icon name="Video" size={14} className="mr-1" />
            Video Track 2
          </div>
          {imageClips?.map((clip) => renderClip(clip, 1, 0))}
        </div>
        {/* Audio Tracks */}
        <div className="relative h-16 border-b border-border bg-emerald-50/30">
          <div className="absolute left-2 top-2 text-xs font-semibold text-muted-foreground flex items-center">
            <Icon name="Volume2" size={14} className="mr-1" />
            Audio Track 1
          </div>
          {audioClips?.map((clip) => renderClip(clip, 2, 0))}
        </div>
        {/* Subtitle Track */}
        <div className="relative h-12 border-b border-border bg-yellow-50/30">
          <div className="absolute left-2 top-2 text-xs font-semibold text-muted-foreground flex items-center">
            <Icon name="Type" size={14} className="mr-1" />
            Subtitles
          </div>
          {project?.subtitles?.map((subtitle, index) => (
            <motion.div
              key={subtitle?.id || index}
              className="absolute h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 border border-yellow-600 rounded px-2 flex items-center cursor-pointer hover:shadow-md"
              style={{
                left: (subtitle?.startTime || 0) * pixelsPerSecond,
                width: Math.max(((subtitle?.endTime || 0) - (subtitle?.startTime || 0)) * pixelsPerSecond, 50),
                top: 16
              }}
              whileHover={{ scale: 1.02 }}
              layout
            >
              <span className="text-xs text-gray-800 truncate font-medium">{subtitle?.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  };

  // Context Menu Component
  const renderContextMenu = () => {
    if (!contextMenu) return null;

    return (
      <div
        className="fixed bg-card border border-border rounded-lg shadow-lg py-2 z-50 min-w-40"
        style={{ left: contextMenu?.x, top: contextMenu?.y }}
      >
        <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center">
          <Icon name="Copy" size={14} className="mr-2" />
          Copy
        </button>
        <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center">
          <Icon name="Scissors" size={14} className="mr-2" />
          Cut
        </button>
        <button className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center">
          <Icon name="Split" size={14} className="mr-2" />
          Split
        </button>
        <div className="border-t border-border my-1" />
        <button 
          className="w-full px-4 py-2 text-left text-sm hover:bg-muted text-red-600 flex items-center"
          onClick={() => {
            onDeleteClip?.(contextMenu?.clip?.id);
            setContextMenu(null);
          }}
        >
          <Icon name="Trash2" size={14} className="mr-2" />
          Delete
        </button>
      </div>
    );
  };

  useEffect(() => {
    if (ref) {
      ref.current = timelineRef?.current;
    }
  }, [ref]);

  // Close context menu on click outside
  useEffect(() => {
    const handleClickOutside = () => setContextMenu(null);
    if (contextMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [contextMenu]);

  return (
    <div className="h-80 bg-card border-t border-border flex flex-col">
      {/* Enhanced Timeline Controls */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-semibold text-foreground">Timeline</span>
          
          <div className="flex items-center space-x-2">
            <Button
              variant={snapToGrid ? 'default' : 'ghost'}
              size="xs"
              iconName="Grid3x3"
              iconSize={14}
              onClick={() => setSnapToGrid(!snapToGrid)}
              title="Snap to Grid (G)"
            />
            
            <Button
              variant={multiSelectMode ? 'default' : 'ghost'}
              size="xs"
              iconName="MousePointer2"
              iconSize={14}
              onClick={() => setMultiSelectMode(!multiSelectMode)}
              title="Multi-Select Mode (M)"
            />
          </div>

          <div className="flex items-center space-x-1 bg-background rounded px-2 py-1">
            <Button
              variant="ghost"
              size="xs"
              iconName="ZoomOut"
              iconSize={12}
              disabled={zoom <= 0.25}
              onClick={() => onZoomChange?.(Math.max(0.25, zoom - 0.25))}
            />
            <span className="text-xs text-muted-foreground px-2 font-mono min-w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="xs"
              iconName="ZoomIn"
              iconSize={12}
              disabled={zoom >= 4}
              onClick={() => onZoomChange?.(Math.min(4, zoom + 0.25))}
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="xs"
              iconName="ChevronLeft"
              iconSize={14}
              onClick={() => handleTimelineScroll('left')}
              title="Scroll Left"
            />
            <Button
              variant="ghost"
              size="xs"
              iconName="ChevronRight"
              iconSize={14}
              onClick={() => handleTimelineScroll('right')}
              title="Scroll Right"
            />
          </div>
          
          <div className="h-4 w-px bg-border" />
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="xs"
              iconName="SkipBack"
              iconSize={14}
              onClick={() => onTimeUpdate?.(0)}
              title="Go to Start (Home)"
            />
            <Button
              variant="ghost"
              size="xs"
              iconName="RotateCcw"
              iconSize={14}
              onClick={() => onTimeUpdate?.(Math.max(0, currentTime - 5))}
              title="Back 5s"
            />
            <Button
              variant="ghost"
              size="xs"
              iconName="RotateCw"
              iconSize={14}
              onClick={() => onTimeUpdate?.(Math.min(totalDuration, currentTime + 5))}
              title="Forward 5s"
            />
            <Button
              variant="ghost"
              size="xs"
              iconName="SkipForward"
              iconSize={14}
              onClick={() => onTimeUpdate?.(totalDuration)}
              title="Go to End (End)"
            />
          </div>

          <div className="text-xs font-mono text-muted-foreground bg-background px-2 py-1 rounded">
            {formatTime(currentTime)} / {formatTime(totalDuration)}
          </div>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 relative overflow-hidden">
        <div
          ref={timelineRef}
          className="h-full overflow-x-auto overflow-y-auto cursor-crosshair scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
          onClick={handleTimelineClick}
          onWheel={handleWheel}
          style={{ scrollbarWidth: 'thin' }}
        >
          <div
            className="relative h-full bg-gradient-to-b from-gray-50 to-gray-100"
            style={{ width: Math.max(timelineWidth, 1000) }}
          >
            {/* Time Ruler */}
            <div className="relative h-10 border-b border-border bg-white shadow-sm sticky top-0 z-10">
              {renderTimeRuler()}
            </div>

            {/* Tracks */}
            {renderTracks()}

            {/* Playhead */}
            {renderPlayhead()}
          </div>
        </div>
      </div>

      {/* Context Menu */}
      {renderContextMenu()}
    </div>
  );
});

AdvancedTimeline.displayName = 'AdvancedTimeline';

export default AdvancedTimeline;