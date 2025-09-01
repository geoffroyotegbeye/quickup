import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AudioMixer = ({ 
  project,
  selectedClip,
  onClipUpdate,
  onProjectUpdate,
  isPlaying
}) => {
  const [masterVolume, setMasterVolume] = useState(100);
  const [isMasterMuted, setIsMasterMuted] = useState(false);
  const [audioLevels, setAudioLevels] = useState({});
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [showEqualizer, setShowEqualizer] = useState(false);
  const analyzerRef = useRef({});

  const audioTracks = [
    {
      id: 'master',
      name: 'Master',
      type: 'master',
      volume: masterVolume,
      muted: isMasterMuted,
      color: 'red'
    },
    ...(project?.clips?.filter(clip => clip?.type === 'audio' || clip?.type === 'video')?.map(clip => ({
      id: clip?.id,
      name: clip?.name,
      type: clip?.type,
      volume: (clip?.volume || 1) * 100,
      muted: clip?.muted || false,
      solo: clip?.solo || false,
      effects: clip?.audioEffects || [],
      color: clip?.type === 'video' ? 'blue' : 'green'
    })) || [])
  ];

  // Simulate audio level monitoring
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const newLevels = {};
      audioTracks?.forEach(track => {
        if (track?.muted) {
          newLevels[track?.id] = { left: 0, right: 0 };
        } else {
          newLevels[track?.id] = {
            left: Math.random() * (track?.volume / 100) * 100,
            right: Math.random() * (track?.volume / 100) * 100
          };
        }
      });
      setAudioLevels(newLevels);
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, audioTracks]);

  const handleVolumeChange = (trackId, volume) => {
    if (trackId === 'master') {
      setMasterVolume(volume);
      onProjectUpdate?.(prev => ({
        ...prev,
        settings: {
          ...prev?.settings,
          masterVolume: volume / 100
        }
      }));
    } else {
      onClipUpdate?.(trackId, { volume: volume / 100 });
    }
  };

  const handleMuteToggle = (trackId) => {
    if (trackId === 'master') {
      setIsMasterMuted(!isMasterMuted);
      onProjectUpdate?.(prev => ({
        ...prev,
        settings: {
          ...prev?.settings,
          masterMuted: !isMasterMuted
        }
      }));
    } else {
      const track = audioTracks?.find(t => t?.id === trackId);
      onClipUpdate?.(trackId, { muted: !track?.muted });
    }
  };

  const handleSoloToggle = (trackId) => {
    if (trackId === 'master') return;
    
    const track = audioTracks?.find(t => t?.id === trackId);
    onClipUpdate?.(trackId, { solo: !track?.solo });
  };

  const getVolumeColor = (volume) => {
    if (volume >= 80) return 'bg-red-500';
    if (volume >= 60) return 'bg-yellow-500';
    if (volume >= 40) return 'bg-green-500';
    return 'bg-blue-500';
  };

  const renderVolumeSlider = (track) => {
    const levels = audioLevels?.[track?.id] || { left: 0, right: 0 };
    
    return (
      <div key={track?.id} className={`p-4 border-b border-border ${track?.id === selectedTrack ? 'bg-primary/5' : ''}`}>
        <div className="flex items-start space-x-3">
          {/* Track Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between mb-2">
              <h4 className={`font-medium text-sm truncate ${track?.type === 'master' ? 'text-primary' : 'text-foreground'}`}>
                {track?.name}
              </h4>
              <span className="text-xs text-muted-foreground">
                {track?.type}
              </span>
            </div>
            
            {/* Controls */}
            <div className="flex items-center space-x-2 mb-3">
              <Button
                variant={track?.muted ? 'destructive' : 'ghost'}
                size="xs"
                onClick={() => handleMuteToggle(track?.id)}
                iconName={track?.muted ? 'VolumeX' : 'Volume2'}
                iconSize={12}
                title="Mute"
              />
              
              {track?.type !== 'master' && (
                <Button
                  variant={track?.solo ? 'default' : 'ghost'}
                  size="xs"
                  onClick={() => handleSoloToggle(track?.id)}
                  title="Solo"
                >
                  S
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="xs"
                iconName="Settings"
                iconSize={12}
                onClick={() => setSelectedTrack(track?.id === selectedTrack ? null : track?.id)}
                title="Track Settings"
              />
            </div>

            {/* Volume Slider */}
            <div className="relative">
              <input
                type="range"
                min="0"
                max="200"
                value={track?.volume}
                onChange={(e) => handleVolumeChange(track?.id, parseInt(e?.target?.value))}
                disabled={track?.muted}
                className={`w-full h-2 rounded-lg appearance-none cursor-pointer
                  ${track?.muted ? 'opacity-50' : ''}
                  ${track?.type === 'master' ? 'accent-red-500' : track?.color === 'blue' ? 'accent-blue-500' : 'accent-green-500'}
                `}
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0</span>
                <span className="font-medium">{Math.round(track?.volume)}%</span>
                <span>200</span>
              </div>
            </div>
          </div>

          {/* Level Meters */}
          <div className="flex space-x-1">
            {/* Left Channel */}
            <div className="w-4 h-32 bg-muted rounded overflow-hidden relative">
              <motion.div
                className={`absolute bottom-0 w-full rounded ${getVolumeColor(levels?.left)}`}
                animate={{ height: `${Math.min(levels?.left, 100)}%` }}
                transition={{ type: 'tween', duration: 0.1 }}
              />
              {/* Peak indicator */}
              {levels?.left > 90 && (
                <div className="absolute top-1 left-0 right-0 h-1 bg-red-600" />
              )}
            </div>

            {/* Right Channel */}
            <div className="w-4 h-32 bg-muted rounded overflow-hidden relative">
              <motion.div
                className={`absolute bottom-0 w-full rounded ${getVolumeColor(levels?.right)}`}
                animate={{ height: `${Math.min(levels?.right, 100)}%` }}
                transition={{ type: 'tween', duration: 0.1 }}
              />
              {/* Peak indicator */}
              {levels?.right > 90 && (
                <div className="absolute top-1 left-0 right-0 h-1 bg-red-600" />
              )}
            </div>
          </div>
        </div>
        {/* Track Settings Panel */}
        {selectedTrack === track?.id && track?.type !== 'master' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-3 bg-muted/50 rounded-lg"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Pan Control */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Pan</label>
                <input
                  type="range"
                  min="-100"
                  max="100"
                  defaultValue="0"
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>L</span>
                  <span>C</span>
                  <span>R</span>
                </div>
              </div>

              {/* High Pass Filter */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">High Pass</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  defaultValue="0"
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="text-xs text-muted-foreground text-center">0 Hz</div>
              </div>

              {/* Low Pass Filter */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Low Pass</label>
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  defaultValue="20000"
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="text-xs text-muted-foreground text-center">20k Hz</div>
              </div>

              {/* Gain */}
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Gain</label>
                <input
                  type="range"
                  min="-20"
                  max="20"
                  defaultValue="0"
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="text-xs text-muted-foreground text-center">0 dB</div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <Button
                variant="outline"
                size="xs"
                onClick={() => setShowEqualizer(!showEqualizer)}
                iconName="BarChart3"
                iconPosition="left"
                iconSize={12}
              >
                EQ
              </Button>
              
              <div className="flex space-x-1">
                <Button
                  variant="ghost"
                  size="xs"
                  title="Reset Settings"
                >
                  Reset
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    );
  };

  const renderEqualizer = () => {
    const frequencies = [60, 170, 350, 1000, 3500, 10000];
    
    return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        className="border-t border-border p-4"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Equalizer</h4>
          <Button
            variant="ghost"
            size="xs"
            iconName="X"
            iconSize={12}
            onClick={() => setShowEqualizer(false)}
          />
        </div>
        <div className="flex items-end justify-between space-x-2 h-32">
          {frequencies?.map((freq, index) => (
            <div key={freq} className="flex flex-col items-center space-y-2">
              <input
                type="range"
                min="-12"
                max="12"
                defaultValue="0"
                orient="vertical"
                className="h-24 accent-primary writing-mode-bt"
                style={{ writingMode: 'bt-lr' }}
              />
              <span className="text-xs text-muted-foreground">
                {freq >= 1000 ? `${freq / 1000}k` : freq}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex space-x-2">
            <Button variant="outline" size="xs">Flat</Button>
            <Button variant="outline" size="xs">Rock</Button>
            <Button variant="outline" size="xs">Jazz</Button>
            <Button variant="outline" size="xs">Classical</Button>
          </div>
          <Button variant="ghost" size="xs">Reset</Button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-semibold text-foreground flex items-center">
          <Icon name="Volume2" size={18} className="mr-2" />
          Audio Mixer
        </h3>
        <div className="flex items-center space-x-2">
          <Button
            variant={showEqualizer ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setShowEqualizer(!showEqualizer)}
            iconName="BarChart3"
            iconPosition="left"
            iconSize={14}
          >
            EQ
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
            iconSize={14}
          />
        </div>
      </div>

      {/* Audio Tracks */}
      <div className="flex-1 overflow-y-auto">
        {audioTracks?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Volume2" size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-sm text-muted-foreground">No audio tracks found</p>
            <p className="text-xs text-muted-foreground mt-1">Add audio or video clips to see them here</p>
          </div>
        ) : (
          <div>
            {audioTracks?.map((track) => renderVolumeSlider(track))}
          </div>
        )}
      </div>

      {/* Equalizer */}
      {showEqualizer && renderEqualizer()}

      {/* Audio Analysis */}
      {isPlaying && (
        <div className="border-t border-border p-2 bg-muted/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Playing</span>
            <span>-12 dB</span>
            <span>No clipping</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioMixer;