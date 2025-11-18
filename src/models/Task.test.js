import { createTask, updateTask, validateTask, PRIORITY_VALUES, STATUS_NAMES, PRIORITY_NAMES } from './Task';

describe('Task Model', () => {
  describe('createTask', () => {
    it('should create a task with default values', () => {
      const task = createTask();

      expect(task).toHaveProperty('id');
      expect(task.title).toBe('');
      expect(task.description).toBe('');
      expect(task.status).toBe('pending');
      expect(task.priority).toBe('medium');
      expect(task.categories).toEqual([]);
      expect(task.tags).toEqual([]);
      expect(task).toHaveProperty('createdAt');
      expect(task).toHaveProperty('updatedAt');
      expect(task.dueDate).toBeNull();
      expect(task.completedAt).toBeNull();
      expect(task.favorite).toBe(false);
    });

    it('should create a task with custom values', () => {
      const customData = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'in-progress',
        priority: 'high',
        categories: ['work'],
        tags: ['urgent'],
      };

      const task = createTask(customData);

      expect(task.title).toBe('Test Task');
      expect(task.description).toBe('Test Description');
      expect(task.status).toBe('in-progress');
      expect(task.priority).toBe('high');
      expect(task.categories).toEqual(['work']);
      expect(task.tags).toEqual(['urgent']);
    });

    it('should generate unique IDs', () => {
      const task1 = createTask();
      const task2 = createTask();

      expect(task1.id).not.toBe(task2.id);
    });
  });

  describe('updateTask', () => {
    it('should update task properties', () => {
      const task = createTask({ title: 'Original' });
      const updated = updateTask(task, { title: 'Updated' });

      expect(updated.title).toBe('Updated');
    });

    it('should update updatedAt timestamp', () => {
      const task = createTask();
      const originalUpdatedAt = task.updatedAt;

      // Wait a bit to ensure timestamp difference
      const updated = updateTask(task, { title: 'Updated' });

      expect(updated.updatedAt).toBeGreaterThanOrEqual(originalUpdatedAt);
    });

    it('should set completedAt when status changes to completed', () => {
      const task = createTask({ status: 'pending' });
      const updated = updateTask(task, { status: 'completed' });

      expect(updated.completedAt).not.toBeNull();
      expect(typeof updated.completedAt).toBe('number');
    });

    it('should clear completedAt when status changes from completed', () => {
      const task = createTask({ status: 'completed', completedAt: Date.now() });
      const updated = updateTask(task, { status: 'pending' });

      expect(updated.completedAt).toBeNull();
    });
  });

  describe('validateTask', () => {
    it('should validate a correct task', () => {
      const task = createTask({ title: 'Valid Task' });
      const result = validateTask(task);

      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it('should reject task without title', () => {
      const task = createTask({ title: '' });
      const result = validateTask(task);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Title is required');
    });

    it('should reject task with title too long', () => {
      const task = createTask({ title: 'a'.repeat(201) });
      const result = validateTask(task);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Title must be less than 200 characters');
    });

    it('should reject task with invalid status', () => {
      const task = createTask({ title: 'Test', status: 'invalid' });
      const result = validateTask(task);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Invalid status');
    });

    it('should reject task with invalid priority', () => {
      const task = createTask({ title: 'Test', priority: 'invalid' });
      const result = validateTask(task);

      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Invalid priority');
    });
  });

  describe('Constants', () => {
    it('should have correct priority values', () => {
      expect(PRIORITY_VALUES.urgent).toBe(4);
      expect(PRIORITY_VALUES.high).toBe(3);
      expect(PRIORITY_VALUES.medium).toBe(2);
      expect(PRIORITY_VALUES.low).toBe(1);
    });

    it('should have status names', () => {
      expect(STATUS_NAMES['pending']).toBe('Pending');
      expect(STATUS_NAMES['in-progress']).toBe('In Progress');
      expect(STATUS_NAMES['completed']).toBe('Completed');
      expect(STATUS_NAMES['archived']).toBe('Archived');
    });

    it('should have priority names', () => {
      expect(PRIORITY_NAMES.low).toBe('Low');
      expect(PRIORITY_NAMES.medium).toBe('Medium');
      expect(PRIORITY_NAMES.high).toBe('High');
      expect(PRIORITY_NAMES.urgent).toBe('Urgent');
    });
  });
});
