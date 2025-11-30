'use client';

import { ColumnDef } from '@tanstack/react-table';

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export const userColumns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({ row }) => (
      <span className="capitalize">{row.getValue('role')}</span>
    ),
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => (
      <button 
        onClick={() => console.log('Edit', row.original)}
        className="px-2 py-1 bg-blue-500 text-white rounded"
      >
        Edit
      </button>
    ),
  },
];