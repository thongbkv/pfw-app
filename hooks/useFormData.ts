import { isEqual } from "@/utils";
import { useEffect, useMemo, useState } from "react";
import useToast from "./useToast";

const useFormData = (
  id: number | string | undefined | null,
  options: {
    inititalData?: any;
    fetchItem?: (
      id: string,
      done: (data: any) => void,
      error: (error: any) => void
    ) => any;
    deleteItem?: (
      id: string,
      done: (data: any) => void,
      error: (error: any) => void
    ) => any;
    updateItem?: (
      id: string,
      data: any,
      done: (data: any) => void,
      error: (error: any) => void
    ) => any;
    createItem?: (
      data: any,
      done: (data: any) => void,
      error: (error: any) => void
    ) => any;
    validateHandler?: (item: any, originalItem: any) => {valid: boolean, errors?: any};
    requireInitializeData?: boolean;
  }
) => {
  const [originalItem, setOriginalItem] = useState<any>({});
  const [item, setItem] = useState<any>(options.inititalData || {});
  const [changes, setChanges] = useState(new Set());
  const [loading, setLoading] = useState(!!id);
  const { fetchItem, deleteItem, validateHandler, updateItem, createItem } = options;
  const [errors, setErrors] = useState<any>({});
  const { show: showToast } = useToast();

  useEffect(() => {
    if (id || options.requireInitializeData) {
      load();
    }
  }, []);

  const handleChange = (name: string, value: any) => {
    if (isEqual(originalItem[name], value)) {
      changes.delete(name);
    } else {
      changes.add(name);
    }

    setChanges(new Set(changes));
    item[name] = value;
    setItem({...item});
  };

  const handleSubmit = ({mode, onDone, onError, extraData}: {extraData?: any, mode: 'edit' | 'new', onDone?: (res: any) => void, onError?: (error: any) => void, disableReload?: boolean}) => {
    if (mode === 'new') {
      handleCreate({extraData, done: (res) => {
        setOriginalItem({...res.Data});
        setItem({...res.Data});
        setChanges(new Set());
        onDone?.(res);
      }, errorCallback: onError});
    } else {
      handleUpdate({done: (res) => {
        onDone?.(res);

      }, errorCallback: onError});
    }
  };

  const handleUpdate = ({done, errorCallback}: {done?: (res: any) => void, errorCallback?: (error: any) => void}) => {
    setLoading(true);
    updateItem?.(id as string, item, (data) => {
      setLoading(false);
      done?.(data);
      setOriginalItem({...data.Data});
      setItem({...data.Data});
      setChanges(new Set());
    }, (error: any) => {
      errorCallback?.(error);
      setLoading(false);
    })
  }

  const handleCreate = ({done, errorCallback, extraData}: {extraData?: any, done?: (res: any) => void, errorCallback?: (error: any) => void}) => {
    setLoading(true);
    createItem?.({...item, ...(extraData || {})}, (data) => {
      setLoading(false);
      done?.(data);
    }, (error: any) => {
      errorCallback?.(error);
      setLoading(false);
    })
  }

  const handleDelete = ({done, errorCallback}: {done: () => void, errorCallback: (error: any) => void}) => {
    setLoading(true);
    deleteItem?.(
      id as string,
      () => {
        setLoading(false);
        done();
      },
      (error: any) => {
        setLoading(false);
        errorCallback?.(error);
      }
    );
  };

  const load = () => {
    setLoading(true);
    fetchItem?.(
      id as string,
      (data: any) => {
        setOriginalItem(data);

        setItem(JSON.parse(JSON.stringify(data)));
        setChanges(new Set());
        setLoading(false);
      },
      (err: any) => {
        setLoading(false);
        showToast({message: err.message});
      }
    );
  };

  const reload = load;

  const changed = useMemo(() => {
    return !!changes.size;
  }, [changes]);

  const isValid = useMemo(
    () => {
      const result = (validateHandler ? validateHandler(item, originalItem) : {valid: true});
      setErrors(result.errors);
      return result.valid;
    },
    [item, originalItem]
  );

  return {
    item,
    originalItem,
    loading,
    changed,
    changes,
    handleChange,
    handleSubmit,
    handleUpdate,
    handleDelete,
    reload,
    errors,
    isValid,
  };
};

export default useFormData;
