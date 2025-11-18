import React from 'react';
import { useApp } from '../context/AppContext';

const Filters = ({ filters, onFilterChange }) => {
  const { categories, tags } = useApp();

  return (
    <div className="filters-panel">
      <div className="filter-section">
        <h3>Search</h3>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.searchQuery}
          onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <h3>Status</h3>
        <div className="filter-checkboxes">
          <label>
            <input
              type="checkbox"
              checked={filters.statuses.includes('pending')}
              onChange={(e) => {
                const newStatuses = e.target.checked
                  ? [...filters.statuses, 'pending']
                  : filters.statuses.filter(s => s !== 'pending');
                onFilterChange({ statuses: newStatuses });
              }}
            />
            Pending
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.statuses.includes('in-progress')}
              onChange={(e) => {
                const newStatuses = e.target.checked
                  ? [...filters.statuses, 'in-progress']
                  : filters.statuses.filter(s => s !== 'in-progress');
                onFilterChange({ statuses: newStatuses });
              }}
            />
            In Progress
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.statuses.includes('completed')}
              onChange={(e) => {
                const newStatuses = e.target.checked
                  ? [...filters.statuses, 'completed']
                  : filters.statuses.filter(s => s !== 'completed');
                onFilterChange({ statuses: newStatuses });
              }}
            />
            Completed
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.statuses.includes('archived')}
              onChange={(e) => {
                const newStatuses = e.target.checked
                  ? [...filters.statuses, 'archived']
                  : filters.statuses.filter(s => s !== 'archived');
                onFilterChange({ statuses: newStatuses });
              }}
            />
            Archived
          </label>
        </div>
      </div>

      <div className="filter-section">
        <h3>Priority</h3>
        <div className="filter-checkboxes">
          <label>
            <input
              type="checkbox"
              checked={filters.priorities.includes('urgent')}
              onChange={(e) => {
                const newPriorities = e.target.checked
                  ? [...filters.priorities, 'urgent']
                  : filters.priorities.filter(p => p !== 'urgent');
                onFilterChange({ priorities: newPriorities });
              }}
            />
            Urgent
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.priorities.includes('high')}
              onChange={(e) => {
                const newPriorities = e.target.checked
                  ? [...filters.priorities, 'high']
                  : filters.priorities.filter(p => p !== 'high');
                onFilterChange({ priorities: newPriorities });
              }}
            />
            High
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.priorities.includes('medium')}
              onChange={(e) => {
                const newPriorities = e.target.checked
                  ? [...filters.priorities, 'medium']
                  : filters.priorities.filter(p => p !== 'medium');
                onFilterChange({ priorities: newPriorities });
              }}
            />
            Medium
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.priorities.includes('low')}
              onChange={(e) => {
                const newPriorities = e.target.checked
                  ? [...filters.priorities, 'low']
                  : filters.priorities.filter(p => p !== 'low');
                onFilterChange({ priorities: newPriorities });
              }}
            />
            Low
          </label>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="filter-section">
          <h3>Categories</h3>
          <div className="filter-checkboxes">
            {categories.map(category => (
              <label key={category}>
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={(e) => {
                    const newCategories = e.target.checked
                      ? [...filters.categories, category]
                      : filters.categories.filter(c => c !== category);
                    onFilterChange({ categories: newCategories });
                  }}
                />
                {category}
              </label>
            ))}
          </div>
        </div>
      )}

      {tags.length > 0 && (
        <div className="filter-section">
          <h3>Tags</h3>
          <div className="filter-checkboxes">
            {tags.map(tag => (
              <label key={tag}>
                <input
                  type="checkbox"
                  checked={filters.tags.includes(tag)}
                  onChange={(e) => {
                    const newTags = e.target.checked
                      ? [...filters.tags, tag]
                      : filters.tags.filter(t => t !== tag);
                    onFilterChange({ tags: newTags });
                  }}
                />
                {tag}
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="filter-section">
        <h3>Other</h3>
        <div className="filter-checkboxes">
          <label>
            <input
              type="checkbox"
              checked={filters.showFavoritesOnly}
              onChange={(e) => onFilterChange({ showFavoritesOnly: e.target.checked })}
            />
            Favorites Only
          </label>
          <label>
            <input
              type="checkbox"
              checked={filters.showOverdueOnly}
              onChange={(e) => onFilterChange({ showOverdueOnly: e.target.checked })}
            />
            Overdue Only
          </label>
        </div>
      </div>

      <div className="filter-actions">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() =>
            onFilterChange({
              searchQuery: '',
              statuses: ['pending', 'in-progress', 'completed'],
              priorities: ['urgent', 'high', 'medium', 'low'],
              categories: [],
              tags: [],
              showFavoritesOnly: false,
              showOverdueOnly: false,
            })
          }
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;
