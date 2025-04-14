import { useMemo, useRef, useState } from "react";
import useToast from "./useToast";

const useListData = (
  fetchHandler: (params: any) => Promise<any>,
  listKey: string,
) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const [metaData, setMetaData] = useState<any>({});
  const canLoadMore = useMemo(() => {
    return metaData.PageSize * metaData.PageIndex < metaData.TotalRecords
  }, [metaData, currentPage])
  const [searchParams, setSearchParams] = useState()
  const [isReloading, setIsReloading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const load = ({params, onDone, onError}: {params?: any, onDone?: any, onError?: any}) => {
    setLoading(true);
    setCurrentPage(1);
    setSearchParams(params)

    fetchHandler({params: {...(params || {}), PageIndex: 1}}).then((data: any) => {
      const list: any[] = data.Data[listKey];
      setData(list);
      setMetaData(data.Data);
      
      onDone?.(data);
    }).catch((error: any) => {
      setMetaData({});
      setData([]);
      showToast({message: error.message});
      onError?.(error);
    }).finally(() => {
      setLoading(false);
      setIsReloading(false);
    })
  };

  const reload = () => {
    setIsReloading(true);
    load({params: searchParams})
  }

  const loadMore = () => {
    setLoading(true);
    setIsLoadingMore(true);
    fetchHandler({params: {...(searchParams || {}), PageIndex: currentPage + 1}}).then((res: any) => {
      const list: any[] = res.Data[listKey];

      setData([...data, ...list]);
      setMetaData(res.Data);

      setCurrentPage(currentPage + 1);
    }).catch((error: any) => {
      showToast({message: error.message});
    }).finally(() => {
      setLoading(false);
      setIsLoadingMore(false);
    })
  };

  return {
    currentPage,
    data,
    loading,
    load,
    loadMore,
    metaData,
    canLoadMore,
    reloading: isReloading,
    loadingMore: isLoadingMore,
    reload,
  };
};

export default useListData;
