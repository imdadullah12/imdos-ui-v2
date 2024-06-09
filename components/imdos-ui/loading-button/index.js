'use client';
import React from 'react';
import clsx from 'clsx';
import { Button } from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';

export const LoadingButton = ({ children, className }) => {
    const { loading } = useImdosUI();
    return (
        <Button
            variant='flat'
            type='submit'
            className={clsx(className)}
            isLoading={loading}
        >
            {children}
        </Button>
    );
};
