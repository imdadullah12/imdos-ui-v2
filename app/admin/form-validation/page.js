'use client';
import Form from '@/components/imdos-ui/form-validator/form';
import imdos from '@/lib/imdos';
import React from 'react';
import { z } from 'zod';

const FormValidation = () => {
  const schema = imdos.createSchema({
    email: {
      title: 'Name',
      type: 'text',
      default: 'Imdadullah',
      validation: z
        .string()
        .refine((val) => val?.length != 0, 'Name is required'),
    },
    phone: {
      title: 'Phone',
      type: 'number',
      default: '',
      validation: z
        .string()
        .refine((val) => val?.length == 10, 'Phone number must be 10 digit'),
    },
    password: {
      title: 'Password',
      type: 'password',
      default: '',
      validation: z.string().min(6, 'Password must be at least 6 characters'),
    },
    gender: {
      title: 'Gender',
      type: 'radio',
      default: 'male',
      validation: z
        .any()
        .refine((val) => val?.length > 0, 'Gender is required'), // This validation is important for the radio
      options: [
        {
          label: 'Male',
          value: 'male',
        },
        {
          label: 'Female',
          value: 'female',
        },
      ],
    },
    course: {
      title: 'Course',
      type: 'select',
      default: '',
      validation: z
        .any()
        .refine((val) => val?.length > 0, 'Course is required'),
      options: [
        {
          label: 'Web Dev',
          value: 'webdev',
        },
        {
          label: 'DevOps',
          value: 'devops',
        },
      ],
    },
    courses: {
      title: 'Courses',
      type: 'select-multiple',
      default: ['webdev'], //This should be an array
      validation: z
        .any()
        .refine((val) => val?.length > 0, 'Courses are required'),
      options: [
        {
          label: 'Web Dev',
          value: 'webdev',
        },
        {
          label: 'DevOps',
          value: 'devops',
        },
      ],
    },
    date: {
      title: 'Pick a Date',
      type: 'date',
      default: '2022-12-07', // today is applicable
      validation: z.any().refine((val) => val?.length > 0, 'Date is required'),
    },
    dateRange: {
      title: 'Pick a Date Range',
      type: 'date-range',
      default: '2023-11-12 | 2024-06-07', // default must be sent as this format // today is applicable
      validation: z.any(),
    },
    address: {
      title: 'Address',
      type: 'textarea',
      default: '',
      validation: z
        .any()
        .refine((val) => val?.length > 0, 'Address is required'),
    },
    // termsConditions: {
    //     title: 'Terms Conditions',
    //     type: 'checkbox',
    //     default: true,
    //     validation: z.any().refine((val) => val === true, 'Terms Conditions is required'), // This validation is important for the checkbox
    // },
  });

  const onSubmit = async (data) => {
    console.log(data);
  };

  return (
    <div>
      <div className='md:w-[600px]'>
        <Form
          schema={schema}
          variant={'bordered'}
          layout={''}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
};

export default FormValidation;
