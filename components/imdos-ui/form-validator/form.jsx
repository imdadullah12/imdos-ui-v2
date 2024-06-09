'use client';
import React from 'react';
import Fields from './fields';
import { Button } from '@nextui-org/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const Form = ({ schema, variant, layout, onSubmit }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema.validation),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col space-y-2'>
      <Fields
        params={schema.fields}
        register={register}
        errors={errors}
        setValue={setValue}
        layout={layout}
        variant={variant}
      />
      <Button className='w-auto ml-auto' variant={variant} type='submit'>
        Submit
      </Button>
    </form>
  );
};

export default Form;
