'use client';
import DataTable from '@/components/imdos-ui/data-table';
import PageLoading from '@/components/imdos-ui/page-loading';
import imdosRequest from '@/lib/imdos';
import { Button } from '@nextui-org/react';
import React from 'react';

const DataTableUsage = () => {
  const [tableData, setTableData] = React.useState(null);

  const getUsers = async () => {
    const users = await imdosRequest.request('SELECT * FROM users');
    console.log(users);
    setTableData(users);
  };

  React.useEffect(() => {
    getUsers();
  }, []);

  const columns = [
    {
      id: 'serial',
      header: '#',
      enableHiding: false,
      accessorFn: (row) => JSON.stringify(row),
      cell: ({ row }) => row.index + 1,
    },
    {
      accessorKey: 'name',
      header: 'User Details',
      cell: ({ row }) => (
        <div>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'amount',
      header: 'Recharge Details',
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'order_id',
      header: 'Transaction Details',
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'created_at',
      enableSorting: false,
      header: 'Created At',
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'sdsd',
      enableSorting: false,
      header: 'Created At',
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          <p>{row.original.name}</p>
          <p className='text-sm text-foreground-400'>{row.original.phone}</p>
          <p className='text-sm text-foreground-400'>{row.original.email}</p>
        </div>
      ),
    },
  ];

  if (!tableData) {
    return <PageLoading />;
  }

  return (
    <div>
      <DataTable
        data={tableData ?? []}
        columns={columns}
        title={'Users Table Data'}
        description={'Showing data from the users tables'}
        endContent={<Button color="primary" variant='flat'>Add Button</Button>}
      />
    </div>
  );
};

export default DataTableUsage;
