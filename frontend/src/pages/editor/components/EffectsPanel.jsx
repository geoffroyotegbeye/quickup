import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const EffectsPanel = ({ 
  selectedClip, 
  onClipUpdate, 
  onAddEffect, 
  activeTab = 'effects' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewEffect, setPreviewEffect] = useState(null);

  const effectCategories = [
    { id: 'all', name: 'All Effects', icon: 'Sparkles' },
    { id: 'transition', name: 'Transitions', icon: 'ArrowRightLeft' },
    { id: 'color', name: 'Color', icon: 'Palette' },
    { id: 'motion', name: 'Motion', icon: 'Move' },
    { id: 'filter', name: 'Filters', icon: 'Filter' },
    { id: 'audio', name: 'Audio', icon: 'Volume2' },
    { id: 'text', name: 'Text', icon: 'Type' }
  ];

  const videoEffects = [
    // Transitions
    { 
      id: 'fade_in', 
      name: 'Fade In', 
      icon: 'TrendingUp', 
      category: 'transition',
      description: 'Gradually appears from transparent',
      preview: 'opacity: 0 → 1'
    },
    { 
      id: 'fade_out', 
      name: 'Fade Out', 
      icon: 'TrendingDown', 
      category: 'transition',
      description: 'Gradually disappears to transparent',
      preview: 'opacity: 1 → 0'
    },
    { 
      id: 'slide_left', 
      name: 'Slide Left', 
      icon: 'ArrowLeft', 
      category: 'transition',
      description: 'Slides in from the right',
      preview: 'translateX(100%) → 0'
    },
    { 
      id: 'slide_right', 
      name: 'Slide Right', 
      icon: 'ArrowRight', 
      category: 'transition',
      description: 'Slides in from the left',
      preview: 'translateX(-100%) → 0'
    },
    { 
      id: 'zoom_in', 
      name: 'Zoom In', 
      icon: 'ZoomIn', 
      category: 'transition',
      description: 'Scales from small to normal',
      preview: 'scale: 0 → 1'
    },
    { 
      id: 'zoom_out', 
      name: 'Zoom Out', 
      icon: 'ZoomOut', 
      category: 'transition',
      description: 'Scales from normal to large',
      preview: 'scale: 1 → 1.2'
    },

    // Color Effects
    { 
      id: 'brightness', 
      name: 'Brightness', 
      icon: 'Sun', 
      category: 'color',
      description: 'Adjusts overall brightness',
      preview: 'brightness(120%)'
    },
    { 
      id: 'contrast', 
      name: 'Contrast', 
      icon: 'Circle', 
      category: 'color',
      description: 'Enhances light/dark differences',
      preview: 'contrast(150%)'
    },
    { 
      id: 'saturation', 
      name: 'Saturation', 
      icon: 'Droplets', 
      category: 'color',
      description: 'Intensifies color vibrancy',
      preview: 'saturate(130%)'
    },
    { 
      id: 'sepia', 
      name: 'Sepia', 
      icon: 'Coffee', 
      category: 'color',
      description: 'Vintage brownish tone',
      preview: 'sepia(100%)'
    },
    { 
      id: 'grayscale', 
      name: 'Grayscale', 
      icon: 'Minus', 
      category: 'color',
      description: 'Converts to black and white',
      preview: 'grayscale(100%)'
    },
    { 
      id: 'invert', 
      name: 'Invert', 
      icon: 'RefreshCcw', 
      category: 'color',
      description: 'Inverts all colors',
      preview: 'invert(100%)'
    },

    // Filters
    { 
      id: 'blur', 
      name: 'Blur', 
      icon: 'Layers', 
      category: 'filter',
      description: 'Applies gaussian blur effect',
      preview: 'blur(2px)'
    },
    { 
      id: 'sharpen', 
      name: 'Sharpen', 
      icon: 'Focus', 
      category: 'filter',
      description: 'Enhances edge definition',
      preview: 'sharpen(120%)'
    },
    { 
      id: 'emboss', 
      name: 'Emboss', 
      icon: 'Box', 
      category: 'filter',
      description: 'Creates raised appearance',
      preview: 'emboss(45deg)'
    },
    { 
      id: 'edge_detect', 
      name: 'Edge Detect', 
      icon: 'Hexagon', 
      category: 'filter',
      description: 'Highlights object edges',
      preview: 'edge-detect'
    },

    // Motion Effects
    { 
      id: 'shake', 
      name: 'Shake', 
      icon: 'Zap', 
      category: 'motion',
      description: 'Random position jittering',
      preview: 'shake(5px, 0.5s)'
    },
    { 
      id: 'bounce', 
      name: 'Bounce', 
      icon: 'ArrowUp', 
      category: 'motion',
      description: 'Bouncing animation effect',
      preview: 'bounce(elastic)'
    },
    { 
      id: 'rotate', 
      name: 'Rotation', 
      icon: 'RotateCw', 
      category: 'motion',
      description: 'Continuous rotation',
      preview: 'rotate(360deg, 2s)'
    },
    { 
      id: 'pulse', 
      name: 'Pulse', 
      icon: 'Heart', 
      category: 'motion',
      description: 'Rhythmic scaling effect',
      preview: 'pulse(1.1, 1s)'
    }
  ];

  const audioEffects = [
    { 
      id: 'echo', 
      name: 'Echo', 
      icon: 'Radio', 
      category: 'audio',
      description: 'Repeating sound reflections',
      preview: 'delay: 500ms'
    },
    { 
      id: 'reverb', 
      name: 'Reverb', 
      icon: 'Waves', 
      category: 'audio',
      description: 'Spatial sound enhancement',
      preview: 'room simulation'
    },
    { 
      id: 'chorus', 
      name: 'Chorus', 
      icon: 'Users', 
      category: 'audio',
      description: 'Layered voice effect',
      preview: 'multiple voices'
    },
    { 
      id: 'distortion', 
      name: 'Distortion', 
      icon: 'Volume2', 
      category: 'audio',
      description: 'Aggressive sound modification',
      preview: 'overdrive effect'
    },
    { 
      id: 'noise_reduction', 
      name: 'Noise Reduction', 
      icon: 'Shield', 
      category: 'audio',
      description: 'Removes background noise',
      preview: 'clean audio'
    },
    { 
      id: 'bass_boost', 
      name: 'Bass Boost', 
      icon: 'Activity', 
      category: 'audio',
      description: 'Enhances low frequencies',
      preview: '+6dB @ 80Hz'
    }
  ];

  const textEffects = [
    { 
      id: 'typewriter', 
      name: 'Typewriter', 
      icon: 'Type', 
      category: 'text',
      description: 'Character-by-character reveal',
      preview: 'typing animation'
    },
    { 
      id: 'glow', 
      name: 'Glow', 
      icon: 'Star', 
      category: 'text',
      description: 'Luminous text effect',
      preview: 'text-shadow glow'
    },
    { 
      id: 'outline', 
      name: 'Outline', 
      icon: 'Square', 
      category: 'text',
      description: 'Text stroke effect',
      preview: 'stroke outline'
    },
    { 
      id: 'shadow', 
      name: 'Drop Shadow', 
      icon: 'Copy', 
      category: 'text',
      description: 'Depth shadow effect',
      preview: 'drop shadow'
    }
  ];

  const allEffects = [...videoEffects, ...audioEffects, ...textEffects];

  const filteredEffects = useMemo(() => {
    let effects = allEffects;
    
    if (selectedCategory !== 'all') {
      effects = effects?.filter(effect => effect?.category === selectedCategory);
    }
    
    if (searchQuery) {
      effects = effects?.filter(effect => 
        effect?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        effect?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }
    
    return effects;
  }, [searchQuery, selectedCategory, allEffects]);

  const handleApplyEffect = (effect) => {
    if (!selectedClip) return;
    
    const currentEffects = selectedClip?.effects || [];
    
    // Check if effect already exists
    if (currentEffects?.some(e => e?.id === effect?.id || e === effect?.id)) {
      return; // Effect already applied
    }
    
    const newEffect = {
      id: effect?.id,
      name: effect?.name,
      intensity: 1,
      duration: selectedClip?.duration || 1,
      startTime: 0,
      parameters: getDefaultParameters(effect?.id)
    };
    
    onClipUpdate?.(selectedClip?.id, {
      effects: [...currentEffects, newEffect]
    });
  };

  const getDefaultParameters = (effectId) => {
    switch (effectId) {
      case 'brightness':
        return { value: 120 };
      case 'contrast':
        return { value: 150 };
      case 'blur':
        return { radius: 2 };
      case 'saturation':
        return { value: 130 };
      case 'fade_in':
        return { duration: 1 };
      case 'fade_out':
        return { duration: 1 };
      case 'echo':
        return { delay: 0.5, decay: 0.3 };
      case 'reverb':
        return { roomSize: 0.5, wetness: 0.3 };
      default:
        return {};
    }
  };

  const renderEffectCard = (effect) => (
    <motion.div
      key={effect?.id}
      className="group relative p-3 bg-card border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-all duration-200"
      onClick={() => handleApplyEffect(effect)}
      onMouseEnter={() => setPreviewEffect(effect)}
      onMouseLeave={() => setPreviewEffect(null)}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      layout
    >
      {/* Effect Icon */}
      <div className="flex items-start space-x-3">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          effect?.category === 'transition' ? 'bg-blue-100 text-blue-600' :
          effect?.category === 'color' ? 'bg-purple-100 text-purple-600' :
          effect?.category === 'filter' ? 'bg-green-100 text-green-600' :
          effect?.category === 'motion' ? 'bg-orange-100 text-orange-600' :
          effect?.category === 'audio'? 'bg-emerald-100 text-emerald-600' : 'bg-yellow-100 text-yellow-600'
        }`}>
          <Icon name={effect?.icon} size={20} />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
            {effect?.name}
          </h4>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {effect?.description}
          </p>
          <div className="text-xs text-muted-foreground mt-1 font-mono opacity-75">
            {effect?.preview}
          </div>
        </div>
      </div>

      {/* Applied indicator */}
      {selectedClip?.effects?.some(e => e?.id === effect?.id || e === effect?.id) && (
        <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full" />
      )}

      {/* Hover preview */}
      <AnimatePresence>
        {previewEffect?.id === effect?.id && (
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

  const renderActiveEffects = () => {
    if (!selectedClip?.effects?.length) {
      return (
        <div className="text-center py-8">
          <Icon name="Sparkles" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
          <p className="text-sm text-muted-foreground">No effects applied</p>
          <p className="text-xs text-muted-foreground mt-1">Click on effects below to apply them</p>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {selectedClip?.effects?.map((effect, index) => (
          <motion.div
            key={index}
            className="flex items-center justify-between p-3 bg-muted rounded-lg"
            layout
          >
            <div className="flex items-center space-x-3">
              <Icon 
                name={allEffects?.find(e => e?.id === effect?.id || e?.id === effect)?.icon || 'Sparkles'} 
                size={16} 
                className="text-primary" 
              />
              <div>
                <span className="text-sm font-medium capitalize">
                  {typeof effect === 'string' ? effect?.replace('_', ' ') : effect?.name}
                </span>
                {effect?.intensity && (
                  <div className="text-xs text-muted-foreground mt-1">
                    Intensity: {Math.round(effect?.intensity * 100)}%
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="xs"
                iconName="Settings"
                iconSize={12}
                onClick={(e) => {
                  e?.stopPropagation();
                  // Open effect settings modal
                }}
              />
              <Button
                variant="ghost"
                size="xs"
                iconName="X"
                iconSize={12}
                onClick={() => {
                  const newEffects = selectedClip?.effects?.filter((_, i) => i !== index);
                  onClipUpdate?.(selectedClip?.id, { effects: newEffects });
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground flex items-center">
            <Icon name="Sparkles" size={18} className="mr-2" />
            Effects & Filters
          </h3>
          {selectedClip && (
            <span className="text-xs text-muted-foreground">
              {selectedClip?.effects?.length || 0} applied
            </span>
          )}
        </div>

        {/* Search */}
        <Input
          type="text"
          placeholder="Search effects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="w-full"
          iconName="Search"
        />
      </div>

      {/* Categories */}
      <div className="border-b border-border">
        <div className="flex overflow-x-auto p-2 space-x-1">
          {effectCategories?.map((category) => (
            <Button
              key={category?.id}
              variant={selectedCategory === category?.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setSelectedCategory(category?.id)}
              iconName={category?.icon}
              iconPosition="left"
              iconSize={14}
              className="whitespace-nowrap"
            >
              {category?.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'applied' ? (
          <div className="p-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Active Effects</h4>
            {renderActiveEffects()}
          </div>
        ) : (
          <div className="p-4">
            {!selectedClip ? (
              <div className="text-center py-12">
                <Icon name="MousePointer" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-sm text-muted-foreground">Select a clip to apply effects</p>
                <p className="text-xs text-muted-foreground mt-1">Click on a clip in the timeline</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                <AnimatePresence mode="popLayout">
                  {filteredEffects?.map((effect) => renderEffectCard(effect))}
                </AnimatePresence>
                
                {filteredEffects?.length === 0 && (
                  <div className="text-center py-8">
                    <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                    <p className="text-sm text-muted-foreground">No effects found</p>
                    <p className="text-xs text-muted-foreground mt-1">Try adjusting your search or category filter</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EffectsPanel;