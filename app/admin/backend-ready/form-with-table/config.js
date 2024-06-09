import { z } from 'zod';
import imdos from '@/lib/imdos';

export const pageConfig = {
  pageTitle: 'Filter Form with DataTable',
  adjectiveTitle: 'Users',
  singularTitle: 'User',
  crudOperation: true,
};

export const crudConfig = {
  crudVariant: 'modal',
  tableName: 'users',
  initialRequest: {
    customEndpoint: '',
    query: 'SELECT * FROM users',
    params: [],
  },
};

export const crudSchema = imdos.createSchema({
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
});

export const tableConfig = [
  {
    id: 'serial',
    header: '#',
    enableHiding: false,
    accessorFn: (row) => JSON.stringify(row),
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => <p>{row.original.name}</p>,
  },
  {
    accessorKey: 'email',
    header: 'Email',
    cell: ({ row }) => <p>{row.original.email}</p>,
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    cell: ({ row }) => <p>{row.original.phone}</p>,
  },
  {
    accessorKey: 'age',
    header: 'Age',
    cell: ({ row }) => <p>{row.original.age}</p>,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <p className='capitalize'>{row.original.status}</p>,
  },
];
