'use client';
import toast from 'react-hot-toast';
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

export default function ConfirmDialog() {
  const { confirmDialog, setConfirmDialog, loading, setLoading } = useImdosUI();

  const handleConfirm = async () => {
    setLoading(true);
    if (confirmDialog.action) {
      confirmDialog.action();
    } else {
      try {
        const formData = new FormData();
        formData.append('refId', confirmDialog?.refId);
        const request = await fetch(
          `/api/imdos/form/${confirmDialog?.table}/delete`,
          {
            method: 'POST',
            body: formData,
          }
        );

        const response = await request.json();

        if (!request.ok) {
          throw new Error(response.message);
        }

        confirmDialog.mutate();
        toast.success(response.message);
      } catch (error) {
        toast.error(error.message);
      }
    }
    setConfirmDialog();
    setLoading(false);
  };

  return (
    <Modal
      backdrop={'blur'}
      isOpen={confirmDialog?.open}
      className='dark:bg-zinc-950'
      onClose={() => {
        setConfirmDialog({ open: false, refId: null });
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className='flex flex-col gap-1 bg-zinc-100 dark:bg-zinc-900'>
              Are you absolutely sure?
            </ModalHeader>
            <ModalBody>
              <p className='text-[14px] pt-3'>
                {confirmDialog.message ??
                  'This action cannot be undone. This will permanently delete your account and remove your data from our servers.'}
              </p>
            </ModalBody>
            <ModalFooter>
              <Button color='danger' variant='ghost' onPress={onClose}>
                Close
              </Button>
              <Button
                isLoading={loading}
                disabled={loading}
                color='danger'
                onPress={handleConfirm}
              >
                {confirmDialog.confirmText ?? 'Delete'}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
