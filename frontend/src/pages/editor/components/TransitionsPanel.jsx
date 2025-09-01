import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TransitionsPanel = ({ 
  selectedClip,
  adjacentClips, 
  onAddTransition, 
  onRemoveTransition,
  onUpdateTransition 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransition, setSelectedTransition] = useState(null);
  const [previewTransition, setPreviewTransition] = useState(null);

  const transitionTypes = [
    {
      id: 'fade',
      name: 'Fade',
      icon: 'Zap',
      description: 'Gradual opacity change',
      duration: { min: 0.1, max: 5, default: 1 },
      parameters: [
        { name: 'easing', type: 'select', options: ['linear', 'ease-in', 'ease-out', 'ease-in-out'], default: 'ease-in-out' }
      ]
    },
    {
      id: 'crossfade',
      name: 'Crossfade',
      icon: 'ArrowRightLeft',
      description: 'Blend between two clips',
      duration: { min: 0.1, max: 3, default: 0.5 },
      parameters: []
    },
    {
      id: 'slide',
      name: 'Slide',
      icon: 'ArrowRight',
      description: 'Sliding motion transition',
      duration: { min: 0.2, max: 3, default: 0.8 },
      parameters: [
        { name: 'direction', type: 'select', options: ['left', 'right', 'up', 'down'], default: 'left' },
        { name: 'easing', type: 'select', options: ['linear', 'ease-in', 'ease-out', 'ease-in-out'], default: 'ease-out' }
      ]
    },
    {
      id: 'wipe',
      name: 'Wipe',
      icon: 'Layers',
      description: 'Directional reveal transition',
      duration: { min: 0.3, max: 2, default: 1 },
      parameters: [
        { name: 'direction', type: 'select', options: ['left', 'right', 'up', 'down'], default: 'left' },
        { name: 'softness', type: 'range', min: 0, max: 100, default: 20 }
      ]
    },
    {
      id: 'zoom',
      name: 'Zoom',
      icon: 'ZoomIn',
      description: 'Scale-based transition',
      duration: { min: 0.2, max: 2, default: 0.6 },
      parameters: [
        { name: 'direction', type: 'select', options: ['in', 'out'], default: 'in' },
        { name: 'center', type: 'select', options: ['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'], default: 'center' }
      ]
    },
    {
      id: 'dissolve',
      name: 'Dissolve',
      icon: 'Droplets',
      description: 'Particle-based fade',
      duration: { min: 0.5, max: 3, default: 1.2 },
      parameters: [
        { name: 'intensity', type: 'range', min: 10, max: 100, default: 50 }
      ]
    },
    {
      id: 'blur',
      name: 'Blur Transition',
      icon: 'Focus',
      description: 'Focus change transition',
      duration: { min: 0.3, max: 2, default: 0.8 },
      parameters: [
        { name: 'maxBlur', type: 'range', min: 1, max: 20, default: 8 }
      ]
    },
    {
      id: 'flip',
      name: 'Flip',
      icon: 'RotateCw',
      description: '3D flip transition',
      duration: { min: 0.4, max: 2, default: 1 },
      parameters: [
        { name: 'axis', type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' },
        { name: 'perspective', type: 'range', min: 500, max: 2000, default: 1000 }
      ]
    },
    {
      id: 'cube',
      name: 'Cube',
      icon: 'Box',
      description: '3D cube rotation',
      duration: { min: 0.6, max: 2.5, default: 1.5 },
      parameters: [
        { name: 'direction', type: 'select', options: ['left', 'right', 'up', 'down'], default: 'left' }
      ]
    },
    {
      id: 'iris',
      name: 'Iris',
      icon: 'Circle',
      description: 'Circular reveal/hide',
      duration: { min: 0.4, max: 2, default: 1 },
      parameters: [
        { name: 'direction', type: 'select', options: ['in', 'out'], default: 'in' },
        { name: 'center', type: 'select', options: ['center', 'top-left', 'top-right', 'bottom-left', 'bottom-right'], default: 'center' }
      ]
    },
    {
      id: 'morph',
      name: 'Morph',
      icon: 'Shuffle',
      description: 'Shape morphing transition',
      duration: { min: 0.8, max: 3, default: 1.5 },
      parameters: [
        { name: 'complexity', type: 'range', min: 1, max: 10, default: 5 }
      ]
    },
    {
      id: 'glitch',
      name: 'Glitch',
      icon: 'Zap',
      description: 'Digital glitch effect',
      duration: { min: 0.2, max: 1.5, default: 0.6 },
      parameters: [
        { name: 'intensity', type: 'range', min: 10, max: 100, default: 60 },
        { name: 'frequency', type: 'range', min: 1, max: 20, default: 8 }
      ]
    }
  ];

  const filteredTransitions = transitionTypes?.filter(transition =>
    transition?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    transition?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const handleApplyTransition = (transitionType, position = 'end') => {
    if (!selectedClip) return;

    const transition = {
      id: `${transitionType?.id}_${Date.now()}`,
      type: transitionType?.id,
      name: transitionType?.name,
      duration: transitionType?.duration?.default,
      position: position, // 'start' or 'end' of clip
      parameters: transitionType?.parameters?.reduce((acc, param) => {
        acc[param?.name] = param?.default;
        return acc;
      }, {}),
      clipId: selectedClip?.id
    };

    onAddTransition?.(transition);
  };

  const renderTransitionCard = (transition) => (
    <motion.div
      key={transition?.id}
      className="group relative p-4 bg-card border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-all duration-200 hover:shadow-md"
      onClick={() => setSelectedTransition(transition)}
      onMouseEnter={() => setPreviewTransition(transition)}
      onMouseLeave={() => setPreviewTransition(null)}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start space-x-3">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <Icon name={transition?.icon} size={20} className="text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {transition?.name}
          </h4>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {transition?.description}
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-muted-foreground">
              {transition?.duration?.default}s default
            </span>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={(e) => {
                  e?.stopPropagation();
                  handleApplyTransition(transition, 'start');
                }}
                title="Add to clip start"
              >
                Start
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={(e) => {
                  e?.stopPropagation();
                  handleApplyTransition(transition, 'end');
                }}
                title="Add to clip end"
              >
                End
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview overlay */}
      <AnimatePresence>
        {previewTransition?.id === transition?.id && (
          <motion.div
            className="absolute inset-0 bg-primary/10 border border-primary rounded-lg flex items-center justify-center backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Icon name="Play" size={24} className="text-primary" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const renderAppliedTransitions = () => {
    const clipTransitions = selectedClip?.transitions || [];

    if (clipTransitions?.length === 0) {
      return (
        <div className="text-center py-8">
          <Icon name="ArrowRightLeft" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
          <p className="text-sm text-muted-foreground">No transitions applied</p>
          <p className="text-xs text-muted-foreground mt-1">Add transitions to create smooth clip changes</p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {clipTransitions?.map((transition, index) => (
          <motion.div
            key={transition?.id || index}
            className="flex items-center justify-between p-3 bg-muted rounded-lg"
            layout
          >
            <div className="flex items-center space-x-3">
              <Icon 
                name={transitionTypes?.find(t => t?.id === transition?.type)?.icon || 'ArrowRightLeft'} 
                size={16} 
                className="text-primary" 
              />
              <div>
                <span className="text-sm font-medium">{transition?.name}</span>
                <div className="text-xs text-muted-foreground">
                  {transition?.position} • {transition?.duration}s
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="xs"
                iconName="Settings"
                iconSize={12}
                onClick={() => setSelectedTransition(transition)}
              />
              <Button
                variant="ghost"
                size="xs"
                iconName="X"
                iconSize={12}
                onClick={() => onRemoveTransition?.(transition?.id)}
              />
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  const renderTransitionEditor = () => {
    if (!selectedTransition) return null;

    const transitionType = transitionTypes?.find(t => t?.id === selectedTransition?.type || t?.id === selectedTransition?.id);
    if (!transitionType) return null;

    return (
      <motion.div
        className="border-t border-border p-4"
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Edit {transitionType?.name}</h4>
          <Button
            variant="ghost"
            size="xs"
            iconName="X"
            iconSize={12}
            onClick={() => setSelectedTransition(null)}
          />
        </div>
        <div className="space-y-4">
          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Duration (seconds)</label>
            <Input
              type="range"
              min={transitionType?.duration?.min}
              max={transitionType?.duration?.max}
              step="0.1"
              value={selectedTransition?.duration || transitionType?.duration?.default}
              onChange={(e) => {
                const updatedTransition = {
                  ...selectedTransition,
                  duration: parseFloat(e?.target?.value)
                };
                setSelectedTransition(updatedTransition);
                onUpdateTransition?.(updatedTransition);
              }}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{transitionType?.duration?.min}s</span>
              <span>{selectedTransition?.duration || transitionType?.duration?.default}s</span>
              <span>{transitionType?.duration?.max}s</span>
            </div>
          </div>

          {/* Parameters */}
          {transitionType?.parameters?.map((param) => (
            <div key={param?.name}>
              <label className="block text-sm font-medium text-foreground mb-2 capitalize">
                {param?.name?.replace('_', ' ')}
              </label>
              
              {param?.type === 'select' ? (
                <select
                  value={selectedTransition?.parameters?.[param?.name] || param?.default}
                  onChange={(e) => {
                    const updatedTransition = {
                      ...selectedTransition,
                      parameters: {
                        ...selectedTransition?.parameters,
                        [param?.name]: e?.target?.value
                      }
                    };
                    setSelectedTransition(updatedTransition);
                    onUpdateTransition?.(updatedTransition);
                  }}
                  className="w-full p-2 text-sm bg-background border border-border rounded-md"
                >
                  {param?.options?.map(option => (
                    <option key={option} value={option}>
                      {option?.charAt(0)?.toUpperCase() + option?.slice(1)}
                    </option>
                  ))}
                </select>
              ) : (
                <>
                  <Input
                    type="range"
                    min={param?.min}
                    max={param?.max}
                    value={selectedTransition?.parameters?.[param?.name] || param?.default}
                    onChange={(e) => {
                      const updatedTransition = {
                        ...selectedTransition,
                        parameters: {
                          ...selectedTransition?.parameters,
                          [param?.name]: parseInt(e?.target?.value)
                        }
                      };
                      setSelectedTransition(updatedTransition);
                      onUpdateTransition?.(updatedTransition);
                    }}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{param?.min}</span>
                    <span>{selectedTransition?.parameters?.[param?.name] || param?.default}</span>
                    <span>{param?.max}</span>
                  </div>
                </>
              )}
            </div>
          ))}

          <div className="flex space-x-2 pt-2">
            <Button
              variant="default"
              size="sm"
              onClick={() => {
                // Preview transition
                console.log('Previewing transition:', selectedTransition);
              }}
              iconName="Play"
              iconPosition="left"
              iconSize={14}
            >
              Preview
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedTransition(null)}
            >
              Done
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground flex items-center">
            <Icon name="ArrowRightLeft" size={18} className="mr-2" />
            Transitions
          </h3>
          {selectedClip && (
            <span className="text-xs text-muted-foreground">
              {selectedClip?.transitions?.length || 0} applied
            </span>
          )}
        </div>

        <Input
          type="text"
          placeholder="Search transitions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="w-full"
          iconName="Search"
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {!selectedClip ? (
          <div className="text-center py-12">
            <Icon name="MousePointer" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground">Select a clip to add transitions</p>
            <p className="text-xs text-muted-foreground mt-1">Click on a clip in the timeline</p>
          </div>
        ) : (
          <div>
            {/* Applied Transitions */}
            <div className="p-4 border-b border-border">
              <h4 className="text-sm font-medium text-foreground mb-3">Applied Transitions</h4>
              {renderAppliedTransitions()}
            </div>

            {/* Available Transitions */}
            <div className="p-4">
              <h4 className="text-sm font-medium text-foreground mb-3">Available Transitions</h4>
              <div className="grid grid-cols-1 gap-3">
                {filteredTransitions?.map((transition) => renderTransitionCard(transition))}
              </div>
              
              {filteredTransitions?.length === 0 && (
                <div className="text-center py-8">
                  <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                  <p className="text-sm text-muted-foreground">No transitions found</p>
                  <p className="text-xs text-muted-foreground mt-1">Try adjusting your search terms</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Transition Editor */}
      <AnimatePresence>
        {selectedTransition && renderTransitionEditor()}
      </AnimatePresence>
    </div>
  );
};

export default TransitionsPanel;