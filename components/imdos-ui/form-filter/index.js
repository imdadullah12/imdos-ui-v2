'use client';
import React from 'react';
import Fields from '../form-validator/fields';
import { Button } from '@nextui-org/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Filter } from 'lucide-react';

const FormFilter = ({ schema, variant, onSubmit, config }) => {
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
    <div className='border-0 md:border bg-white/50 dark:bg-black/50 mb-3 rounded-xl md:p-2 border-foreground-100'>
      <form onSubmit={handleSubmit(onSubmit)} className='md:px-1'>
        <div className='mb-2 mt-1'>
          <h1 className='text-xl font-bold'>
            Filter {config.adjectiveTitle ?? 'Data'}
          </h1>
          <p className='text-sm'>Select the options to filter the data</p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
          <Fields
            params={schema.fields}
            register={register}
            errors={errors}
            setValue={setValue}
            variant={variant}
            getValues={getValues}
          />
        </div>
        <div className='w-full mt-2 flex justify-between'>
          <Button
            isDisabled={loading}
            isLoading={loading}
            variant={'flat'}
            className='ml-auto'
            type='submit'
            color='primary'
          >
            {!loading && <Filter size={20} className='shrink-0' />}
            Filter
          </Button>
        </div>
      </form>
    </div>
  );
};

export default FormFilter;
