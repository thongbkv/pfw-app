import { useQuery, useMutation, useQueryClient, UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { AxiosError, AxiosResponse } from 'axios';
import { useState, useMemo, useEffect, useCallback, useRef } from 'react';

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
    disableCache?: boolean; // If true, always refetch and don't keep cache
  }
) {
  const [pageIndex, setPageIndex] = useState(1);
  const [allData, setAllData] = useState<TData | null>(null);
  const dataArrayKey = options?.dataKey || 'Tracks';
  const onDataChangeRef = useRef<typeof options.onDataChange>(options?.onDataChange);
  useEffect(() => {
    onDataChangeRef.current = options?.onDataChange;
  }, [options?.onDataChange]);
  const lastDataRef = useRef<any>(null);
  
  const { data, isLoading, error, refetch } = useApiQuery(
    [...queryKey, pageIndex.toString()],
    () => queryFn(pageIndex),
    {
      enabled: options?.enabled,
      staleTime: options?.disableCache ? 0 : (options?.staleTime || 1000 * 60 * 2),
    }
  );

  // Calculate hasMore based on pagination data
  const hasMore = useMemo(() => {
    if (!data || !(data as any)?.Data) return false;
    const { TotalRecords, PageIndex, PageSize } = (data as any).Data;
    return PageIndex * PageSize < TotalRecords;
  }, [data]);

  // Track loading-more state
  const [loadingMore, setLoadingMore] = useState(false);

  // Accumulate data when new data comes in
  useEffect(() => {
    if (!data) return;
    // Prevent infinite loops: only act when incoming data reference changes
    if (lastDataRef.current === data) return;
    lastDataRef.current = data;
    if (pageIndex === 1) {
      setAllData(data as any);
    } else {
      setAllData((prev: any) => {
        if (!prev) return data as any;
        return {
          ...(data as any),
          Data: {
            ...(data as any).Data,
            [dataArrayKey]: [
              ...(((prev as any).Data?.[dataArrayKey]) || []),
              ...(((data as any).Data?.[dataArrayKey]) || []),
            ],
          },
        };
      });
    }
    // Data for current page loaded
    setLoadingMore(false);
    if (onDataChangeRef.current) {
      onDataChangeRef.current(data, pageIndex);
    }
  }, [data, pageIndex, dataArrayKey]);

  const loadMore = useCallback(() => {
    if (hasMore) {
      setLoadingMore(true);
      setPageIndex(prev => prev + 1);
    }
  }, [hasMore]);

  const resetPagination = useCallback(() => {
    setPageIndex(1);
    setAllData(null);
    setLoadingMore(false);
  }, []);

  return {
    data: allData,
    currentPageData: data,
    isLoading,
    error,
    refetch,
    hasMore,
    loadMore,
    loadingMore,
    resetPagination,
    pageIndex,
  };
}

