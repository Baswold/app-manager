import React from 'react';
import { useApp } from '../context/AppContext';

const Notification = () => {
  const { notification } = useApp();

  if (!notification) return null;

  return (
    <div className={`notification notification-${notification.type}`}>
      {notification.message}
    </div>
  );
};

export default Notification;
