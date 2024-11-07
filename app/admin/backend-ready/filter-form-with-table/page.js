'use client';
import React from 'react';
import useSWR from 'swr';
import imdos from '@/lib/imdos';
import toast from 'react-hot-toast';
import DataTable from '@/components/imdos-ui/data-table';
import PageLoading from '@/components/imdos-ui/page-loading';
import FormModal from '@/components/imdos-ui/form-modal';
import FormFilter from '@/components/imdos-ui/form-filter';
import PageWrapper from '@/components/imdos-ui/page-wrapper';

import { crudConfig, pageConfig } from './config';
import { Button, useDisclosure } from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Edit, Trash } from 'lucide-react';
import { z } from 'zod';

const Page = () => {
  const { data, mutate } = useSWR('/', fetchData);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { formData, setFormData, setLoading, setConfirmDialog } = useImdosUI();

  async function fetchData() {
    try {
      return await imdos.request('SELECT * FROM users');
    } catch (error) {
      toast.error(
        'Unable to complete the request, check console for more information'
      );
      console.error(error);
    }
  }

  async function onSubmit(values) {
    try {
      setLoading(true);
      const result = await imdos.formSubmit(values, formData, crudConfig);
      if (result.error) {
        throw new Error(result.message);
      }
      toast.success(result.message);
      onOpenChange();
      setFormData();
      mutate();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function onFilterSubmit(values) {
    setLoading(true);
    console.log(values);
    setLoading(false);
  }

  const tableColumns = [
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
    {
      accessorKey: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <div className='flex gap-2'>
          <Button
            variant='flat'
            isIconOnly
            onPress={() => {
              setFormData(row.original);
              onOpen();
            }}
          >
            <Edit size={20} />
          </Button>
          <Button
            variant='flat'
            isIconOnly
            color='danger'
            onPress={() => {
              setConfirmDialog({
                open: true,
                refId: row.original.id,
                data: row.original,
                table: crudConfig.tableName,
                mutate: mutate,
              });
            }}
          >
            <Trash size={20} />
          </Button>
        </div>
      ),
    },
  ];

  const filterForm = {
    age: {
      title: 'Age',
      type: 'select',
      options: [
        {
          label: 'Below 20',
          value: 'imdad',
        },
        {
          label: 'Above 20',
          value: 'kashem',
        },
      ],
      optional: false,
      onChange: (value, setValue) => {
        console.log(value);
        setValue('name', value, { shouldValidate: true });
      },
    },
    name: {
      title: 'Name',
      type: 'auto-complete',
      options: [
        {
          label: 'Imdad',
          value: 'imdad',
        },
        {
          label: 'Kashem',
          value: 'kashem',
        },
      ],
      optional: false,
    },
  };

  const tableForm = {
    name: {
      title: 'Name',
      type: 'text',
      validation: z
        .string()
        .refine((val) => val?.length != 0, 'Name is required'),
    },
    email: {
      title: 'Email',
      type: 'text',
      validation: z
        .string()
        .refine((val) => val?.length != 0, 'Email is required'),
    },
    phone: {
      title: 'Phone',
      type: 'number',
      validation: z
        .string()
        .refine((val) => val?.length == 10, 'Phone number must be 10 digit'),
    },
    password: {
      title: 'Password',
      type: 'text',
      validation: z
        .string()
        .refine((val) => val?.length != 0, 'Password is required'),
    },
    image: {
      title: 'File',
      type: 'file',
      validation: z.any().refine((val) => val, 'Image is required'),
    },
  };

  if (!data) return <PageLoading />;

  return (
    <PageWrapper config={pageConfig} hideBreadcrumb={true}>
      <FormFilter
        schema={imdos.createFilterSchema(filterForm)}
        variant={'bordered'}
        onSubmit={onFilterSubmit}
        config={pageConfig}
      />
      <DataTable
        description={'Manage users content'}
        title={pageConfig.adjectiveTitle}
        columns={tableColumns}
        data={data}
        endContent={
          <Button onPress={onOpen} color='primary' variant='flat'>
            Add New User
          </Button>
        }
      />
      <FormModal
        states={{
          isOpen,
          onOpen,
          onOpenChange: () => {
            onOpenChange();
            setFormData();
          },
        }}
        schema={imdos.createSchema(tableForm, formData)}
        onSubmit={onSubmit}
        variant={'bordered'}
        config={pageConfig}
      />
    </PageWrapper>
  );
};

export default Page;
