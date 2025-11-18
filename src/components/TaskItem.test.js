import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from './TaskItem';
import { AppProvider } from '../context/AppContext';
import { ThemeProvider } from '../context/ThemeContext';

const mockTask = {
  id: '1',
  title: 'Test Task',
  description: 'Test Description',
  status: 'pending',
  priority: 'medium',
  categories: ['work'],
  tags: ['important'],
  createdAt: Date.now(),
  updatedAt: Date.now(),
  dueDate: null,
  completedAt: null,
  order: 1,
  favorite: false,
};

const renderWithProviders = (component) => {
  return render(
    <ThemeProvider>
      <AppProvider>
        {component}
      </AppProvider>
    </ThemeProvider>
  );
};

describe('TaskItem', () => {
  it('renders task title', () => {
    renderWithProviders(<TaskItem task={mockTask} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('shows priority and status badges', () => {
    renderWithProviders(<TaskItem task={mockTask} />);
    expect(screen.getByText('MEDIUM')).toBeInTheDocument();
    expect(screen.getByText('PENDING')).toBeInTheDocument();
  });

  it('expands to show description when clicked', () => {
    renderWithProviders(<TaskItem task={mockTask} />);
    const content = screen.getByText('Test Task').closest('.task-content');
    fireEvent.click(content);
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('shows favorite icon when task is favorited', () => {
    const favoriteTask = { ...mockTask, favorite: true };
    renderWithProviders(<TaskItem task={favoriteTask} />);
    expect(screen.getByText('⭐')).toBeInTheDocument();
  });

  it('enters edit mode when edit button is clicked', () => {
    renderWithProviders(<TaskItem task={mockTask} />);
    const editButton = screen.getByTitle('Edit task');
    fireEvent.click(editButton);
    expect(screen.getByPlaceholderText('Task title')).toBeInTheDocument();
  });
});
