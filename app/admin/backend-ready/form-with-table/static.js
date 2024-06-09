'use client';
import React, { useEffect } from 'react';
import { pageConfig } from './config';
import BreadcrumbHeader from '@/components/imdos-ui/breadcrumb-header';

const Static = ({ children, endContent }) => {
  useEffect(() => {
    document.title = pageConfig.pageTitle;
  }, []);

  return (
    <React.Fragment>
      <div className='header'>
        <BreadcrumbHeader config={pageConfig} endContent={endContent} />
        {children}
      </div>
    </React.Fragment>
  );
};

export default Static;
