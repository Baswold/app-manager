import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';

const Statistics = () => {
  const { tasks } = useApp();

  const stats = useMemo(() => {
    const now = Date.now();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayTimestamp = today.getTime();
    const weekAgo = todayTimestamp - 7 * 24 * 60 * 60 * 1000;
    const monthAgo = todayTimestamp - 30 * 24 * 60 * 60 * 1000;

    const statusCounts = {
      pending: tasks.filter(t => t.status === 'pending').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      completed: tasks.filter(t => t.status === 'completed').length,
      archived: tasks.filter(t => t.status === 'archived').length,
    };

    const priorityCounts = {
      urgent: tasks.filter(t => t.priority === 'urgent').length,
      high: tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low: tasks.filter(t => t.priority === 'low').length,
    };

    const overdueTasks = tasks.filter(
      t => t.dueDate && t.dueDate < now && t.status !== 'completed'
    ).length;

    const dueTodayTasks = tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      const dueDate = new Date(t.dueDate);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate.getTime() === todayTimestamp;
    }).length;

    const completedThisWeek = tasks.filter(
      t => t.completedAt && t.completedAt >= weekAgo
    ).length;

    const completedThisMonth = tasks.filter(
      t => t.completedAt && t.completedAt >= monthAgo
    ).length;

    const createdThisWeek = tasks.filter(
      t => t.createdAt >= weekAgo
    ).length;

    const createdThisMonth = tasks.filter(
      t => t.createdAt >= monthAgo
    ).length;

    const favoriteTasks = tasks.filter(t => t.favorite).length;

    const avgCompletionTime = (() => {
      const completedTasks = tasks.filter(t => t.completedAt);
      if (completedTasks.length === 0) return 0;
      const totalTime = completedTasks.reduce(
        (sum, t) => sum + (t.completedAt - t.createdAt),
        0
      );
      return totalTime / completedTasks.length;
    })();

    const formatDuration = (ms) => {
      const days = Math.floor(ms / (24 * 60 * 60 * 1000));
      const hours = Math.floor((ms % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
      if (days > 0) return `${days}d ${hours}h`;
      if (hours > 0) return `${hours}h`;
      return 'less than 1h';
    };

    const completionRate = tasks.length > 0
      ? ((statusCounts.completed / tasks.length) * 100).toFixed(1)
      : 0;

    const categoryStats = {};
    tasks.forEach(task => {
      task.categories?.forEach(cat => {
        if (!categoryStats[cat]) {
          categoryStats[cat] = { total: 0, completed: 0 };
        }
        categoryStats[cat].total++;
        if (task.status === 'completed') {
          categoryStats[cat].completed++;
        }
      });
    });

    return {
      total: tasks.length,
      statusCounts,
      priorityCounts,
      overdueTasks,
      dueTodayTasks,
      completedThisWeek,
      completedThisMonth,
      createdThisWeek,
      createdThisMonth,
      favoriteTasks,
      avgCompletionTime: formatDuration(avgCompletionTime),
      completionRate,
      categoryStats,
    };
  }, [tasks]);

  const getPercentage = (value, total) => {
    if (total === 0) return 0;
    return ((value / total) * 100).toFixed(1);
  };

  return (
    <div className="statistics-view">
      <h2>Statistics Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Overview</h3>
          <div className="stat-items">
            <div className="stat-item">
              <span className="stat-label">Total Tasks:</span>
              <span className="stat-value">{stats.total}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Completion Rate:</span>
              <span className="stat-value">{stats.completionRate}%</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Avg. Completion Time:</span>
              <span className="stat-value">{stats.avgCompletionTime}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Favorite Tasks:</span>
              <span className="stat-value">{stats.favoriteTasks}</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>Status Breakdown</h3>
          <div className="stat-chart">
            {Object.entries(stats.statusCounts).map(([status, count]) => (
              <div key={status} className="chart-bar">
                <div className="chart-label">
                  {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                </div>
                <div className="chart-bar-container">
                  <div
                    className={`chart-bar-fill status-${status}`}
                    style={{ width: `${getPercentage(count, stats.total)}%` }}
                  />
                </div>
                <div className="chart-value">
                  {count} ({getPercentage(count, stats.total)}%)
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="stat-card">
          <h3>Priority Distribution</h3>
          <div className="stat-chart">
            {Object.entries(stats.priorityCounts).map(([priority, count]) => (
              <div key={priority} className="chart-bar">
                <div className="chart-label">
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </div>
                <div className="chart-bar-container">
                  <div
                    className={`chart-bar-fill priority-${priority}`}
                    style={{ width: `${getPercentage(count, stats.total)}%` }}
                  />
                </div>
                <div className="chart-value">
                  {count} ({getPercentage(count, stats.total)}%)
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="stat-card">
          <h3>Upcoming & Overdue</h3>
          <div className="stat-items">
            <div className="stat-item highlight-danger">
              <span className="stat-label">Overdue:</span>
              <span className="stat-value">{stats.overdueTasks}</span>
            </div>
            <div className="stat-item highlight-warning">
              <span className="stat-label">Due Today:</span>
              <span className="stat-value">{stats.dueTodayTasks}</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>This Week</h3>
          <div className="stat-items">
            <div className="stat-item">
              <span className="stat-label">Created:</span>
              <span className="stat-value">{stats.createdThisWeek}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Completed:</span>
              <span className="stat-value">{stats.completedThisWeek}</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <h3>This Month</h3>
          <div className="stat-items">
            <div className="stat-item">
              <span className="stat-label">Created:</span>
              <span className="stat-value">{stats.createdThisMonth}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Completed:</span>
              <span className="stat-value">{stats.completedThisMonth}</span>
            </div>
          </div>
        </div>

        {Object.keys(stats.categoryStats).length > 0 && (
          <div className="stat-card wide">
            <h3>Category Performance</h3>
            <div className="stat-chart">
              {Object.entries(stats.categoryStats)
                .sort((a, b) => b[1].total - a[1].total)
                .map(([category, data]) => (
                  <div key={category} className="chart-bar">
                    <div className="chart-label">{category}</div>
                    <div className="chart-bar-container">
                      <div
                        className="chart-bar-fill"
                        style={{
                          width: `${getPercentage(data.completed, data.total)}%`,
                        }}
                      />
                    </div>
                    <div className="chart-value">
                      {data.completed}/{data.total} (
                      {getPercentage(data.completed, data.total)}%)
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Statistics;
