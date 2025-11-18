import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { validateTask } from '../models/Task';

const AddTaskForm = ({ onClose }) => {
  const { addTask, categories: existingCategories, tags: existingTags } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    categories: [],
    tags: [],
    dueDate: null,
  });
  const [errors, setErrors] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateTask(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    addTask(formData);
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      status: 'pending',
      categories: [],
      tags: [],
      dueDate: null,
    });
    setErrors([]);
    onClose?.();
  };

  const handleCategoryInput = (value) => {
    const cats = value.split(',').map(c => c.trim()).filter(Boolean);
    setFormData({ ...formData, categories: cats });
  };

  const handleTagInput = (value) => {
    const tags = value.split(',').map(t => t.trim()).filter(Boolean);
    setFormData({ ...formData, tags });
  };

  return (
    <div className="add-task-form">
      <div className="form-header">
        <h2>Create New Task</h2>
        {onClose && (
          <button className="icon-btn" onClick={onClose}>
            ✕
          </button>
        )}
      </div>

      {errors.length > 0 && (
        <div className="form-errors">
          {errors.map((error, idx) => (
            <div key={idx} className="error-message">
              {error}
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter task title"
            className="form-control"
            autoFocus
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter task description"
            className="form-control"
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="form-control"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="form-control"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={formData.dueDate ? new Date(formData.dueDate).toISOString().split('T')[0] : ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  dueDate: e.target.value ? new Date(e.target.value).getTime() : null,
                })
              }
              className="form-control"
            />
          </div>
        </div>

        <div className="form-advanced-toggle">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="btn-link"
          >
            {showAdvanced ? '▼' : '▶'} Advanced Options
          </button>
        </div>

        {showAdvanced && (
          <>
            <div className="form-group">
              <label htmlFor="categories">Categories</label>
              <input
                id="categories"
                type="text"
                placeholder="Enter categories separated by commas"
                value={formData.categories.join(', ')}
                onChange={(e) => handleCategoryInput(e.target.value)}
                className="form-control"
              />
              {existingCategories.length > 0 && (
                <div className="suggestions">
                  <small>Existing: </small>
                  {existingCategories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className="suggestion-tag"
                      onClick={() => {
                        if (!formData.categories.includes(cat)) {
                          setFormData({
                            ...formData,
                            categories: [...formData.categories, cat],
                          });
                        }
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="tags">Tags</label>
              <input
                id="tags"
                type="text"
                placeholder="Enter tags separated by commas"
                value={formData.tags.join(', ')}
                onChange={(e) => handleTagInput(e.target.value)}
                className="form-control"
              />
              {existingTags.length > 0 && (
                <div className="suggestions">
                  <small>Existing: </small>
                  {existingTags.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      className="suggestion-tag"
                      onClick={() => {
                        if (!formData.tags.includes(tag)) {
                          setFormData({
                            ...formData,
                            tags: [...formData.tags, tag],
                          });
                        }
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Create Task
          </button>
          {onClose && (
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddTaskForm;
