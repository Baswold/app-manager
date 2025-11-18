import React, { useState, useRef } from 'react';
import './App.css';
import { AppProvider, useApp } from './context/AppContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import Header from './components/Header';
import TaskList from './components/TaskList';
import BoardView from './components/BoardView';
import Statistics from './components/Statistics';
import AddTaskForm from './components/AddTaskForm';
import Notification from './components/Notification';
import KeyboardShortcutsHelp from './components/KeyboardShortcutsHelp';
import { useKeyboardShortcuts, getDefaultShortcuts } from './hooks/useKeyboardShortcuts';

const AppContent = () => {
  const [currentView, setCurrentView] = useState('list');
  const [showAddTask, setShowAddTask] = useState(false);
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false);
  const { exportData, importData } = useApp();
  const { toggleDarkMode } = useTheme();
  const fileInputRef = useRef(null);

  const shortcuts = getDefaultShortcuts({
    showHelp: () => setShowShortcutsHelp(!showShortcutsHelp),
    closeModal: () => {
      setShowAddTask(false);
      setShowShortcutsHelp(false);
    },
    newTask: () => setShowAddTask(true),
    focusSearch: () => {
      const searchInput = document.querySelector('.search-input');
      searchInput?.focus();
    },
    switchToListView: () => setCurrentView('list'),
    switchToBoardView: () => setCurrentView('board'),
    switchToStatsView: () => setCurrentView('stats'),
    exportData: exportData,
    importData: () => fileInputRef.current?.click(),
    toggleTheme: toggleDarkMode,
    filterPending: () => console.log('Filter pending - implement in filters'),
    filterInProgress: () => console.log('Filter in progress - implement in filters'),
    filterCompleted: () => console.log('Filter completed - implement in filters'),
    toggleFavorites: () => console.log('Toggle favorites - implement in filters'),
  });

  useKeyboardShortcuts(shortcuts);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importData(file);
    }
  };

  return (
    <div className="App">
      <Header onViewChange={setCurrentView} currentView={currentView} />

      <main className="app-main">
        <div className="fab-container">
          <button
            className="fab"
            onClick={() => setShowAddTask(true)}
            title="Create new task (N)"
          >
            ➕
          </button>
          <button
            className="fab-secondary"
            onClick={() => setShowShortcutsHelp(true)}
            title="Keyboard shortcuts (?)"
          >
            ⌨️
          </button>
        </div>

        {showAddTask && (
          <div className="modal-overlay" onClick={() => setShowAddTask(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <AddTaskForm onClose={() => setShowAddTask(false)} />
            </div>
          </div>
        )}

        {showShortcutsHelp && (
          <KeyboardShortcutsHelp onClose={() => setShowShortcutsHelp(false)} />
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <div className="view-container">
          {currentView === 'list' && <TaskList />}
          {currentView === 'board' && <BoardView />}
          {currentView === 'stats' && <Statistics />}
        </div>
      </main>

      <Notification />

      <footer className="app-footer">
        <p>
          App Manager | Press <kbd>?</kbd> for keyboard shortcuts
        </p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
