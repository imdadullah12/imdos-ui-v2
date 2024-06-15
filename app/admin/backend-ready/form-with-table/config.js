import { z } from 'zod';

export const pageConfig = {
  pageTitle: 'Form with DataTable',
  adjectiveTitle: 'Users',
  singularTitle: 'User',
  crudOperation: true,
};

export const crudConfig = {
  tableName: 'users',
  serverValidation: {
    email: 'required|unique',
  },
  fileUpload: true,
  fileDestination: 'users',
  fileMemeType: ['jpg', 'jpeg', 'png'],
};

export const crudSchema = {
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
