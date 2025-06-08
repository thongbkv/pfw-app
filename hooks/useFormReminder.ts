import { createReminder, getReminder, updateReminder, deleteReminder } from "@/api/main/reminder";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { IdToReminderType } from "@/constants/reminder";

const useFormReminder = (id: string, options?: {params?: any}) => {
  return useData(id, {fetchItem: fetchItem, deleteItem, updateItem, createItem, validateHandler: validate})
}

  const fetchItem = (id: string, done: any, error: any) => {
    getReminder(id).then((respone: any) => {
      done(respone.Data);
    }).catch(err => error(err));
  }

const deleteItem = (id: string, done: any, onError: any) => {
  deleteReminder(id).then((respone: any) => {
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
  let result: any = {};
  if (['danKhachXemPhong', 'khaoSatPhong'].includes(IdToReminderType[item.TypeId]?.code)) {
    result = requiredValidate(item, ['TypeId', 'Dateline', 'IsDone', 'UserName', 'BuildingId', 'RoomId']);
  } else {
    result = requiredValidate(item, ['TypeId', 'Dateline', 'IsDone', 'UserName']);
  }
  return result;
}

export default useFormReminder;