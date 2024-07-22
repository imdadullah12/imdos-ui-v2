import Form from '@/components/imdos-ui/form-validator/form';
import imdos from '@/lib/imdos';
import { z } from 'zod';

const formFields = {
  email: {
    title: 'Email',
    type: 'text',
    default: '',
    validation: z
      .string()
      .refine((val) => val?.length != 0, 'Email is required'),
  },
  phone: {
    title: 'Phone',
    type: 'number',
    default: '',
    validation: z
      .string()
      .refine((val) => val?.length == 10, 'Phone number must be 10 digit'),
  },
  name: {
    title: 'Name',
    type: 'text',
    default: '',
    validation: z
      .string()
      .refine((val) => val?.length != 0, 'Name is required'),
  },
  gender: {
    title: 'Gender',
    type: 'radio',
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
    optional: true,
  },
  interested: {
    title: 'Interest In',
    type: 'select-multiple',
    options: [
      {
        label: 'Courses',
        value: 'courses',
      },
      {
        label: 'Services',
        value: 'services',
      },
    ],
  },
  password: {
    title: 'Password',
    type: 'text',
    default: '',
    validation: z
      .string()
      .refine((val) => val?.length != 0, 'Password is required'),
  },
  image: {
    title: 'File',
    type: 'file',
    default: '',
    validation: z.any().refine((val) => val, 'Image is required'),
  },
};

<Form
  schema={imdos.createSchema(formFields, {})}
  variant={'bordered'}
  onSubmit={() => {}}
/>;
