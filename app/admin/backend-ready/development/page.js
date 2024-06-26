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
      return await imdos.request('SELECT * FROM development');
    } catch (error) {
      toast.error(
        'Unable to complete the request, check console for more information'
      );
      console.error(error);
    }
  }

  async function onSubmit(values) {
    console.log(values);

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
      accessorKey: 'gender',
      header: 'Gender',
      cell: ({ row }) => <p>{row.original.gender}</p>,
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

  const manageForm = {
    // hidden: {
    //   title: 'This is hidden',
    //   type: 'hidden',
    //   default: '19',
    //   validation: z
    //     .string()
    //     .refine((val) => val?.length != 0, 'This is required'),
    // },
    hidden: {
      title: 'hidden',
      type: 'hidden',
      validation: z
        .string()
        .refine((val) => val?.length != 0, 'This is required'),
    },
  };

  if (!data) return <PageLoading />;

  return (
    <PageWrapper config={pageConfig} hideBreadcrumb={true}>
      <DataTable
        description={'Manage users content'}
        title={pageConfig.adjectiveTitle}
        columns={tableColumns}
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
        schema={imdos.createSchema(manageForm, formData)}
        onSubmit={onSubmit}
        variant={'bordered'}
        config={pageConfig}
      />
    </PageWrapper>
  );
};

export default Page;
