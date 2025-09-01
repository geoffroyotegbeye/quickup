import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = ({ activities = [] }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'created':
        return 'Plus';
      case 'edited':
        return 'Edit3';
      case 'exported':
        return 'Download';
      case 'shared':
        return 'Share2';
      case 'deleted':
        return 'Trash2';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'created':
        return 'text-success';
      case 'edited':
        return 'text-primary';
      case 'exported':
        return 'text-accent';
      case 'shared':
        return 'text-warning';
      case 'deleted':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now - time;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return time?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (!activities?.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Activity" size={24} className="text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">No recent activity</p>
          <p className="text-xs text-muted-foreground mt-1">Your project activities will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities?.slice(0, 5)?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-muted ${getActivityColor(activity?.type)}`}>
              <Icon name={getActivityIcon(activity?.type)} size={14} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">
                <span className="font-medium">{activity?.action}</span>
                {activity?.projectName && (
                  <span className="text-muted-foreground"> • {activity?.projectName}</span>
                )}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {formatTimeAgo(activity?.timestamp)}
              </p>
            </div>

            {activity?.type === 'exported' && (
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Icon name="Download" size={12} />
                <span>{activity?.format}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;