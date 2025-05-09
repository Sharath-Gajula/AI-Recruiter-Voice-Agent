import React from 'react';
import DashboardProvider from './provider'; // default import

const DashboardLayout = ({ children }) => {
  return (
    <div>
      <DashboardProvider>
        {children}
      </DashboardProvider>
    </div>
  );
};

export default DashboardLayout;
