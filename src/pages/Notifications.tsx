import React from 'react';
import NotificationCenter from '@/components/NotificationCenter';

const Notifications = () => {
  return (
    <div className="min-h-screen bg-background  bg-black">
      <div className="container mx-auto p-0 sm:px-6 lg:px-8 py-1 w-screen-sm">
        <NotificationCenter />
      </div>
    </div>
  );
};

export default Notifications;
