import { useState, useEffect } from 'react';

/**
 * Custom hook for syncing state with localStorage
 * @template T
 * @param {string} key - The localStorage key
 * @param {T} initialValue - Initial value if no stored value exists
 * @returns {[T, (value: T | ((val: T) => T)) => void]} State and setter
 */
export const useLocalStorage = (key, initialValue) => {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key);
      // Parse stored json or if none return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // If error also return initialValue
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage.
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Save state
      setStoredValue(valueToStore);
      // Save to local storage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      // A more advanced implementation would handle the error case
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Hook for managing tasks in localStorage
 * @returns {Object} Task management functions and state
 */
export const useTaskStorage = () => {
  const [tasks, setTasks] = useLocalStorage('app-manager-tasks', []);
  const [categories, setCategories] = useLocalStorage('app-manager-categories', []);
  const [tags, setTags] = useLocalStorage('app-manager-tags', []);

  // Extract all unique categories and tags from tasks
  useEffect(() => {
    const allCategories = new Set(categories);
    const allTags = new Set(tags);

    tasks.forEach(task => {
      task.categories?.forEach(cat => allCategories.add(cat));
      task.tags?.forEach(tag => allTags.add(tag));
    });

    const newCategories = Array.from(allCategories).sort();
    const newTags = Array.from(allTags).sort();

    if (JSON.stringify(newCategories) !== JSON.stringify(categories)) {
      setCategories(newCategories);
    }
    if (JSON.stringify(newTags) !== JSON.stringify(tags)) {
      setTags(newTags);
    }
  }, [tasks]); // Only depend on tasks to avoid infinite loop

  const addCategory = (category) => {
    if (category && !categories.includes(category)) {
      setCategories([...categories, category].sort());
    }
  };

  const addTag = (tag) => {
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag].sort());
    }
  };

  const removeCategory = (category) => {
    setCategories(categories.filter(c => c !== category));
    // Remove from all tasks
    setTasks(tasks.map(task => ({
      ...task,
      categories: task.categories.filter(c => c !== category)
    })));
  };

  const removeTag = (tag) => {
    setTags(tags.filter(t => t !== tag));
    // Remove from all tasks
    setTasks(tasks.map(task => ({
      ...task,
      tags: task.tags.filter(t => t !== tag)
    })));
  };

  return {
    tasks,
    setTasks,
    categories,
    tags,
    addCategory,
    addTag,
    removeCategory,
    removeTag,
  };
};
