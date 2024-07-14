import DashboardWidget from '@/components/imdos-ui/dashboard-widget';
import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
        {Array.from({ length: 4 }, (_, index) => (
          <DashboardWidget
            key={index}
            icon={'Trash'}
            description={'Course in progress'}
            count={99}
            color='success'
          />
        ))}
        {Array.from({ length: 4 }, (_, index) => (
          <DashboardWidget
            key={index}
            icon={'Home'}
            description={'Course in progress'}
            count={100}
            color='warning'
            rounded={'xl'}
          />
        ))}
        {Array.from({ length: 4 }, (_, index) => (
          <DashboardWidget
            key={index}
            icon={'Search'}
            description={'Course in progress'}
            count={100}
            color='primary'
          />
        ))}
        {Array.from({ length: 4 }, (_, index) => (
          <DashboardWidget
            key={index}
            icon={'Shield'}
            description={'Course in progress'}
            count={100}
            color='secondary'
          />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
