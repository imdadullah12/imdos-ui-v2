'use client';
import React from 'react';
import useSWR from 'swr';
import Static from './static';
import imdos from '@/lib/imdos';
import toast from 'react-hot-toast';
import DataTable from '@/components/imdos-ui/data-table';
import PageLoading from '@/components/imdos-ui/page-loading';
import { crudConfig, tableConfig } from './config';
import { Button } from '@nextui-org/react';

const Page = () => {
  const { data, mutate } = useSWR('/', fetchData);

  async function fetchData() {
    try {
      const data = await imdos.request(
        crudConfig.initialRequest.query,
        crudConfig.initialRequest.params
      );
      return data;
    } catch (error) {
      toast.error(
        'Unable to complete the request, check console for more information'
      );
      console.error(error);
    }
  }

  if (!data) return <PageLoading />;

  return (
    <Static endContent={<Button variant='flat'>Add New User</Button>}>
      <DataTable data={data ?? []} columns={tableConfig} />
    </Static>
  );
};

export default Page;
