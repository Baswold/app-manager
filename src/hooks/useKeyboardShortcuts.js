import { useEffect } from 'react';

/**
 * Custom hook for keyboard shortcuts
 * @param {Object} shortcuts - Map of key combinations to callbacks
 */
export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Don't trigger shortcuts when typing in inputs
      if (
        event.target.tagName === 'INPUT' ||
        event.target.tagName === 'TEXTAREA' ||
        event.target.isContentEditable
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const ctrl = event.ctrlKey || event.metaKey;
      const shift = event.shiftKey;
      const alt = event.altKey;

      // Build key combination string
      const combination = [
        ctrl && 'ctrl',
        shift && 'shift',
        alt && 'alt',
        key,
      ]
        .filter(Boolean)
        .join('+');

      // Check if this combination has a handler
      if (shortcuts[combination]) {
        event.preventDefault();
        shortcuts[combination]();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};

/**
 * Common keyboard shortcuts configuration
 * @param {Object} handlers - Object containing handler functions
 * @returns {Object} Shortcuts configuration
 */
export const getDefaultShortcuts = (handlers) => ({
  // Navigation
  '?': handlers.showHelp,
  'escape': handlers.closeModal,

  // Task operations
  'n': handlers.newTask,
  'ctrl+n': handlers.newTask,
  '/': handlers.focusSearch,
  'ctrl+f': handlers.focusSearch,

  // View switching
  '1': handlers.switchToListView,
  '2': handlers.switchToBoardView,
  '3': handlers.switchToStatsView,

  // Data operations
  'ctrl+e': handlers.exportData,
  'ctrl+i': handlers.importData,

  // Theme
  't': handlers.toggleTheme,

  // Quick filters
  'shift+p': handlers.filterPending,
  'shift+i': handlers.filterInProgress,
  'shift+c': handlers.filterCompleted,
  'shift+f': handlers.toggleFavorites,
});
