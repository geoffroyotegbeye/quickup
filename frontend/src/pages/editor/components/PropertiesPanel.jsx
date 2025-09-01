import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PropertiesPanel = ({ 
  project, 
  selectedClip, 
  onClipUpdate, 
  onProjectUpdate 
}) => {
  const [activeSection, setActiveSection] = useState('transform');

  const sections = [
    { id: 'transform', label: 'Transform', icon: 'Move' },
    { id: 'effects', label: 'Effects', icon: 'Sparkles' },
    { id: 'audio', label: 'Audio', icon: 'Volume2' },
    { id: 'color', label: 'Color', icon: 'Palette' },
    { id: 'text', label: 'Text', icon: 'Type' }
  ];

  const handleClipPropertyChange = (property, value) => {
    if (selectedClip && onClipUpdate) {
      onClipUpdate(selectedClip?.id, { [property]: value });
    }
  };

  const handleProjectSettingsChange = (property, value) => {
    if (onProjectUpdate) {
      onProjectUpdate(prev => ({
        ...prev,
        settings: {
          ...prev?.settings,
          [property]: value
        }
      }));
    }
  };

  const renderTransformSection = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Position</label>
        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="X"
            value={selectedClip?.position?.x || 0}
            onChange={(e) => handleClipPropertyChange('position', {
              ...selectedClip?.position,
              x: parseFloat(e?.target?.value) || 0
            })}
          />
          <Input
            type="number"
            placeholder="Y"
            value={selectedClip?.position?.y || 0}
            onChange={(e) => handleClipPropertyChange('position', {
              ...selectedClip?.position,
              y: parseFloat(e?.target?.value) || 0
            })}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Scale</label>
        <Input
          type="range"
          min="0.1"
          max="3"
          step="0.1"
          value={selectedClip?.scale || 1}
          onChange={(e) => handleClipPropertyChange('scale', parseFloat(e?.target?.value))}
        />
        <div className="text-xs text-muted-foreground mt-1">
          {Math.round((selectedClip?.scale || 1) * 100)}%
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Rotation</label>
        <Input
          type="range"
          min="0"
          max="360"
          step="1"
          value={selectedClip?.rotation || 0}
          onChange={(e) => handleClipPropertyChange('rotation', parseInt(e?.target?.value))}
        />
        <div className="text-xs text-muted-foreground mt-1">
          {selectedClip?.rotation || 0}°
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Opacity</label>
        <Input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={selectedClip?.opacity || 1}
          onChange={(e) => handleClipPropertyChange('opacity', parseFloat(e?.target?.value))}
        />
        <div className="text-xs text-muted-foreground mt-1">
          {Math.round((selectedClip?.opacity || 1) * 100)}%
        </div>
      </div>
    </div>
  );

  const renderEffectsSection = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Active Effects</label>
        <div className="space-y-2">
          {selectedClip?.effects?.map((effect, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
              <span className="text-sm capitalize">{effect?.replace('_', ' ')}</span>
              <Button
                variant="ghost"
                size="xs"
                iconName="X"
                iconSize={12}
                onClick={() => {
                  const newEffects = selectedClip?.effects?.filter((_, i) => i !== index);
                  handleClipPropertyChange('effects', newEffects);
                }}
              />
            </div>
          )) || []}
          {(!selectedClip?.effects || selectedClip?.effects?.length === 0) && (
            <p className="text-sm text-muted-foreground">No effects applied</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Add Effect</label>
        <Select
          value=""
          onChange={(e) => {
            if (e?.target?.value) {
              const currentEffects = selectedClip?.effects || [];
              handleClipPropertyChange('effects', [...currentEffects, e?.target?.value]);
            }
          }}
          options={[
            { value: '', label: 'Select an effect...' },
            { value: 'fade_in', label: 'Fade In' },
            { value: 'fade_out', label: 'Fade Out' },
            { value: 'brightness', label: 'Brightness' },
            { value: 'contrast', label: 'Contrast' },
            { value: 'blur', label: 'Blur' },
            { value: 'sharpen', label: 'Sharpen' }
          ]}
        />
      </div>
    </div>
  );

  const renderAudioSection = () => (
    <div className="space-y-4">
      {selectedClip?.type === 'audio' || selectedClip?.type === 'video' ? (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Volume</label>
            <Input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={selectedClip?.volume || 1}
              onChange={(e) => handleClipPropertyChange('volume', parseFloat(e?.target?.value))}
            />
            <div className="text-xs text-muted-foreground mt-1">
              {Math.round((selectedClip?.volume || 1) * 100)}%
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              checked={selectedClip?.muted || false}
              onChange={(checked) => handleClipPropertyChange('muted', checked)}
            />
            <label className="text-sm text-foreground">Mute clip</label>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Audio Effects</label>
            <Select
              value=""
              onChange={(e) => {
                if (e?.target?.value) {
                  const currentEffects = selectedClip?.audioEffects || [];
                  handleClipPropertyChange('audioEffects', [...currentEffects, e?.target?.value]);
                }
              }}
              options={[
                { value: '', label: 'Select audio effect...' },
                { value: 'echo', label: 'Echo' },
                { value: 'reverb', label: 'Reverb' },
                { value: 'noise_reduction', label: 'Noise Reduction' },
                { value: 'bass_boost', label: 'Bass Boost' }
              ]}
            />
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Audio controls not available for this clip type</p>
      )}
    </div>
  );

  const renderColorSection = () => (
    <div className="space-y-4">
      {selectedClip?.type === 'video' || selectedClip?.type === 'image' ? (
        <>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Brightness</label>
            <Input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={selectedClip?.brightness || 0}
              onChange={(e) => handleClipPropertyChange('brightness', parseInt(e?.target?.value))}
            />
            <div className="text-xs text-muted-foreground mt-1">
              {selectedClip?.brightness || 0}%
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Contrast</label>
            <Input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={selectedClip?.contrast || 0}
              onChange={(e) => handleClipPropertyChange('contrast', parseInt(e?.target?.value))}
            />
            <div className="text-xs text-muted-foreground mt-1">
              {selectedClip?.contrast || 0}%
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Saturation</label>
            <Input
              type="range"
              min="-100"
              max="100"
              step="1"
              value={selectedClip?.saturation || 0}
              onChange={(e) => handleClipPropertyChange('saturation', parseInt(e?.target?.value))}
            />
            <div className="text-xs text-muted-foreground mt-1">
              {selectedClip?.saturation || 0}%
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Hue</label>
            <Input
              type="range"
              min="-180"
              max="180"
              step="1"
              value={selectedClip?.hue || 0}
              onChange={(e) => handleClipPropertyChange('hue', parseInt(e?.target?.value))}
            />
            <div className="text-xs text-muted-foreground mt-1">
              {selectedClip?.hue || 0}°
            </div>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">Color controls not available for this clip type</p>
      )}
    </div>
  );

  const renderTextSection = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Project Title</label>
        <Input
          type="text"
          value={project?.name || ''}
          onChange={(e) => onProjectUpdate?.(prev => ({ ...prev, name: e?.target?.value }))}
          placeholder="Enter project name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Description</label>
        <textarea
          className="w-full p-2 text-sm border border-border rounded-md bg-background text-foreground resize-none"
          rows="3"
          value={project?.description || ''}
          onChange={(e) => onProjectUpdate?.(prev => ({ ...prev, description: e?.target?.value }))}
          placeholder="Project description..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Tags</label>
        <Input
          type="text"
          value={project?.tags?.join(', ') || ''}
          onChange={(e) => {
            const tags = e?.target?.value?.split(',')?.map(tag => tag?.trim())?.filter(Boolean) || [];
            onProjectUpdate?.(prev => ({ ...prev, tags }));
          }}
          placeholder="Enter tags separated by commas"
        />
      </div>
    </div>
  );

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'transform':
        return renderTransformSection();
      case 'effects':
        return renderEffectsSection();
      case 'audio':
        return renderAudioSection();
      case 'color':
        return renderColorSection();
      case 'text':
        return renderTextSection();
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Section Tabs */}
      <div className="border-b border-border">
        <div className="grid grid-cols-5">
          {sections?.map((section) => (
            <button
              key={section?.id}
              className={`p-3 text-xs font-medium transition-colors ${
                activeSection === section?.id
                  ? 'text-foreground bg-muted border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
              onClick={() => setActiveSection(section?.id)}
            >
              <div className="flex flex-col items-center space-y-1">
                <Icon name={section?.icon} size={16} />
                <span>{section?.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {selectedClip ? (
          <div>
            <div className="mb-4 pb-4 border-b border-border">
              <h3 className="font-medium text-foreground">{selectedClip?.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {selectedClip?.type} • {Math.floor((selectedClip?.duration || 0) / 60)}:{((selectedClip?.duration || 0) % 60)?.toString()?.padStart(2, '0')}
              </p>
            </div>
            
            {renderSectionContent()}
          </div>
        ) : (
          <div className="text-center py-8">
            <Icon name="MousePointer" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground">Select a clip to edit its properties</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertiesPanel;