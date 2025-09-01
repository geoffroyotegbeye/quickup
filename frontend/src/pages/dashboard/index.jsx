import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainHeader from '../../components/ui/MainHeader';
import ProjectCard from './components/ProjectCard';
import StatsCard from './components/StatsCard';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import ProjectFilters from './components/ProjectFilters';
import EmptyState from './components/EmptyState';
import NewProjectModal from './components/NewProjectModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    status: 'all',
    platform: 'all',
    sortBy: 'recent',
    dateRange: 'all'
  });
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data - No authentication required
  const mockUser = {
    id: 1,
    name: "Video Editor User",
    email: "user@videoeditor.com",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
    plan: "Pro",
    usage: {
      videosThisMonth: 12,
      storageUsed: 2.4,
      storageLimit: 10,
      exportsRemaining: 88
    }
  };

  // Mock projects data
  const mockProjects = [
    {
      id: "1",
      name: "Summer Product Launch",
      status: "completed",
      platform: "youtube",
      createdAt: "2025-08-29T10:30:00Z",
      updatedAt: "2025-08-30T15:45:00Z",
      duration: 185,
      clipCount: 8,
      thumbnail: "https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: "2",
      name: "TikTok Dance Tutorial",
      status: "processing",
      platform: "tiktok",
      createdAt: "2025-08-31T09:15:00Z",
      updatedAt: "2025-08-31T12:30:00Z",
      duration: 45,
      clipCount: 12,
      thumbnail: "https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: "3",
      name: "Instagram Story Highlights",
      status: "draft",
      platform: "instagram",
      createdAt: "2025-08-30T14:20:00Z",
      updatedAt: "2025-08-31T11:10:00Z",
      duration: 30,
      clipCount: 5,
      thumbnail: "https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: "4",
      name: "Cooking Recipe Video",
      status: "completed",
      platform: "youtube",
      createdAt: "2025-08-28T16:45:00Z",
      updatedAt: "2025-08-29T09:20:00Z",
      duration: 420,
      clipCount: 15,
      thumbnail: "https://images.pexels.com/photos/4252137/pexels-photo-4252137.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: "5",
      name: "Fitness Workout Routine",
      status: "draft",
      platform: "tiktok",
      createdAt: "2025-08-27T11:30:00Z",
      updatedAt: "2025-08-31T08:15:00Z",
      duration: 60,
      clipCount: 6,
      thumbnail: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      id: "6",
      name: "Travel Vlog - Paris",
      status: "completed",
      platform: "instagram",
      createdAt: "2025-08-26T13:00:00Z",
      updatedAt: "2025-08-28T17:30:00Z",
      duration: 90,
      clipCount: 20,
      thumbnail: "https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  // Mock recent activities
  const mockActivities = [
    {
      id: 1,
      type: 'exported',
      action: 'Exported video',
      projectName: 'Summer Product Launch',
      timestamp: new Date(Date.now() - 300000)?.toISOString(),
      format: 'MP4'
    },
    {
      id: 2,
      type: 'edited',
      action: 'Updated project',
      projectName: 'TikTok Dance Tutorial',
      timestamp: new Date(Date.now() - 900000)?.toISOString()
    },
    {
      id: 3,
      type: 'created',
      action: 'Created new project',
      projectName: 'Instagram Story Highlights',
      timestamp: new Date(Date.now() - 3600000)?.toISOString()
    },
    {
      id: 4,
      type: 'shared',
      action: 'Shared project',
      projectName: 'Cooking Recipe Video',
      timestamp: new Date(Date.now() - 7200000)?.toISOString()
    }
  ];

  useEffect(() => {
    // Simulate loading - No authentication required
    const loadData = async () => {
      setIsLoading(true);
      
      // Load user and projects directly
      setTimeout(() => {
        setUser(mockUser);
        setProjects(mockProjects);
        setFilteredProjects(mockProjects);
        setIsLoading(false);
      }, 800);
    };

    loadData();
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...projects];

    // Apply search filter
    if (searchQuery?.trim()) {
      filtered = filtered?.filter(project =>
        project?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply status filter
    if (activeFilters?.status !== 'all') {
      filtered = filtered?.filter(project => project?.status === activeFilters?.status);
    }

    // Apply platform filter
    if (activeFilters?.platform !== 'all') {
      filtered = filtered?.filter(project => project?.platform === activeFilters?.platform);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (activeFilters?.sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'duration':
          return b?.duration - a?.duration;
        case 'recent':
        default:
          return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
    });

    setFilteredProjects(filtered);
  }, [projects, searchQuery, activeFilters]);

  // Simplified logout - just clear data, no redirect needed
  const handleLogout = () => {
    localStorage.clear();
    setUser(mockUser); // Reset to default user
    window.location?.reload(); // Simple page reload
  };

  const handleCreateProject = async (projectData) => {
    const newProject = {
      ...projectData,
      id: Date.now()?.toString(),
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString(),
      status: 'draft',
      duration: 0,
      clipCount: 0
    };

    setProjects(prev => [newProject, ...prev]);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(prev => prev?.filter(p => p?.id !== projectId));
  };

  const handleDuplicateProject = (project) => {
    const duplicatedProject = {
      ...project,
      id: Date.now()?.toString(),
      name: `${project?.name} (Copy)`,
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString(),
      status: 'draft'
    };

    setProjects(prev => [duplicatedProject, ...prev]);
  };

  const statsData = [
    {
      title: 'Videos This Month',
      value: user?.usage?.videosThisMonth || 0,
      subtitle: 'vs 8 last month',
      icon: 'Video',
      trend: 'up',
      trendValue: '+50%',
      color: 'primary'
    },
    {
      title: 'Storage Used',
      value: `${user?.usage?.storageUsed || 0}GB`,
      subtitle: `of ${user?.usage?.storageLimit || 10}GB`,
      icon: 'HardDrive',
      trend: 'up',
      trendValue: '+0.8GB',
      color: 'accent'
    },
    {
      title: 'Export Credits',
      value: user?.usage?.exportsRemaining || 0,
      subtitle: 'remaining this month',
      icon: 'Download',
      color: 'success'
    },
    {
      title: 'Total Projects',
      value: projects?.length,
      subtitle: 'across all platforms',
      icon: 'FolderOpen',
      color: 'warning'
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <MainHeader user={user} onLogout={handleLogout} />
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse">
              <Icon name="Video" size={24} color="white" />
            </div>
            <div className="text-lg font-medium text-foreground mb-2">Loading Dashboard...</div>
            <div className="text-sm text-muted-foreground">Preparing your projects</div>
          </div>
        </div>
      </div>
    );
  }

  const hasProjects = projects?.length > 0;
  const hasFilteredResults = filteredProjects?.length > 0;
  const isFiltered = searchQuery?.trim() || activeFilters?.status !== 'all' || activeFilters?.platform !== 'all';

  return (
    <div className="min-h-screen bg-background">
      <MainHeader user={user} onLogout={handleLogout} />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-foreground mb-2">
              Welcome back, {user?.name?.split(' ')?.[0] || 'User'}!
            </h1>
            <p className="text-muted-foreground">
              Manage your video projects and create amazing content for social media.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData?.map((stat, index) => (
              <StatsCard
                key={index}
                title={stat?.title}
                value={stat?.value}
                subtitle={stat?.subtitle}
                icon={stat?.icon}
                trend={stat?.trend}
                trendValue={stat?.trendValue}
                color={stat?.color}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Quick Actions */}
              <QuickActions onNewProject={() => setIsNewProjectModalOpen(true)} />

              {/* Projects Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-foreground">Your Projects</h2>
                  {hasProjects && (
                    <Button
                      variant="default"
                      onClick={() => setIsNewProjectModalOpen(true)}
                      iconName="Plus"
                      iconPosition="left"
                      iconSize={16}
                    >
                      New Project
                    </Button>
                  )}
                </div>

                {/* Filters */}
                {hasProjects && (
                  <ProjectFilters
                    onFilterChange={setActiveFilters}
                    onSearchChange={setSearchQuery}
                    searchQuery={searchQuery}
                    activeFilters={activeFilters}
                  />
                )}

                {/* Projects Grid */}
                {!hasProjects ? (
                  <EmptyState onNewProject={() => setIsNewProjectModalOpen(true)} />
                ) : !hasFilteredResults ? (
                  <EmptyState 
                    onNewProject={() => setIsNewProjectModalOpen(true)} 
                    isFiltered={isFiltered}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects?.map((project) => (
                      <ProjectCard
                        key={project?.id}
                        project={project}
                        onDelete={handleDeleteProject}
                        onDuplicate={handleDuplicateProject}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Account Summary */}
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="User" size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{user?.name}</h3>
                    <p className="text-sm text-muted-foreground">{user?.plan} Plan</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Storage</span>
                    <span className="text-foreground font-medium">
                      {user?.usage?.storageUsed}GB / {user?.usage?.storageLimit}GB
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(user?.usage?.storageUsed / user?.usage?.storageLimit) * 100}%` }}
                    />
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => navigate('/account')}
                    iconName="Settings"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Manage Account
                  </Button>
                </div>
              </div>

              {/* Recent Activity */}
              <RecentActivity activities={mockActivities} />

              {/* Quick Tips */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Tips</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Lightbulb" size={12} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground font-medium">Use AI Suggestions</p>
                      <p className="text-xs text-muted-foreground">Let AI detect the best moments in your footage</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Target" size={12} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground font-medium">Platform Optimization</p>
                      <p className="text-xs text-muted-foreground">Choose the right format for each platform</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Zap" size={12} className="text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground font-medium">Batch Export</p>
                      <p className="text-xs text-muted-foreground">Export multiple formats at once</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <Button
          variant="default"
          size="lg"
          onClick={() => setIsNewProjectModalOpen(true)}
          iconName="Plus"
          iconSize={24}
          className="w-14 h-14 rounded-full shadow-lg"
        />
      </div>
      {/* New Project Modal */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
};

export default Dashboard;