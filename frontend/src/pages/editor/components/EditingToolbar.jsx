import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EditingToolbar = ({ 
  selectedClip, 
  onClipUpdate, 
  onDeleteClip, 
  zoom, 
  onZoomChange 
}) => {
  const [activeAction, setActiveAction] = useState(null);

  const handleCut = () => {
    if (!selectedClip) return;
    setActiveAction('cut');
    // Cut logic would be implemented here
    console.log('Cut clip:', selectedClip?.id);
  };

  const handleCopy = () => {
    if (!selectedClip) return;
    setActiveAction('copy');
    // Copy to clipboard logic
    console.log('Copy clip:', selectedClip?.id);
  };

  const handlePaste = () => {
    setActiveAction('paste');
    // Paste logic would be implemented here
    console.log('Paste clip');
  };

  const handleSplit = () => {
    if (!selectedClip) return;
    setActiveAction('split');
    // Split clip logic
    console.log('Split clip:', selectedClip?.id);
  };

  const handleTrim = () => {
    if (!selectedClip) return;
    setActiveAction('trim');
    // Trim clip logic
    console.log('Trim clip:', selectedClip?.id);
  };

  const handleRotate = () => {
    if (!selectedClip || selectedClip?.type !== 'video') return;
    
    const currentRotation = selectedClip?.rotation || 0;
    const newRotation = (currentRotation + 90) % 360;
    
    onClipUpdate(selectedClip?.id, { rotation: newRotation });
  };

  const handleFlip = (direction) => {
    if (!selectedClip || selectedClip?.type !== 'video') return;
    
    const scaleX = direction === 'horizontal' ? (selectedClip?.scaleX || 1) * -1 : (selectedClip?.scaleX || 1);
    const scaleY = direction === 'vertical' ? (selectedClip?.scaleY || 1) * -1 : (selectedClip?.scaleY || 1);
    
    onClipUpdate(selectedClip?.id, { scaleX, scaleY });
  };

  const handleVolumeChange = (volume) => {
    if (!selectedClip || selectedClip?.type !== 'audio') return;
    onClipUpdate(selectedClip?.id, { volume: volume / 100 });
  };

  const handleSpeedChange = (speed) => {
    if (!selectedClip) return;
    onClipUpdate(selectedClip?.id, { speed });
  };

  const zoomLevels = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4];

  const toolbarSections = [
    {
      name: 'Edit',
      tools: [
        { icon: 'Scissors', label: 'Cut', action: handleCut, shortcut: 'Ctrl+X' },
        { icon: 'Copy', label: 'Copy', action: handleCopy, shortcut: 'Ctrl+C' },
        { icon: 'Clipboard', label: 'Paste', action: handlePaste, shortcut: 'Ctrl+V' },
        { icon: 'Split', label: 'Split', action: handleSplit, shortcut: 'S', requiresSelection: true }
      ]
    },
    {
      name: 'Transform',
      tools: [
        { icon: 'RotateCw', label: 'Rotate', action: handleRotate, requiresSelection: true, videoOnly: true },
        { icon: 'FlipHorizontal', label: 'Flip H', action: () => handleFlip('horizontal'), requiresSelection: true, videoOnly: true },
        { icon: 'FlipVertical', label: 'Flip V', action: () => handleFlip('vertical'), requiresSelection: true, videoOnly: true }
      ]
    },
    {
      name: 'Modify',
      tools: [
        { icon: 'Crop', label: 'Crop', action: handleTrim, requiresSelection: true },
        { icon: 'Trash2', label: 'Delete', action: () => onDeleteClip(selectedClip?.id), requiresSelection: true, variant: 'destructive' }
      ]
    }
  ];

  return (
    <div className="flex items-center justify-between">
      {/* Left Side - Editing Tools */}
      <div className="flex items-center space-x-6">
        {toolbarSections?.map((section) => (
          <div key={section?.name} className="flex items-center space-x-1">
            <span className="text-xs text-muted-foreground mr-2">{section?.name}</span>
            {section?.tools?.map((tool) => {
              const isDisabled = (tool?.requiresSelection && !selectedClip) || 
                               (tool?.videoOnly && selectedClip?.type !== 'video');
              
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
        <div className="flex items-center space-x-4 px-4 py-2 bg-muted rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name={selectedClip?.type === 'video' ? 'Video' : selectedClip?.type === 'audio' ? 'Volume2' : 'Image'} size={16} />
            <span className="text-sm font-medium">{selectedClip?.name}</span>
          </div>
          
          <div className="text-xs text-muted-foreground">
            {Math.floor(selectedClip?.duration / 60)}:{(selectedClip?.duration % 60)?.toFixed(1)?.padStart(4, '0')}s
          </div>

          {/* Quick Controls */}
          <div className="flex items-center space-x-2">
            {selectedClip?.type === 'audio' && (
              <div className="flex items-center space-x-1">
                <Icon name="Volume2" size={14} />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={(selectedClip?.volume || 1) * 100}
                  onChange={(e) => handleVolumeChange(parseInt(e?.target?.value))}
                  className="w-16 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            )}
            
            <div className="flex items-center space-x-1">
              <Icon name="Zap" size={14} />
              <select
                value={selectedClip?.speed || 1}
                onChange={(e) => handleSpeedChange(parseFloat(e?.target?.value))}
                className="text-xs bg-background border border-border rounded px-1 py-0.5"
              >
                <option value={0.25}>0.25x</option>
                <option value={0.5}>0.5x</option>
                <option value={0.75}>0.75x</option>
                <option value={1}>1x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>
            </div>
          </div>
        </div>
      )}
      {/* Right Side - Timeline Controls */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Icon name="ZoomOut" size={16} className="text-muted-foreground" />
          <input
            type="range"
            min="0"
            max={zoomLevels?.length - 1}
            value={zoomLevels?.indexOf(zoom)}
            onChange={(e) => onZoomChange(zoomLevels?.[parseInt(e?.target?.value)])}
            className="w-20 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer slider"
          />
          <Icon name="ZoomIn" size={16} className="text-muted-foreground" />
        </div>
        
        <div className="text-xs text-muted-foreground">
          {Math.round(zoom * 100)}%
        </div>

        <div className="h-6 w-px bg-border" />

        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onZoomChange(Math.max(0.25, zoom - 0.25))}
            iconName="Minus"
            iconSize={14}
            disabled={zoom <= 0.25}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onZoomChange(1)}
            className="text-xs px-2"
          >
            Fit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onZoomChange(Math.min(4, zoom + 0.25))}
            iconName="Plus"
            iconSize={14}
            disabled={zoom >= 4}
          />
        </div>
      </div>
    </div>
  );
};

export default EditingToolbar;