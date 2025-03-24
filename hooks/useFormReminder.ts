import { createReminder, getReminder, updateReminder } from "@/api/main/reminder";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { getGroup, deleteGroup, updateGroup, createGroup } from "@/api/main/group";

const useFormReminder = (id: string, options?: {params?: any}) => {
  return useData(id, {fetchItem: fetchItem, deleteItem, updateItem, createItem, validateHandler: validate})
}

  const fetchItem = (id: string, done: any, error: any) => {
    getReminder(id).then((respone: any) => {
      done(respone.Data);
    }).catch(err => error(err));
  }

const deleteItem = (id: string, done: any, onError: any) => {
  deleteGroup(id).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const updateItem = (id: number | string, data: any, done: any, onError: any) => {
  updateReminder(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const createItem = (data: any, done: any, onError: any) => {
  createReminder(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const validate = (item: any = {}) => {
  const { valid, errors } = requiredValidate(item, ['TypeJob', 'Deadline', 'IsDone', 'UserName']);

  return { valid, errors };
}

export default useFormReminder;