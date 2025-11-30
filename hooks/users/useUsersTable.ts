import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { userColumns } from '@/container/users/columns';

const limit = 10;

export const useUsersTable = () => {
  const [filters, setFilters] = useState({
    page: 1,
    search: '',
    limit,
  });

  // Fetch data using React Query
  const { data, isLoading } = useQuery({
    queryKey: ['users', filters],
    queryFn: async () => {
      const response = await fetch(
        `/api/users?page=${filters.page}&limit=${filters.limit}&search=${filters.search}`
      );
      return response.json();
    },
  });

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, page: 1, search: value }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const pageCount = Math.ceil((data?.count || 0) / limit);

  return {
    data: data?.data || [],
    columns: userColumns,
    limit,
    pageCount,
    handleSearchChange,
    handlePageChange,
    filters,
    isLoading,
  };
};