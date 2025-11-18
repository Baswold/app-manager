import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import TaskItem from './TaskItem';
import Filters from './Filters';
import { PRIORITY_VALUES } from '../models/Task';

const TaskList = () => {
  const { tasks, updateTaskById } = useApp();
  const [filters, setFilters] = useState({
    searchQuery: '',
    statuses: ['pending', 'in-progress', 'completed'],
    priorities: ['urgent', 'high', 'medium', 'low'],
    categories: [],
    tags: [],
    showFavoritesOnly: false,
    showOverdueOnly: false,
  });
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [draggedTask, setDraggedTask] = useState(null);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const filteredTasks = useMemo(() => {
    let filtered = [...tasks];

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        task =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    // Status filter
    if (filters.statuses.length > 0) {
      filtered = filtered.filter(task => filters.statuses.includes(task.status));
    }

    // Priority filter
    if (filters.priorities.length > 0) {
      filtered = filtered.filter(task => filters.priorities.includes(task.priority));
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(task =>
        task.categories?.some(cat => filters.categories.includes(cat))
      );
    }

    // Tag filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(task =>
        task.tags?.some(tag => filters.tags.includes(tag))
      );
    }

    // Favorites filter
    if (filters.showFavoritesOnly) {
      filtered = filtered.filter(task => task.favorite);
    }

    // Overdue filter
    if (filters.showOverdueOnly) {
      const now = Date.now();
      filtered = filtered.filter(
        task => task.dueDate && task.dueDate < now && task.status !== 'completed'
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'priority':
          comparison = PRIORITY_VALUES[b.priority] - PRIORITY_VALUES[a.priority];
          break;
        case 'dueDate':
          comparison = (a.dueDate || Infinity) - (b.dueDate || Infinity);
          break;
        case 'createdAt':
          comparison = a.createdAt - b.createdAt;
          break;
        case 'updatedAt':
          comparison = a.updatedAt - b.updatedAt;
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [tasks, filters, sortBy, sortOrder]);

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetTask) => {
    e.preventDefault();
    if (!draggedTask || draggedTask.id === targetTask.id) return;

    // Swap order values
    const draggedOrder = draggedTask.order;
    const targetOrder = targetTask.order;

    updateTaskById(draggedTask.id, { order: targetOrder });
    updateTaskById(targetTask.id, { order: draggedOrder });

    setDraggedTask(null);
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  return (
    <div className="task-list-container">
      <Filters filters={filters} onFilterChange={handleFilterChange} />

      <div className="task-list-main">
        <div className="task-list-header">
          <div className="task-count">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
          </div>
          <div className="sort-controls">
            <label>Sort by:</label>
            <button
              className={`sort-btn ${sortBy === 'createdAt' ? 'active' : ''}`}
              onClick={() => toggleSort('createdAt')}
            >
              Created {sortBy === 'createdAt' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              className={`sort-btn ${sortBy === 'updatedAt' ? 'active' : ''}`}
              onClick={() => toggleSort('updatedAt')}
            >
              Updated {sortBy === 'updatedAt' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              className={`sort-btn ${sortBy === 'priority' ? 'active' : ''}`}
              onClick={() => toggleSort('priority')}
            >
              Priority {sortBy === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              className={`sort-btn ${sortBy === 'dueDate' ? 'active' : ''}`}
              onClick={() => toggleSort('dueDate')}
            >
              Due Date {sortBy === 'dueDate' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              className={`sort-btn ${sortBy === 'title' ? 'active' : ''}`}
              onClick={() => toggleSort('title')}
            >
              Title {sortBy === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        <div className="tasks">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks found</p>
              <small>Try adjusting your filters or create a new task</small>
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;
