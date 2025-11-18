import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AddTaskForm from './AddTaskForm';
import { AppProvider } from '../context/AppContext';
import { ThemeProvider } from '../context/ThemeContext';

const renderWithProviders = (component) => {
  return render(
    <ThemeProvider>
      <AppProvider>
        {component}
      </AppProvider>
    </ThemeProvider>
  );
};

describe('AddTaskForm', () => {
  it('renders form fields', () => {
    renderWithProviders(<AddTaskForm />);

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/priority/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
  });

  it('shows validation error when submitting without title', async () => {
    renderWithProviders(<AddTaskForm />);

    const submitButton = screen.getByText('Create Task');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
    });
  });

  it('creates task when form is valid', async () => {
    const onClose = jest.fn();
    renderWithProviders(<AddTaskForm onClose={onClose} />);

    const titleInput = screen.getByLabelText(/title/i);
    fireEvent.change(titleInput, { target: { value: 'New Task' } });

    const submitButton = screen.getByText('Create Task');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('shows advanced options when toggled', () => {
    renderWithProviders(<AddTaskForm />);

    const advancedToggle = screen.getByText(/advanced options/i);
    fireEvent.click(advancedToggle);

    expect(screen.getByLabelText(/categories/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/tags/i)).toBeInTheDocument();
  });

  it('calls onClose when cancel button is clicked', () => {
    const onClose = jest.fn();
    renderWithProviders(<AddTaskForm onClose={onClose} />);

    const cancelButton = screen.getByText('Cancel');
    fireEvent.click(cancelButton);

    expect(onClose).toHaveBeenCalled();
  });
});
