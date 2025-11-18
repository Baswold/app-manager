# App Manager

A comprehensive, feature-rich task and application management system built with React. Manage your tasks with powerful filtering, statistics, drag-and-drop organization, and much more!

## Features

### Core Functionality
- **Task Management**: Create, read, update, and delete tasks with ease
- **Rich Task Details**:
  - Title and description
  - Priority levels (Low, Medium, High, Urgent)
  - Status tracking (Pending, In Progress, Completed, Archived)
  - Due dates with overdue indicators
  - Categories and tags for organization
  - Favorite marking

### Views
- **List View**: Traditional list view with comprehensive filtering and sorting
- **Board View**: Kanban-style board with drag-and-drop between columns
- **Statistics View**: Detailed analytics and insights about your tasks

### Advanced Features
- **Powerful Filtering**: Filter by status, priority, category, tags, favorites, and overdue tasks
- **Search**: Full-text search across task titles and descriptions
- **Sorting**: Sort by creation date, update date, priority, due date, or title
- **Drag and Drop**: Reorder tasks and move between statuses with drag-and-drop
- **Data Persistence**: All data stored locally in browser localStorage
- **Export/Import**: Backup and restore your data via JSON files
- **Dark Mode**: Toggle between light and dark themes
- **Keyboard Shortcuts**: Power user features with comprehensive keyboard shortcuts
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Error Boundary**: Graceful error handling with recovery options

### Statistics Dashboard
- Total task count and completion rate
- Average completion time
- Status breakdown with visual charts
- Priority distribution
- Upcoming and overdue task tracking
- Weekly and monthly activity summaries
- Category performance metrics

### User Experience
- **Beautiful UI**: Modern, clean interface with smooth animations
- **Accessibility**: Keyboard navigation and screen reader support
- **Performance**: Optimized with React.memo and useMemo
- **Notifications**: Toast notifications for all actions
- **Validation**: Form validation to prevent errors

## Keyboard Shortcuts

Press `?` to view all shortcuts in the app. Here are some key ones:

### Navigation
- `?` - Show/hide keyboard shortcuts help
- `Esc` - Close modals
- `1` - Switch to List view
- `2` - Switch to Board view
- `3` - Switch to Statistics view

### Tasks
- `N` or `Ctrl+N` - Create new task
- `/` or `Ctrl+F` - Focus search

### Filters
- `Shift+P` - Filter: Pending tasks
- `Shift+I` - Filter: In Progress tasks
- `Shift+C` - Filter: Completed tasks
- `Shift+F` - Toggle: Favorites only

### Data
- `Ctrl+E` - Export data
- `Ctrl+I` - Import data

### Appearance
- `T` - Toggle dark/light theme

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd app-manager
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

### `npm start`
Runs the app in development mode. The page will reload when you make changes.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder. The build is optimized for best performance.

### `npm run eject`
**Note: this is a one-way operation!** Ejects from Create React App if you need full control over configuration.

## Usage Guide

### Creating Tasks

1. Click the floating `+` button in the bottom right corner, or press `N`
2. Fill in the task details:
   - **Title** (required): Brief description of the task
   - **Description** (optional): Detailed information
   - **Priority**: Low, Medium, High, or Urgent
   - **Status**: Pending, In Progress, or Completed
   - **Due Date** (optional): When the task should be completed
3. Click "Advanced Options" to add:
   - **Categories**: Organize tasks into groups (e.g., "Work", "Personal")
   - **Tags**: Add labels for quick filtering (e.g., "urgent", "meeting")
4. Click "Create Task" to save

### Managing Tasks

- **Edit**: Click the pencil icon on any task
- **Delete**: Click the trash icon (confirms before deleting)
- **Mark Complete**: Click the checkbox
- **Mark as In Progress**: Click the play button
- **Add to Favorites**: Click the star icon
- **Expand Details**: Click anywhere on the task to see full details

### Filtering and Searching

Use the left sidebar (List view) to:
- **Search**: Type keywords to search task titles and descriptions
- **Filter by Status**: Check which statuses to show
- **Filter by Priority**: Select priority levels to display
- **Filter by Category/Tags**: Show tasks with specific categories or tags
- **Favorites Only**: Show only starred tasks
- **Overdue Only**: Show tasks past their due date

### Organizing with Drag and Drop

- **List View**: Drag tasks to reorder them
- **Board View**: Drag tasks between columns to change their status
- Tasks will update automatically when dropped

### Exporting and Importing Data

**Export:**
1. Click the save icon in the header
2. A JSON file will be downloaded with all your data

**Import:**
1. Click the upload icon in the header
2. Select a previously exported JSON file
3. Your data will be restored (merges with existing data)

### Using Dark Mode

- Click the sun/moon icon in the header, or press `T`
- Your preference is saved and will persist across sessions

## Technical Details

### Architecture

```
src/
├── components/          # React components
│   ├── AddTaskForm.js
│   ├── BoardView.js
│   ├── ErrorBoundary.js
│   ├── Filters.js
│   ├── Header.js
│   ├── KeyboardShortcutsHelp.js
│   ├── Notification.js
│   ├── Statistics.js
│   ├── TaskItem.js
│   └── TaskList.js
├── context/            # React Context providers
│   ├── AppContext.js
│   └── ThemeContext.js
├── hooks/              # Custom React hooks
│   ├── useKeyboardShortcuts.js
│   └── useLocalStorage.js
├── models/             # Data models and utilities
│   └── Task.js
├── App.js              # Main app component
├── App.css             # Global styles
└── index.js            # App entry point
```

### Technology Stack

- **React 19**: Modern UI library
- **React Context**: State management
- **localStorage**: Client-side data persistence
- **CSS Variables**: Theming support
- **Jest & React Testing Library**: Testing

### Data Model

Tasks are stored as JavaScript objects with the following structure:

```javascript
{
  id: string,              // Unique identifier
  title: string,           // Task title
  description: string,     // Detailed description
  status: string,          // 'pending', 'in-progress', 'completed', 'archived'
  priority: string,        // 'low', 'medium', 'high', 'urgent'
  categories: string[],    // Array of category names
  tags: string[],          // Array of tag names
  createdAt: number,       // Unix timestamp
  updatedAt: number,       // Unix timestamp
  dueDate: number | null,  // Unix timestamp or null
  completedAt: number | null, // Unix timestamp or null
  order: number,           // For manual sorting
  favorite: boolean        // Favorite status
}
```

### Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Requires localStorage support.

## Testing

The project includes comprehensive tests for:
- Task model functions
- Component rendering and interactions
- Custom hooks
- Form validation

Run tests with:
```bash
npm test
```

For coverage report:
```bash
npm test -- --coverage
```

## Performance Optimization

The app is optimized for performance with:
- `React.memo` for preventing unnecessary re-renders
- `useMemo` and `useCallback` for expensive computations
- Code splitting (can be enhanced further)
- Efficient filtering and sorting algorithms
- Debounced search (can be added for large datasets)

## Accessibility

- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- Focus management in modals
- Screen reader friendly

## Future Enhancements

Potential features for future development:
- Backend integration with API
- User authentication and multi-user support
- Task collaboration and sharing
- Recurring tasks
- Subtasks and task dependencies
- File attachments
- Task comments and history
- Email notifications
- Calendar integration
- Mobile app (React Native)
- Offline mode with service workers
- Undo/redo functionality

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or suggestions:
- Open an issue in the repository
- Contact the development team

---

Built with ❤️ using React

**Note**: All data is stored locally in your browser. Clear your browser data may result in data loss. Always export your data regularly for backup purposes.
