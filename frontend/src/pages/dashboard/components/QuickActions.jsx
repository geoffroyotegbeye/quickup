import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onNewProject }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'new-project',
      title: 'New Project',
      description: 'Start editing a new video',
      icon: 'Plus',
      color: 'primary',
      action: onNewProject
    },
    {
      id: 'templates',
      title: 'Browse Templates',
      description: 'Use pre-made video templates',
      icon: 'Layout',
      color: 'accent',
      action: () => navigate('/templates')
    },
    {
      id: 'import',
      title: 'Import Project',
      description: 'Import from other platforms',
      icon: 'Upload',
      color: 'success',
      action: () => navigate('/import')
    },
    {
      id: 'tutorials',
      title: 'Learn & Tips',
      description: 'Video editing tutorials',
      icon: 'BookOpen',
      color: 'warning',
      action: () => navigate('/help')
    }
  ];

  const getColorClasses = (colorName) => {
    switch (colorName) {
      case 'success':
        return 'bg-success/10 text-success border-success/20 hover:bg-success/20';
      case 'warning':
        return 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20';
      case 'accent':
        return 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
        <Icon name="Zap" size={20} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className={`p-4 rounded-lg border transition-all duration-200 text-left group ${getColorClasses(action?.color)}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(action?.color)?.replace('bg-', 'bg-')?.replace('/10', '/20')}`}>
                <Icon name={action?.icon} size={20} />
              </div>
              <Icon name="ArrowUpRight" size={16} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            
            <h3 className="font-medium text-foreground mb-1">{action?.title}</h3>
            <p className="text-xs text-muted-foreground">{action?.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;