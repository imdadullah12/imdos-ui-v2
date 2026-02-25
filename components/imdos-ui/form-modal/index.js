'use client';
import React from 'react';
import Form from '../form-validator/form';
import { Modal, ModalContent, ModalHeader, ModalBody } from '@nextui-org/react';

const FormModal = ({ states, schema, variant, config, onSubmit }) => {
  return (
    <Modal
      backdrop='blur'
      className='max-h-[80vh]'
      isOpen={states.isOpen}
      onOpenChange={states.onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <React.Fragment>
            <ModalHeader className='flex flex-col gap-1 p-4'>
              Manage {config.singularTitle}
            </ModalHeader>
            <ModalBody className='p-4 overflow-y-auto no-scrollbar bg-zinc-100 dark:bg-black/50'>
              <Form
                schema={schema}
                variant={variant}
                onSubmit={onSubmit}
                modalConfig={{ onClose }}
              />
            </ModalBody>
          </React.Fragment>
        )}
      </ModalContent>
    </Modal>
  );
};

export default FormModal;
