'use client';
import React from 'react';
import useSWR from 'swr';
import Static from './static';
import imdos from '@/lib/imdos';
import toast from 'react-hot-toast';
import DataTable from '@/components/imdos-ui/data-table';
import PageLoading from '@/components/imdos-ui/page-loading';
import FormModal from '@/components/imdos-ui/form-modal';

import { crudConfig, crudSchema, pageConfig } from './config';
import { Button, useDisclosure } from '@nextui-org/react';
import { useImdosUI } from '@/providers/ImdosProvider';
import { Edit, Trash } from 'lucide-react';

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

  if (!data) return <PageLoading />;

  const tableConfig = [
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

  return (
    <Static>
      <DataTable
        description={'Manage users content'}
        title={pageConfig.adjectiveTitle}
        columns={tableConfig}
        data={data}
        endContent={
          <Button onPress={onOpen} variant='flat'>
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
        schema={imdos.createSchema(crudSchema, formData)}
        onSubmit={onSubmit}
        variant={'bordered'}
        config={pageConfig}
      />
    </Static>
  );
};

export default Page;
