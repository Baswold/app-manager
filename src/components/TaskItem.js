import React, { useState, memo } from 'react';
import { useApp } from '../context/AppContext';
import { STATUS_NAMES, PRIORITY_NAMES } from '../models/Task';

const TaskItem = memo(({ task, onDragStart, onDragOver, onDrop }) => {
  const { updateTaskById, deleteTask, toggleFavorite } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSave = () => {
    updateTaskById(task.id, editedTask);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask(task);
    setIsEditing(false);
  };

  const handleStatusChange = (status) => {
    updateTaskById(task.id, { status });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return null;
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = task.dueDate && task.dueDate < Date.now() && task.status !== 'completed';

  if (isEditing) {
    return (
      <div className="task-item editing">
        <div className="task-edit-form">
          <input
            type="text"
            className="task-title-input"
            value={editedTask.title}
            onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
            placeholder="Task title"
            autoFocus
          />
          <textarea
            className="task-description-input"
            value={editedTask.description}
            onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
            placeholder="Description"
            rows="3"
          />
          <div className="task-edit-meta">
            <select
              value={editedTask.priority}
              onChange={(e) => setEditedTask({ ...editedTask, priority: e.target.value })}
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent</option>
            </select>
            <input
              type="date"
              value={editedTask.dueDate ? new Date(editedTask.dueDate).toISOString().split('T')[0] : ''}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  dueDate: e.target.value ? new Date(e.target.value).getTime() : null,
                })
              }
            />
          </div>
          <div className="task-edit-tags">
            <input
              type="text"
              placeholder="Categories (comma-separated)"
              value={editedTask.categories?.join(', ') || ''}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  categories: e.target.value.split(',').map(c => c.trim()).filter(Boolean),
                })
              }
            />
            <input
              type="text"
              placeholder="Tags (comma-separated)"
              value={editedTask.tags?.join(', ') || ''}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean),
                })
              }
            />
          </div>
          <div className="task-edit-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
            <button className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`task-item ${task.status} priority-${task.priority} ${isOverdue ? 'overdue' : ''}`}
      draggable
      onDragStart={(e) => onDragStart?.(e, task)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop?.(e, task)}
    >
      <div className="task-main">
        <div className="task-checkbox">
          <input
            type="checkbox"
            checked={task.status === 'completed'}
            onChange={(e) =>
              handleStatusChange(e.target.checked ? 'completed' : 'pending')
            }
          />
        </div>

        <div className="task-content" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="task-header-row">
            <h3 className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
              {task.title}
              {task.favorite && <span className="favorite-icon">⭐</span>}
            </h3>
            <div className="task-badges">
              <span className={`priority-badge priority-${task.priority}`}>
                {PRIORITY_NAMES[task.priority]}
              </span>
              <span className={`status-badge status-${task.status}`}>
                {STATUS_NAMES[task.status]}
              </span>
            </div>
          </div>

          {(isExpanded || task.description) && (
            <p className="task-description">{task.description}</p>
          )}

          {isExpanded && (
            <div className="task-meta">
              {task.categories && task.categories.length > 0 && (
                <div className="task-categories">
                  {task.categories.map(cat => (
                    <span key={cat} className="category-tag">
                      📁 {cat}
                    </span>
                  ))}
                </div>
              )}
              {task.tags && task.tags.length > 0 && (
                <div className="task-tags">
                  {task.tags.map(tag => (
                    <span key={tag} className="tag">
                      🏷️ {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="task-dates">
                <small>Created: {formatDate(task.createdAt)}</small>
                {task.dueDate && (
                  <small className={isOverdue ? 'overdue-text' : ''}>
                    Due: {formatDate(task.dueDate)}
                  </small>
                )}
                {task.completedAt && (
                  <small>Completed: {formatDate(task.completedAt)}</small>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="task-actions">
          <button
            className="icon-btn"
            onClick={() => toggleFavorite(task.id)}
            title={task.favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {task.favorite ? '⭐' : '☆'}
          </button>
          {task.status !== 'in-progress' && (
            <button
              className="icon-btn"
              onClick={() => handleStatusChange('in-progress')}
              title="Mark as in progress"
            >
              ▶️
            </button>
          )}
          <button
            className="icon-btn"
            onClick={() => setIsEditing(true)}
            title="Edit task"
          >
            ✏️
          </button>
          <button
            className="icon-btn danger"
            onClick={handleDelete}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
});

TaskItem.displayName = 'TaskItem';

export default TaskItem;
