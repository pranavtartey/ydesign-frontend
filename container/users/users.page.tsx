'use client';

import { DataTable } from '@/components/common/data-table';
import { useUsersTable } from '@/hooks/users/useUsersTable';

export default function UsersPage() {
  const {
    data,
    columns,
    limit,
    pageCount,
    handleSearchChange,
    handlePageChange,
    filters,
    isLoading,
  } = useUsersTable();

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <DataTable
        columns={columns}
        data={data}
        pageIndex={filters.page}
        pageSize={limit}
        onPageChange={handlePageChange}
        onSearchChange={handleSearchChange}
        pageCount={pageCount}
        searchValue={filters.search}
        isLoading={isLoading}
        searchPlaceholder="Search users..."
      />
    </div>
  );
}