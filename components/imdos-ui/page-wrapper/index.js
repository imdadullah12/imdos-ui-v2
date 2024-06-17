'use client';
import React, { useEffect } from 'react';
import BreadcrumbHeader from '@/components/imdos-ui/breadcrumb-header';

const PageWrapper = ({ children, endContent, config, hideBreadcrumb }) => {
  useEffect(() => {
    document.title = config.pageTitle;
  }, []);

  return (
    <React.Fragment>
      <div className='header'>
        {!hideBreadcrumb && (
          <BreadcrumbHeader config={config} endContent={endContent} />
        )}
        {children}
      </div>
    </React.Fragment>
  );
};

export default PageWrapper;
