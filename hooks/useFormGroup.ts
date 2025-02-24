import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { getGroup, deleteGroup, updateGroup, createGroup } from "@/api/main/group";

const useFormGroup = (id: string, options?: {params?: any}) => {
  return useData(id, {fetchItem: fetchItem, deleteItem, updateItem, createItem, validateHandler: validate})
}

  const fetchItem = (id: string, done: any, error: any) => {
    getGroup(id).then((respone: any) => {
      done(respone.Data);
    }).catch(err => error(err));
  }

const deleteItem = (id: string, done: any, onError: any) => {
  deleteGroup(id).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const updateItem = (id: number | string, data: any, done: any, onError: any) => {
  updateGroup(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const createItem = (data: any, done: any, onError: any) => {
  createGroup(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const validate = (item: any = {}) => {
  const { valid, errors } = requiredValidate(item, ['Name', 'ParentId']);

  return { valid, errors };
}

export default useFormGroup;