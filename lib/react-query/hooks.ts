import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { AxiosError, AxiosResponse } from 'axios';
import { useState, useMemo, useEffect, useCallback } from 'react';

// Generic query hook with better typing
export function useApiQuery<TData = unknown, TError = AxiosError>(
  queryKey: string[],
  queryFn: () => Promise<TData>,
  options?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>
) {
  return useQuery<TData, TError>({
    queryKey,
    queryFn,
    ...options,
  });
}

// Generic mutation hook with better typing
export function useApiMutation<TData = unknown, TError = AxiosError, TVariables = unknown>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, TError, TVariables>, 'mutationFn'>
) {
  return useMutation<TData, TError, TVariables>({
    mutationFn,
    ...options,
  });
}

// Hook to invalidate queries
export function useInvalidateQueries() {
  const queryClient = useQueryClient();
  
  return {
    invalidateQueries: (queryKey: string[]) => {
      return queryClient.invalidateQueries({ queryKey });
    },
    invalidateAllQueries: () => {
      return queryClient.invalidateQueries();
    },
    removeQueries: (queryKey: string[]) => {
      return queryClient.removeQueries({ queryKey });
    },
  };
}

// Hook to prefetch queries
export function usePrefetchQuery() {
  const queryClient = useQueryClient();
  
  return {
    prefetchQuery: <TData = unknown>(
      queryKey: string[],
      queryFn: () => Promise<TData>,
      options?: { staleTime?: number }
    ) => {
      return queryClient.prefetchQuery({
        queryKey,
        queryFn,
        staleTime: options?.staleTime || 1000 * 60 * 5, // 5 minutes default
      });
    },
  };
}

// Hook for pagination with hasMore and loadMore
export function useApiQueryWithPagination<TData = any>(
  queryKey: string[],
  queryFn: (pageIndex: number) => Promise<TData>,
  options?: {
    enabled?: boolean;
    staleTime?: number;
    pageSize?: number;
    dataKey?: string; // Key to access the data array (e.g., 'Tracks', 'Items', etc.)
    onDataChange?: (data: TData, pageIndex: number) => void;
  }
) {
  const [pageIndex, setPageIndex] = useState(1);
  const [allData, setAllData] = useState<TData | null>(null);
  
  const { data, isLoading, error, refetch } = useApiQuery(
    [...queryKey, pageIndex.toString()],
    () => queryFn(pageIndex),
    {
      enabled: options?.enabled,
      staleTime: options?.staleTime || 1000 * 60 * 2,
    }
  );

  // Calculate hasMore based on pagination data
  const hasMore = useMemo(() => {
    if (!data || !(data as any)?.Data) return false;
    const { TotalRecords, PageIndex, PageSize } = (data as any).Data;
    return PageIndex * PageSize < TotalRecords;
  }, [data]);

  // Accumulate data when new data comes in
  useEffect(() => {
    if (data) {
      if (pageIndex === 1) {
        setAllData(data);
      } else {
        setAllData((prev: any) => {
          if (!prev) return data;
          const dataKey = options?.dataKey || 'Tracks'; // Default to 'Tracks' if not provided
          return {
            ...data,
            Data: {
              ...(data as any).Data,
              [dataKey]: [...((prev as any).Data?.[dataKey] || []), ...((data as any).Data?.[dataKey] || [])]
            }
          };
        });
      }
      options?.onDataChange?.(data, pageIndex);
    }
  }, [data, pageIndex, options]);

  const loadMore = useCallback(() => {
    if (hasMore) {
      setPageIndex(prev => prev + 1);
    }
  }, [hasMore]);

  const resetPagination = useCallback(() => {
    setPageIndex(1);
    setAllData(null);
  }, []);

  return {
    data: allData,
    currentPageData: data,
    isLoading,
    error,
    refetch,
    hasMore,
    loadMore,
    resetPagination,
    pageIndex,
  };
}

