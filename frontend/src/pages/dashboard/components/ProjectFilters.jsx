import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ProjectFilters = ({ 
  onFilterChange, 
  onSearchChange, 
  searchQuery = '',
  activeFilters = { status: 'all', platform: 'all', sortBy: 'recent' }
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Projects', count: 24 },
    { value: 'draft', label: 'Drafts', count: 8 },
    { value: 'processing', label: 'Processing', count: 3 },
    { value: 'completed', label: 'Completed', count: 13 }
  ];

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'tiktok', label: 'TikTok', icon: 'Smartphone' },
    { value: 'instagram', label: 'Instagram', icon: 'Instagram' },
    { value: 'youtube', label: 'YouTube', icon: 'Youtube' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Modified', icon: 'Clock' },
    { value: 'name', label: 'Name A-Z', icon: 'AlphabeticalOrder' },
    { value: 'created', label: 'Date Created', icon: 'Calendar' },
    { value: 'duration', label: 'Duration', icon: 'Timer' }
  ];

  const handleFilterChange = (filterType, value) => {
    onFilterChange({
      ...activeFilters,
      [filterType]: value
    });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (activeFilters?.status !== 'all') count++;
    if (activeFilters?.platform !== 'all') count++;
    if (activeFilters?.sortBy !== 'recent') count++;
    return count;
  };

  const clearAllFilters = () => {
    onFilterChange({ status: 'all', platform: 'all', sortBy: 'recent' });
    onSearchChange('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex items-center space-x-2">
          {/* Status Filter */}
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            {statusOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleFilterChange('status', option?.value)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
                  activeFilters?.status === option?.value
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option?.label}
                {option?.count && (
                  <span className="ml-1 text-xs opacity-60">({option?.count})</span>
                )}
              </button>
            ))}
          </div>

          {/* Advanced Filters Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            iconName="Filter"
            iconPosition="left"
            iconSize={16}
            className={`${isFilterOpen ? 'bg-muted' : ''}`}
          >
            Filters
            {getActiveFilterCount() > 0 && (
              <span className="ml-1 bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                {getActiveFilterCount()}
              </span>
            )}
          </Button>

          {/* Sort */}
          <div className="relative">
            <select
              value={activeFilters?.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e?.target?.value)}
              className="appearance-none bg-background border border-border rounded-md px-3 py-2 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {sortOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            <Icon name="ChevronDown" size={16} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>
      {/* Advanced Filters Panel */}
      {isFilterOpen && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Platform Filter */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Platform</label>
              <div className="space-y-2">
                {platformOptions?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => handleFilterChange('platform', option?.value)}
                    className={`flex items-center space-x-2 w-full p-2 rounded-md text-sm transition-colors duration-150 ${
                      activeFilters?.platform === option?.value
                        ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {option?.icon && <Icon name={option?.icon} size={16} />}
                    <span>{option?.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
              <div className="space-y-2">
                {[
                  { value: 'today', label: 'Today' },
                  { value: 'week', label: 'This Week' },
                  { value: 'month', label: 'This Month' },
                  { value: 'all', label: 'All Time' }
                ]?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => handleFilterChange('dateRange', option?.value)}
                    className={`flex items-center space-x-2 w-full p-2 rounded-md text-sm transition-colors duration-150 ${
                      activeFilters?.dateRange === option?.value
                        ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <span>{option?.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllFilters}
                iconName="X"
                iconPosition="left"
                iconSize={16}
                className="w-full"
              >
                Clear All Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;