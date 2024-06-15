import React from 'react';
import Sidebar from '@/layouts/admin/sidebar';
import Navbar from '@/layouts/admin/navbar';
import ConfirmDialog from '@/components/imdos-ui/confirm-dialog';

const AdminLayout = ({ children }) => {
  return (
    <React.Fragment>
      <div className='flex'>
        <Navbar />
        <Sidebar />
      </div>
      <div className='lg:ml-[300px] mt-[80px] flex-1 p-3'>
        {children}
        <ConfirmDialog />
      </div>
    </React.Fragment>
  );
};

export default AdminLayout;
