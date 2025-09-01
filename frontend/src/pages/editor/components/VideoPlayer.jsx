import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoPlayer = ({ 
  project, 
  currentTime, 
  isPlaying, 
  onTimeUpdate, 
  onPlayPause,
  selectedClip 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  const activeClip = selectedClip || project?.clips?.find(clip => 
    currentTime >= clip?.startTime && currentTime <= clip?.endTime
  );

  useEffect(() => {
    const video = videoRef?.current;
    if (!video || !activeClip?.url) return;

    const updateTime = () => {
      if (video && onTimeUpdate) {
        onTimeUpdate(video?.currentTime + (activeClip?.startTime || 0));
      }
    };

    const handleLoadStart = () => setIsBuffering(true);
    const handleCanPlay = () => setIsBuffering(false);
    const handleError = () => {
      setVideoError(true);
      setIsBuffering(false);
    };

    video?.addEventListener('timeupdate', updateTime);
    video?.addEventListener('loadstart', handleLoadStart);
    video?.addEventListener('canplay', handleCanPlay);
    video?.addEventListener('error', handleError);

    return () => {
      video?.removeEventListener('timeupdate', updateTime);
      video?.removeEventListener('loadstart', handleLoadStart);
      video?.removeEventListener('canplay', handleCanPlay);
      video?.removeEventListener('error', handleError);
    };
  }, [activeClip, onTimeUpdate]);

  useEffect(() => {
    const video = videoRef?.current;
    if (!video || !activeClip) return;

    if (isPlaying && !videoError) {
      video?.play()?.catch(() => {
        setVideoError(true);
      });
    } else {
      video?.pause();
    }
  }, [isPlaying, activeClip, videoError]);

  const handlePlayPause = () => {
    if (onPlayPause) {
      onPlayPause(!isPlaying);
    }
  };

  const renderVideoPreview = () => {
    if (videoError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-black/90 text-white">
          <Icon name="AlertCircle" size={48} className="mb-4 text-yellow-500" />
          <p className="text-lg font-medium mb-2">Unable to load video</p>
          <p className="text-sm text-gray-400">Check video file or try again</p>
        </div>
      );
    }

    if (!activeClip) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-white">
          <Icon name="Video" size={48} className="mb-4 text-gray-400" />
          <p className="text-lg font-medium mb-2">No Video Selected</p>
          <p className="text-sm text-gray-400">Select a clip from the timeline to preview</p>
        </div>
      );
    }

    return (
      <div className="relative w-full h-full bg-black flex items-center justify-center">
        {activeClip?.type === 'video' ? (
          <>
            <video
              ref={videoRef}
              src={activeClip?.url}
              className="max-w-full max-h-full object-contain"
              muted
              onError={() => setVideoError(true)}
            />
            
            {/* Buffering Indicator */}
            {isBuffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-900 to-blue-900 text-white">
            <Icon name="Music" size={48} className="mb-4" />
            <p className="text-lg font-medium mb-2">{activeClip?.name}</p>
            <p className="text-sm text-gray-300">Audio Track</p>
          </div>
        )}

        {/* Play/Pause Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="secondary"
            size="lg"
            onClick={handlePlayPause}
            iconName={isPlaying ? "Pause" : "Play"}
            iconSize={24}
            className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm"
          />
        </div>

        {/* Video Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePlayPause}
              iconName={isPlaying ? "Pause" : "Play"}
              iconSize={16}
              className="text-white hover:text-gray-200"
            />
            
            <div className="text-sm font-medium">
              {Math.floor(currentTime / 60)}:{(Math.floor(currentTime % 60))?.toString()?.padStart(2, '0')} / {Math.floor((project?.settings?.duration || 0) / 60)}:{((project?.settings?.duration || 0) % 60)?.toString()?.padStart(2, '0')}
            </div>
          </div>

          {activeClip && (
            <div className="flex items-center space-x-2">
              <Icon name="Volume2" size={16} />
              <div className="text-sm">{activeClip?.name}</div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-black rounded-lg overflow-hidden">
      {renderVideoPreview()}
    </div>
  );
};

export default VideoPlayer;