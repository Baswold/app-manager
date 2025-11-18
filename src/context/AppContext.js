import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useTaskStorage } from '../hooks/useLocalStorage';
import { createTask, updateTask } from '../models/Task';

/**
 * @typedef {Object} AppContextType
 * @property {Task[]} tasks
 * @property {Function} addTask
 * @property {Function} updateTaskById
 * @property {Function} deleteTask
 * @property {Function} toggleFavorite
 * @property {string[]} categories
 * @property {string[]} tags
 * @property {Function} addCategory
 * @property {Function} addTag
 * @property {Function} removeCategory
 * @property {Function} removeTag
 * @property {Function} exportData
 * @property {Function} importData
 * @property {Function} clearAllData
 */

const AppContext = createContext(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const {
    tasks,
    setTasks,
    categories,
    tags,
    addCategory,
    addTag,
    removeCategory,
    removeTag,
  } = useTaskStorage();

  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addTask = useCallback((taskData) => {
    const newTask = createTask(taskData);
    setTasks(prevTasks => [...prevTasks, newTask]);
    showNotification('Task created successfully', 'success');
    return newTask;
  }, [setTasks, showNotification]);

  const updateTaskById = useCallback((taskId, updates) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? updateTask(task, updates) : task
      )
    );
    showNotification('Task updated successfully', 'success');
  }, [setTasks, showNotification]);

  const deleteTask = useCallback((taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    showNotification('Task deleted successfully', 'success');
  }, [setTasks, showNotification]);

  const toggleFavorite = useCallback((taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, favorite: !task.favorite } : task
      )
    );
  }, [setTasks]);

  const exportData = useCallback(() => {
    const data = {
      tasks,
      categories,
      tags,
      exportedAt: new Date().toISOString(),
      version: '1.0.0',
    };
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `app-manager-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('Data exported successfully', 'success');
  }, [tasks, categories, tags, showNotification]);

  const importData = useCallback((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.tasks) setTasks(data.tasks);
        if (data.categories) {
          data.categories.forEach(cat => addCategory(cat));
        }
        if (data.tags) {
          data.tags.forEach(tag => addTag(tag));
        }
        showNotification('Data imported successfully', 'success');
      } catch (error) {
        showNotification('Failed to import data: Invalid file format', 'error');
      }
    };
    reader.readAsText(file);
  }, [setTasks, addCategory, addTag, showNotification]);

  const clearAllData = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all tasks? This cannot be undone.')) {
      setTasks([]);
      showNotification('All tasks cleared', 'success');
    }
  }, [setTasks, showNotification]);

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      updateTaskById,
      deleteTask,
      toggleFavorite,
      categories,
      tags,
      addCategory,
      addTag,
      removeCategory,
      removeTag,
      exportData,
      importData,
      clearAllData,
      notification,
      showNotification,
    }),
    [
      tasks,
      addTask,
      updateTaskById,
      deleteTask,
      toggleFavorite,
      categories,
      tags,
      addCategory,
      addTag,
      removeCategory,
      removeTag,
      exportData,
      importData,
      clearAllData,
      notification,
      showNotification,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
