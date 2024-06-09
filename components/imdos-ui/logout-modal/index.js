'use client';
import React from 'react';
import {
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Button,
} from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Logout } from '@/lib/utils/server';

const LogoutModal = () => {
    const { logout, setLogout, loading } = useImdosUI();

    const handleLogout = async () => {
        const response = await Logout();
        if (response.status == 200) {
            location.replace('/admin');
        }
    };

    return (
        <Modal
            backdrop={'blur'}
            isOpen={logout}
            onClose={() => setLogout((prev) => !prev)}
        >
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className='flex flex-col gap-1'></ModalHeader>
                        <ModalBody className='justify-center gap-0 items-center space-y-0'>
                            <img
                                src='/imdos/door.svg'
                                alt='Logout'
                                className='w-[200px] mb-4'
                            />
                            <h2 className='font-bold text-md'>Confirm Logout</h2>
                            <p className='text-sm text-foreground-400'>
                                Are your sure? You want to logout?
                            </p>
                        </ModalBody>
                        <ModalFooter className='justify-center'>
                            <Button color='danger' fullWidth variant='ghost' onPress={onClose}>
                                Close
                            </Button>
                            <Button color='danger' fullWidth isLoading={loading} isDisabled={loading} onPress={handleLogout}>
                                Logout
                            </Button>
                        </ModalFooter>
                    </>
                )}
            </ModalContent>
        </Modal>
    );
};

export default LogoutModal;
