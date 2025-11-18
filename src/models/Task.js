/**
 * Task Model
 * Represents a single task/application item in the manager
 */

/**
 * @typedef {Object} Task
 * @property {string} id - Unique identifier for the task
 * @property {string} title - Task title
 * @property {string} description - Detailed description of the task
 * @property {'pending' | 'in-progress' | 'completed' | 'archived'} status - Current status of the task
 * @property {'low' | 'medium' | 'high' | 'urgent'} priority - Priority level
 * @property {string[]} categories - List of categories the task belongs to
 * @property {string[]} tags - List of tags for the task
 * @property {number} createdAt - Timestamp when task was created
 * @property {number} updatedAt - Timestamp when task was last updated
 * @property {number|null} dueDate - Due date timestamp (null if no due date)
 * @property {number|null} completedAt - Timestamp when task was completed
 * @property {number} order - Order for manual sorting
 * @property {boolean} favorite - Whether the task is marked as favorite
 */

/**
 * Creates a new task with default values
 * @param {Partial<Task>} taskData - Partial task data
 * @returns {Task} Complete task object
 */
export const createTask = (taskData = {}) => {
  const now = Date.now();
  return {
    id: taskData.id || `task-${now}-${Math.random().toString(36).substr(2, 9)}`,
    title: taskData.title || '',
    description: taskData.description || '',
    status: taskData.status || 'pending',
    priority: taskData.priority || 'medium',
    categories: taskData.categories || [],
    tags: taskData.tags || [],
    createdAt: taskData.createdAt || now,
    updatedAt: taskData.updatedAt || now,
    dueDate: taskData.dueDate || null,
    completedAt: taskData.completedAt || null,
    order: taskData.order ?? now,
    favorite: taskData.favorite ?? false,
  };
};

/**
 * Updates a task and sets the updatedAt timestamp
 * @param {Task} task - Original task
 * @param {Partial<Task>} updates - Updates to apply
 * @returns {Task} Updated task
 */
export const updateTask = (task, updates) => {
  const updatedTask = {
    ...task,
    ...updates,
    updatedAt: Date.now(),
  };

  // If status changed to completed, set completedAt
  if (updates.status === 'completed' && task.status !== 'completed') {
    updatedTask.completedAt = Date.now();
  }

  // If status changed from completed, clear completedAt
  if (task.status === 'completed' && updates.status && updates.status !== 'completed') {
    updatedTask.completedAt = null;
  }

  return updatedTask;
};

/**
 * Validates if a task object is valid
 * @param {Task} task - Task to validate
 * @returns {{valid: boolean, errors: string[]}} Validation result
 */
export const validateTask = (task) => {
  const errors = [];

  if (!task.title || task.title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (task.title && task.title.length > 200) {
    errors.push('Title must be less than 200 characters');
  }

  const validStatuses = ['pending', 'in-progress', 'completed', 'archived'];
  if (!validStatuses.includes(task.status)) {
    errors.push('Invalid status');
  }

  const validPriorities = ['low', 'medium', 'high', 'urgent'];
  if (!validPriorities.includes(task.priority)) {
    errors.push('Invalid priority');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Priority values for sorting
 */
export const PRIORITY_VALUES = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Status display names
 */
export const STATUS_NAMES = {
  'pending': 'Pending',
  'in-progress': 'In Progress',
  'completed': 'Completed',
  'archived': 'Archived',
};

/**
 * Priority display names
 */
export const PRIORITY_NAMES = {
  'low': 'Low',
  'medium': 'Medium',
  'high': 'High',
  'urgent': 'Urgent',
};
