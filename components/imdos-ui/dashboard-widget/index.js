import clsx from 'clsx';
import { icons } from 'lucide-react';
import React from 'react';

const DashboardWidget = ({ icon, description, count, color, rounded }) => {
  const Icon = icons[icon];
  return (
    <div
      className={clsx(
        'rounded-lg border p-3 py-7 bg-white/50 dark:bg-black/50 relative overflow-hidden',
        `border-${color}`
      )}
    >
      <h1 className='text-2xl font-bold'>{count}</h1>
      <p className='text-sm'>{description}</p>
      <div
        className={clsx(
          'absolute w-[100px] h-[100%] top-0 right-[-40px] rotate-[55deg]',
          `bg-${color}/20 dark:bg-${color}/10 rounded-${rounded ?? '3xl'}`
        )}
      ></div>
      <Icon
        className='absolute right-[10px] top-[50%] translate-y-[-50%]'
        size={30}
      />
    </div>
  );
};

export default DashboardWidget;
