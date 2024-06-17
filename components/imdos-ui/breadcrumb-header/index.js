import Link from 'next/link';
import React from 'react';
import { Dot } from 'lucide-react';

const BreadcrumbHeader = ({ config, endContent }) => {
  return (
    <div className='border-0 md:border mb-3 rounded-xl md:p-2 border-foreground-100'>
      <div className='flex flex-col md:flex-row justify-between md:items-center md:px-1'>
        <div className='texts'>
          <h2 className='font-bold text-xl'>{config.pageTitle}</h2>
          <Link
            href='/admin/dashboard'
            className='text-sm text-foreground hover:underline'
          >
            Dashboard
          </Link>
          <Dot className='inline' />
          <span className='text-sm text-foreground-300 cursor-pointer font-bold'>
            {config.pageTitle}
          </span>
        </div>
        <div className='mt-1 md:mt-0'>{endContent}</div>
      </div>
    </div>
  );
};

export default BreadcrumbHeader;
