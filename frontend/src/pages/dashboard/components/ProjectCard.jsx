import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onDelete, onDuplicate }) => {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'processing':
        return 'bg-warning text-warning-foreground';
      case 'draft':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'processing':
        return 'Clock';
      case 'draft':
        return 'Edit3';
      default:
        return 'FileVideo';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date?.getFullYear() !== new Date()?.getFullYear() ? 'numeric' : undefined
    });
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const handleEdit = () => {
    navigate(`/editor/${project?.id}`);
  };

  const handleExport = () => {
    navigate(`/export/${project?.id}`);
  };

  const handleSettings = () => {
    navigate(`/project-settings/${project?.id}`);
  };

  const handleDelete = () => {
    onDelete(project?.id);
    setShowDeleteModal(false);
  };

  const handleDuplicate = () => {
    onDuplicate(project);
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200 group">
        {/* Thumbnail */}
        <div className="relative aspect-video bg-muted overflow-hidden">
          <Image
            src={project?.thumbnail}
            alt={`${project?.name} thumbnail`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
          
          {/* Play Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
              <Icon name="Play" size={20} className="text-foreground ml-1" />
            </div>
          </div>

          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(project?.status)}`}>
              <Icon name={getStatusIcon(project?.status)} size={12} />
              <span className="capitalize">{project?.status}</span>
            </div>
          </div>

          {/* Duration */}
          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
            {formatDuration(project?.duration)}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-foreground truncate flex-1 mr-2">
              {project?.name}
            </h3>
            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Button
                variant="ghost"
                size="xs"
                iconName="Edit3"
                iconSize={14}
                onClick={handleEdit}
                className="text-muted-foreground hover:text-foreground"
              />
              <Button
                variant="ghost"
                size="xs"
                iconName="Download"
                iconSize={14}
                onClick={handleExport}
                className="text-muted-foreground hover:text-foreground"
              />
              <Button
                variant="ghost"
                size="xs"
                iconName="Copy"
                iconSize={14}
                onClick={handleDuplicate}
                className="text-muted-foreground hover:text-foreground"
              />
              <Button
                variant="ghost"
                size="xs"
                iconName="Trash2"
                iconSize={14}
                onClick={() => setShowDeleteModal(true)}
                className="text-muted-foreground hover:text-destructive"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <Icon name="Calendar" size={12} />
                <span>{formatDate(project?.createdAt)}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Icon name="Film" size={12} />
                <span>{project?.clipCount} clips</span>
              </span>
            </div>
            
            {project?.platform && (
              <div className="flex items-center space-x-1">
                <Icon name="Target" size={12} />
                <span className="capitalize">{project?.platform}</span>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-3 pt-3 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              fullWidth
              onClick={handleEdit}
              iconName="Edit3"
              iconPosition="left"
              iconSize={16}
            >
              Continue Editing
            </Button>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-destructive/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-destructive" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Delete Project</h3>
                <p className="text-sm text-muted-foreground">This action cannot be undone</p>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to delete "{project?.name}"? All video clips, edits, and exports will be permanently removed.
            </p>
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                fullWidth
                onClick={handleDelete}
                iconName="Trash2"
                iconPosition="left"
                iconSize={16}
              >
                Delete Project
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;