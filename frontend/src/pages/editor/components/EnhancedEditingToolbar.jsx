import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EnhancedEditingToolbar = ({ 
  selectedClip, 
  onClipUpdate, 
  onDeleteClip, 
  zoom, 
  onZoomChange,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  playbackRate,
  onPlaybackRateChange
}) => {
  const [activeAction, setActiveAction] = useState(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [clipboard, setClipboard] = useState(null);

  const playbackSpeeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];

  const handleCut = () => {
    if (!selectedClip) return;
    setActiveAction('cut');
    setClipboard({ ...selectedClip, action: 'cut' });
    onDeleteClip?.(selectedClip?.id);
  };

  const handleCopy = () => {
    if (!selectedClip) return;
    setActiveAction('copy');
    setClipboard({ ...selectedClip, action: 'copy' });
  };

  const handlePaste = () => {
    if (!clipboard) return;
    setActiveAction('paste');
    
    const newClip = {
      ...clipboard,
      id: `clip-${Date.now()}`,
      startTime: selectedClip?.endTime || 0,
      endTime: (selectedClip?.endTime || 0) + clipboard?.duration
    };
    
    // This would trigger adding the clip to the project
    console.log('Pasting clip:', newClip);
  };

  const handleSplit = () => {
    if (!selectedClip) return;
    setActiveAction('split');
    console.log('Splitting clip:', selectedClip?.id);
  };

  const handleTrim = () => {
    if (!selectedClip) return;
    setActiveAction('trim');
    console.log('Trimming clip:', selectedClip?.id);
  };

  const handleRotate = () => {
    if (!selectedClip || selectedClip?.type !== 'video') return;
    
    const currentRotation = selectedClip?.rotation || 0;
    const newRotation = (currentRotation + 90) % 360;
    
    onClipUpdate?.(selectedClip?.id, { rotation: newRotation });
  };

  const handleFlip = (direction) => {
    if (!selectedClip || selectedClip?.type !== 'video') return;
    
    const scaleX = direction === 'horizontal' ? (selectedClip?.scaleX || 1) * -1 : (selectedClip?.scaleX || 1);
    const scaleY = direction === 'vertical' ? (selectedClip?.scaleY || 1) * -1 : (selectedClip?.scaleY || 1);
    
    onClipUpdate?.(selectedClip?.id, { scaleX, scaleY });
  };

  const handleColorCorrection = (property, value) => {
    if (!selectedClip) return;
    onClipUpdate?.(selectedClip?.id, { [property]: value });
  };

  const handleAddText = () => {
    setShowTextEditor(true);
  };

  const handleStabilization = () => {
    if (!selectedClip || selectedClip?.type !== 'video') return;
    
    const hasStabilization = selectedClip?.effects?.includes('stabilization');
    const effects = hasStabilization
      ? selectedClip?.effects?.filter(e => e !== 'stabilization')
      : [...(selectedClip?.effects || []), 'stabilization'];
      
    onClipUpdate?.(selectedClip?.id, { effects });
  };

  const toolbarSections = [
    {
      name: 'Edit',
      tools: [
        { 
          icon: 'Undo2', 
          label: 'Undo', 
          action: onUndo, 
          shortcut: 'Ctrl+Z',
          disabled: !canUndo
        },
        { 
          icon: 'Redo2', 
          label: 'Redo', 
          action: onRedo, 
          shortcut: 'Ctrl+Y',
          disabled: !canRedo
        },
        { 
          icon: 'Scissors', 
          label: 'Cut', 
          action: handleCut, 
          shortcut: 'Ctrl+X',
          requiresSelection: true
        },
        { 
          icon: 'Copy', 
          label: 'Copy', 
          action: handleCopy, 
          shortcut: 'Ctrl+C',
          requiresSelection: true
        },
        { 
          icon: 'Clipboard', 
          label: 'Paste', 
          action: handlePaste, 
          shortcut: 'Ctrl+V',
          disabled: !clipboard
        },
        { 
          icon: 'Split', 
          label: 'Split', 
          action: handleSplit, 
          shortcut: 'S', 
          requiresSelection: true 
        }
      ]
    },
    {
      name: 'Transform',
      tools: [
        { 
          icon: 'RotateCw', 
          label: 'Rotate', 
          action: handleRotate, 
          requiresSelection: true, 
          videoOnly: true 
        },
        { 
          icon: 'FlipHorizontal', 
          label: 'Flip H', 
          action: () => handleFlip('horizontal'), 
          requiresSelection: true, 
          videoOnly: true 
        },
        { 
          icon: 'FlipVertical', 
          label: 'Flip V', 
          action: () => handleFlip('vertical'), 
          requiresSelection: true, 
          videoOnly: true 
        },
        { 
          icon: 'Move', 
          label: 'Position', 
          action: () => console.log('Position tool'), 
          requiresSelection: true, 
          videoOnly: true 
        }
      ]
    },
    {
      name: 'Effects',
      tools: [
        { 
          icon: 'Sparkles', 
          label: 'Effects', 
          action: () => console.log('Effects panel'), 
          requiresSelection: true 
        },
        { 
          icon: 'Palette', 
          label: 'Color', 
          action: () => setShowColorPicker(!showColorPicker), 
          requiresSelection: true,
          videoOnly: true
        },
        { 
          icon: 'Focus', 
          label: 'Stabilize', 
          action: handleStabilization, 
          requiresSelection: true, 
          videoOnly: true 
        },
        { 
          icon: 'Type', 
          label: 'Text', 
          action: handleAddText
        }
      ]
    },
    {
      name: 'Audio',
      tools: [
        { 
          icon: 'Volume2', 
          label: 'Audio', 
          action: () => console.log('Audio mixer'), 
          requiresSelection: true,
          audioVideoOnly: true
        },
        { 
          icon: 'Mic', 
          label: 'Voiceover', 
          action: () => console.log('Record voiceover')
        },
        { 
          icon: 'Music', 
          label: 'Music', 
          action: () => console.log('Add music')
        }
      ]
    },
    {
      name: 'Tools',
      tools: [
        { 
          icon: 'Crop', 
          label: 'Crop', 
          action: handleTrim, 
          requiresSelection: true 
        },
        { 
          icon: 'Maximize2', 
          label: 'Fit', 
          action: () => onZoomChange?.(1), 
          shortcut: 'Ctrl+0'
        },
        { 
          icon: 'Trash2', 
          label: 'Delete', 
          action: () => onDeleteClip?.(selectedClip?.id), 
          requiresSelection: true, 
          variant: 'destructive' 
        }
      ]
    }
  ];

  const renderColorPicker = () => {
    if (!showColorPicker || !selectedClip) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="absolute top-full left-0 mt-2 p-4 bg-card border border-border rounded-lg shadow-lg z-50 min-w-72"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Color Correction</h4>
          <Button
            variant="ghost"
            size="xs"
            iconName="X"
            iconSize={12}
            onClick={() => setShowColorPicker(false)}
          />
        </div>
        <div className="space-y-4">
          {/* Brightness */}
          <div>
            <label className="block text-sm text-foreground mb-2">Brightness</label>
            <input
              type="range"
              min="-100"
              max="100"
              value={selectedClip?.brightness || 0}
              onChange={(e) => handleColorCorrection('brightness', parseInt(e?.target?.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>-100</span>
              <span>{selectedClip?.brightness || 0}</span>
              <span>100</span>
            </div>
          </div>

          {/* Contrast */}
          <div>
            <label className="block text-sm text-foreground mb-2">Contrast</label>
            <input
              type="range"
              min="-100"
              max="100"
              value={selectedClip?.contrast || 0}
              onChange={(e) => handleColorCorrection('contrast', parseInt(e?.target?.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>-100</span>
              <span>{selectedClip?.contrast || 0}</span>
              <span>100</span>
            </div>
          </div>

          {/* Saturation */}
          <div>
            <label className="block text-sm text-foreground mb-2">Saturation</label>
            <input
              type="range"
              min="-100"
              max="100"
              value={selectedClip?.saturation || 0}
              onChange={(e) => handleColorCorrection('saturation', parseInt(e?.target?.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>-100</span>
              <span>{selectedClip?.saturation || 0}</span>
              <span>100</span>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm">Auto</Button>
            <Button variant="ghost" size="sm">Reset</Button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderTextEditor = () => {
    if (!showTextEditor) return null;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        className="absolute top-full left-0 mt-2 p-4 bg-card border border-border rounded-lg shadow-lg z-50 min-w-80"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Add Text</h4>
          <Button
            variant="ghost"
            size="xs"
            iconName="X"
            iconSize={12}
            onClick={() => setShowTextEditor(false)}
          />
        </div>
        <div className="space-y-4">
          <textarea
            placeholder="Enter your text..."
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground resize-none"
            rows="3"
          />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-foreground mb-2">Font</label>
              <select className="w-full p-2 border border-border rounded bg-background text-foreground">
                <option>Arial</option>
                <option>Helvetica</option>
                <option>Times New Roman</option>
                <option>Roboto</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-foreground mb-2">Size</label>
              <input
                type="number"
                defaultValue="24"
                className="w-full p-2 border border-border rounded bg-background text-foreground"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" iconName="Bold" iconSize={16} />
            <Button variant="ghost" size="sm" iconName="Italic" iconSize={16} />
            <Button variant="ghost" size="sm" iconName="Underline" iconSize={16} />
            <div className="flex-1" />
            <input type="color" className="w-8 h-8 border border-border rounded" defaultValue="#ffffff" />
          </div>

          <div className="flex space-x-2">
            <Button variant="default" size="sm">Add Text</Button>
            <Button variant="ghost" size="sm" onClick={() => setShowTextEditor(false)}>Cancel</Button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-muted/30 px-4 py-3 border-t border-border">
        {/* Left Side - Editing Tools */}
        <div className="flex items-center space-x-6">
          {toolbarSections?.map((section) => (
            <div key={section?.name} className="flex items-center space-x-1">
              <span className="text-xs text-muted-foreground mr-2 font-medium">{section?.name}</span>
              {section?.tools?.map((tool) => {
                const isDisabled = tool?.disabled ||
                  (tool?.requiresSelection && !selectedClip) || 
                  (tool?.videoOnly && selectedClip?.type !== 'video') ||
                  (tool?.audioVideoOnly && !['audio', 'video']?.includes(selectedClip?.type));
                
                return (
                  <Button
                    key={tool?.label}
                    variant={tool?.variant || (activeAction === tool?.label?.toLowerCase() ? 'default' : 'ghost')}
                    size="sm"
                    onClick={tool?.action}
                    disabled={isDisabled}
                    iconName={tool?.icon}
                    iconSize={16}
                    className={`${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    title={`${tool?.label} ${tool?.shortcut ? `(${tool?.shortcut})` : ''}`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        {/* Center - Selected Clip Info */}
        {selectedClip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center space-x-4 px-4 py-2 bg-card rounded-lg border border-border shadow-sm"
          >
            <div className="flex items-center space-x-2">
              <Icon 
                name={selectedClip?.type === 'video' ? 'Video' : selectedClip?.type === 'audio' ? 'Volume2' : 'Image'} 
                size={16} 
                className="text-primary"
              />
              <span className="text-sm font-medium">{selectedClip?.name}</span>
            </div>
            
            <div className="text-xs text-muted-foreground">
              {Math.floor(selectedClip?.duration / 60)}:{(selectedClip?.duration % 60)?.toFixed(1)?.padStart(4, '0')}s
            </div>

            {/* Quick Controls */}
            <div className="flex items-center space-x-3">
              {selectedClip?.type === 'audio' && (
                <div className="flex items-center space-x-1">
                  <Icon name="Volume2" size={14} />
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={(selectedClip?.volume || 1) * 100}
                    onChange={(e) => onClipUpdate?.(selectedClip?.id, { volume: parseInt(e?.target?.value) / 100 })}
                    className="w-16 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Icon name="Zap" size={14} />
                <select
                  value={selectedClip?.speed || 1}
                  onChange={(e) => onClipUpdate?.(selectedClip?.id, { speed: parseFloat(e?.target?.value) })}
                  className="text-xs bg-background border border-border rounded px-1 py-0.5"
                >
                  {playbackSpeeds?.map(speed => (
                    <option key={speed} value={speed}>{speed}x</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Right Side - Playback & Zoom Controls */}
        <div className="flex items-center space-x-4">
          {/* Playback Speed */}
          <div className="flex items-center space-x-2">
            <Icon name="Gauge" size={16} className="text-muted-foreground" />
            <select
              value={playbackRate || 1}
              onChange={(e) => onPlaybackRateChange?.(parseFloat(e?.target?.value))}
              className="text-xs bg-background border border-border rounded px-2 py-1"
            >
              {playbackSpeeds?.map(speed => (
                <option key={speed} value={speed}>{speed}x</option>
              ))}
            </select>
          </div>

          <div className="h-6 w-px bg-border" />

          {/* Zoom Controls */}
          <div className="flex items-center space-x-2">
            <Icon name="ZoomOut" size={16} className="text-muted-foreground" />
            <input
              type="range"
              min="0.25"
              max="4"
              step="0.25"
              value={zoom}
              onChange={(e) => onZoomChange?.(parseFloat(e?.target?.value))}
              className="w-20 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <Icon name="ZoomIn" size={16} className="text-muted-foreground" />
          </div>
          
          <div className="text-xs text-muted-foreground font-mono">
            {Math.round(zoom * 100)}%
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onZoomChange?.(Math.max(0.25, zoom - 0.25))}
              iconName="Minus"
              iconSize={14}
              disabled={zoom <= 0.25}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onZoomChange?.(1)}
              className="text-xs px-2"
            >
              Fit
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onZoomChange?.(Math.min(4, zoom + 0.25))}
              iconName="Plus"
              iconSize={14}
              disabled={zoom >= 4}
            />
          </div>
        </div>
      </div>
      {/* Color Picker Popup */}
      {renderColorPicker()}
      {/* Text Editor Popup */}
      {renderTextEditor()}
    </div>
  );
};

export default EnhancedEditingToolbar;