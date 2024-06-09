'use client';
import React from 'react';
import { Button } from '@nextui-org/react';
import { Lock } from 'lucide-react';
import { Logout } from '@/lib/utils/server';

const InvalidAuth = () => {
  const handleLogout = async () => {
    const response = await Logout();
    if (response.status == 200) {
      location.replace('/admin');
    }
  };

  return (
    <div>
      <div className='h-screen flex items-center justify-center px-4'>
        <div className='border md:w-[400px] rounded-md p-3 py-5 text-center space-y-2'>
          <Lock className='m-auto' size={35} />
          <h1 className='font-bold text-xl'>Invalid Authentication</h1>
          <p className='text-sm text-foreground-400'>
            Your authentication is invalid. Please log in again to access your
            dashboard
          </p>
          <Button
            onPress={handleLogout}
            variant='flat'
            fullWidth
            color='danger'
          >
            Login Again
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InvalidAuth;
