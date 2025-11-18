import React from 'react';

const KeyboardShortcutsHelp = ({ onClose }) => {
  const shortcuts = [
    { category: 'Navigation', items: [
      { keys: ['?'], description: 'Show/hide keyboard shortcuts' },
      { keys: ['Esc'], description: 'Close modals' },
      { keys: ['1'], description: 'Switch to List view' },
      { keys: ['2'], description: 'Switch to Board view' },
      { keys: ['3'], description: 'Switch to Statistics view' },
    ]},
    { category: 'Tasks', items: [
      { keys: ['N', 'Ctrl+N'], description: 'Create new task' },
      { keys: ['/', 'Ctrl+F'], description: 'Focus search' },
    ]},
    { category: 'Filters', items: [
      { keys: ['Shift+P'], description: 'Filter: Pending tasks' },
      { keys: ['Shift+I'], description: 'Filter: In Progress tasks' },
      { keys: ['Shift+C'], description: 'Filter: Completed tasks' },
      { keys: ['Shift+F'], description: 'Toggle: Favorites only' },
    ]},
    { category: 'Data', items: [
      { keys: ['Ctrl+E'], description: 'Export data' },
      { keys: ['Ctrl+I'], description: 'Import data' },
    ]},
    { category: 'Appearance', items: [
      { keys: ['T'], description: 'Toggle dark/light theme' },
    ]},
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content shortcuts-help" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Keyboard Shortcuts</h2>
          <button className="icon-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="shortcuts-grid">
          {shortcuts.map((category) => (
            <div key={category.category} className="shortcuts-category">
              <h3>{category.category}</h3>
              {category.items.map((item, idx) => (
                <div key={idx} className="shortcut-item">
                  <div className="shortcut-keys">
                    {item.keys.map((key, i) => (
                      <React.Fragment key={i}>
                        {i > 0 && <span className="or"> or </span>}
                        <kbd>{key}</kbd>
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="shortcut-description">{item.description}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyboardShortcutsHelp;
