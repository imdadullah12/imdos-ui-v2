'use client';
import React from 'react';
import Fields from './fields';
import { Button } from '@nextui-org/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useImdosUI } from '@/providers/ImdosProvider';

const Form = ({ schema, variant, layout, onSubmit, modalConfig }) => {
  const { loading } = useImdosUI();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema.validation),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col space-y-3'>
      <Fields
        params={schema.fields}
        register={register}
        errors={errors}
        setValue={setValue}
        layout={layout}
        variant={variant}
        getValues={getValues}
      />
      {modalConfig ? (
        <React.Fragment>
          <div className='pb-[40px]'></div>
          <div className='absolute bottom-0 flex justify-end gap-2 left-0 py-2.5 px-3 w-full backdrop-blur-md z-[10]'>
            <Button
              onPress={modalConfig.onClose}
              variant={'ghost'}
              color='danger'
              type='button'
            >
              Close
            </Button>
            <Button
              isDisabled={loading}
              isLoading={loading}
              variant={'flat'}
              color='primary'
              type='submit'
            >
              Submit
            </Button>
          </div>
        </React.Fragment>
      ) : (
        <Button
          isDisabled={loading}
          isLoading={loading}
          variant={'flat'}
          color='primary'
          className='w-auto ml-auto'
          type='submit'
        >
          Submit
        </Button>
      )}
    </form>
  );
};

export default Form;
