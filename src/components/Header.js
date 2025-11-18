import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useApp } from '../context/AppContext';

const Header = ({ onViewChange, currentView }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const { tasks, exportData, clearAllData, importData } = useApp();

  const fileInputRef = React.useRef(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importData(file);
    }
  };

  const stats = React.useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      inProgress: tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
    };
  }, [tasks]);

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">App Manager</h1>
          <div className="quick-stats">
            <span className="stat-badge">{stats.total} total</span>
            <span className="stat-badge stat-pending">{stats.pending} pending</span>
            <span className="stat-badge stat-progress">{stats.inProgress} in progress</span>
            <span className="stat-badge stat-completed">{stats.completed} completed</span>
          </div>
        </div>

        <div className="header-right">
          <div className="view-switcher">
            <button
              className={`view-btn ${currentView === 'list' ? 'active' : ''}`}
              onClick={() => onViewChange('list')}
              title="List View"
            >
              📋 List
            </button>
            <button
              className={`view-btn ${currentView === 'board' ? 'active' : ''}`}
              onClick={() => onViewChange('board')}
              title="Board View"
            >
              📊 Board
            </button>
            <button
              className={`view-btn ${currentView === 'stats' ? 'active' : ''}`}
              onClick={() => onViewChange('stats')}
              title="Statistics"
            >
              📈 Stats
            </button>
          </div>

          <div className="header-actions">
            <button
              className="icon-btn"
              onClick={toggleDarkMode}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              className="icon-btn"
              onClick={exportData}
              title="Export Data"
            >
              💾
            </button>
            <button
              className="icon-btn"
              onClick={handleImportClick}
              title="Import Data"
            >
              📥
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />
            <button
              className="icon-btn danger"
              onClick={clearAllData}
              title="Clear All Data"
            >
              🗑️
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
