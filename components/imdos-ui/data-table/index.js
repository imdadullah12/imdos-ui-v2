'use client';

import * as React from 'react';

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Input,
  Card,
  CardBody,
  CardHeader,
} from '@nextui-org/react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/imdos-ui/data-table/table';

import {
  ArrowDownAZ,
  ArrowDownUp,
  ArrowUpAZ,
  Check,
  ChevronDown,
  Search,
} from 'lucide-react';

export default function DataTable({
  data,
  columns,
  title,
  description,
  endContent,
}) {
  const [sorting, setSorting] = React.useState([]);
  const [columnFilters, setColumnFilters] = React.useState([]);
  const [columnVisibility, setColumnVisibility] = React.useState({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [globalFilter, setGlobalFilter] = React.useState('');

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
  });

  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const totalEntries = table.getFilteredRowModel().rows.length;
  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalEntries);

  return (
    <div className='w-full'>
      <Card className='bg-white/50 dark:bg-black/50 shadow-none md:border border-default-100'>
        {title && (
          <CardHeader className='flex flex-col md:flex-row justify-between items-start gap-2 md:items-center p-0 md:px-3 md:pt-3'>
            <div>
              <h1 className='text-xl font-bold'>{title}</h1>
              <p className='text-sm text-foreground-400'>{description}</p>
            </div>
            {endContent}
          </CardHeader>
        )}

        <CardBody className='p-0 md:p-3 md:pt-2'>
          <div className='flex flex-col-reverse sm:flex-row gap-2 items-start sm:items-center py-2'>
            <Input
              placeholder='Search'
              variant='bordered'
              value={globalFilter ?? ''}
              classNames={{ inputWrapper: 'border-default-100' }}
              endContent={<Search size={18} className='opacity-70' />}
              onChange={(event) => setGlobalFilter(event.target.value)}
            />
            <div className='flex gap-2'>
              <Dropdown backdrop='blur'>
                <DropdownTrigger>
                  <Button
                    variant='bordered'
                    size='sm'
                    className='shrink-0 border-default-100'
                  >
                    Columns <ChevronDown size={15} />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label='Visible Columns'>
                  {table
                    .getAllColumns()
                    .filter((column) => column.getCanHide())
                    .map((column) => {
                      return (
                        <DropdownItem
                          key={column.id}
                          className='capitalize'
                          onPress={() =>
                            column.toggleVisibility(!column.getIsVisible())
                          }
                          startContent={
                            column.getIsVisible() && <Check size={18} />
                          }
                        >
                          {column.columnDef.header}
                        </DropdownItem>
                      );
                    })}
                </DropdownMenu>
              </Dropdown>
              <Dropdown backdrop='blur'>
                <DropdownTrigger>
                  <Button
                    variant='bordered'
                    size='sm'
                    className='shrink-0 border-default-100'
                  >
                    {pageSize} <ChevronDown size={15} />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label='Page Size'>
                  {[10, 20, 30, 50].map((size) => {
                    return (
                      <DropdownItem
                        key={size}
                        className='capitalize'
                        onPress={() => table.setPageSize(size)}
                      >
                        {size}
                      </DropdownItem>
                    );
                  })}
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
          <div className='rounded-xl'>
            <Table className='whitespace-nowrap'>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const canSort =
                        header.column.columnDef.enableSorting !== false;
                      const sortingState = header.column.getIsSorted();
                      return (
                        <TableHead key={header.id}>
                          <div className='flex items-center justify-between'>
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                            {canSort && (
                              <Button
                                isIconOnly
                                size='sm'
                                variant='light'
                                onPress={() => header.column.toggleSorting()}
                              >
                                {sortingState === 'asc' ? (
                                  <ArrowUpAZ size={13} className='opacity-50' />
                                ) : sortingState === 'desc' ? (
                                  <ArrowDownAZ
                                    size={13}
                                    className='opacity-50'
                                  />
                                ) : (
                                  <ArrowDownUp
                                    size={13}
                                    className='opacity-50'
                                  />
                                )}
                              </Button>
                            )}
                          </div>
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && 'selected'}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className='py-8 text-center'
                    >
                      No results
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <div className='flex items-center justify-end space-x-2 py-4'>
            <div className='flex-1 text-[13px] text-muted-foreground'>
              Showing {from} to {to} of {totalEntries} entries
            </div>
            <div className='space-x-2'>
              <Button
                variant='flat'
                size='sm'
                onPress={() => table.previousPage()}
                isDisabled={!table.getCanPreviousPage()}
              >
                Previous
              </Button>
              <Button
                variant='flat'
                size='sm'
                onPress={() => table.nextPage()}
                isDisabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
