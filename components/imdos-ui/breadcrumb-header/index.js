import Link from 'next/link';
import React from 'react';
import { Divider } from '@nextui-org/react';
import { Dot } from 'lucide-react';

const BreadcrumbHeader = ({ config, endContent }) => {
  return (
    <div>
      <div className='flex flex-col md:flex-row justify-between md:items-center'>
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
      <Divider className='my-3' />
    </div>
  );
};

export default BreadcrumbHeader;
