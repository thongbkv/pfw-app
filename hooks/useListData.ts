import { useMemo, useState } from "react";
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

  const load = ({params, onDone, onError}: {params?: any, onDone?: any, onError?: any}) => {
    setLoading(true);
    setCurrentPage(1);
    setSearchParams(params)

    fetchHandler({params: {...(params || {}), PageIndex: currentPage}}).then((data: any) => {
      const list: any[] = data.Data[listKey];
      setData(list);
      setMetaData(data.Data);
      setLoading(false);
      onDone?.(data);
    }).catch((error: any) => {
      setLoading(false);
      setMetaData({});
      setData([]);
      showToast({message: error.message});
      onError?.(error);
    })
  };

  const reload = () => {
    load({params: searchParams})
  }

  const loadMore = () => {
    setLoading(true);
    fetchHandler({params: {...(searchParams || {}), PageIndex: currentPage + 1}}).then((res: any) => {
      const list: any[] = res.Data[listKey];

      setData([...data, ...list]);
      setMetaData(res.Data);

      setLoading(false);
      setCurrentPage(currentPage + 1);
    }).catch((error: any) => {
      setLoading(false);
      showToast({message: error.message});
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
    reload,
  };
};

export default useListData;
