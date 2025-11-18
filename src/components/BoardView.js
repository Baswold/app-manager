import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import TaskItem from './TaskItem';

const BoardView = () => {
  const { tasks, updateTaskById } = useApp();
  const [draggedTask, setDraggedTask] = useState(null);

  const columns = [
    { id: 'pending', title: 'Pending', status: 'pending' },
    { id: 'in-progress', title: 'In Progress', status: 'in-progress' },
    { id: 'completed', title: 'Completed', status: 'completed' },
    { id: 'archived', title: 'Archived', status: 'archived' },
  ];

  const getTasksForColumn = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDropOnColumn = (e, status) => {
    e.preventDefault();
    if (!draggedTask) return;

    if (draggedTask.status !== status) {
      updateTaskById(draggedTask.id, { status });
    }

    setDraggedTask(null);
  };

  const handleDropOnTask = (e, targetTask) => {
    e.preventDefault();
    e.stopPropagation();
    if (!draggedTask || draggedTask.id === targetTask.id) return;

    // If dropping on a task in a different column, move to that column
    if (draggedTask.status !== targetTask.status) {
      updateTaskById(draggedTask.id, { status: targetTask.status });
    }

    // Swap order
    const draggedOrder = draggedTask.order;
    const targetOrder = targetTask.order;
    updateTaskById(draggedTask.id, { order: targetOrder });
    updateTaskById(targetTask.id, { order: draggedOrder });

    setDraggedTask(null);
  };

  return (
    <div className="board-view">
      {columns.map(column => (
        <div
          key={column.id}
          className="board-column"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDropOnColumn(e, column.status)}
        >
          <div className="column-header">
            <h3>{column.title}</h3>
            <span className="task-count-badge">
              {getTasksForColumn(column.status).length}
            </span>
          </div>
          <div className="column-tasks">
            {getTasksForColumn(column.status).map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDropOnTask}
              />
            ))}
            {getTasksForColumn(column.status).length === 0 && (
              <div className="empty-column">
                <p>No tasks</p>
                <small>Drag tasks here</small>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BoardView;
