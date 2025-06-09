import { createJob, getJob, updateJob, deleteJob } from "@/api/main/job";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { IdToJobType } from "@/constants/job";

const useFormJob = (id: string, options?: {params?: any}) => {
  return useData(id, {fetchItem: fetchItem, deleteItem, updateItem, createItem, validateHandler: validate})
}

  const fetchItem = (id: string, done: any, error: any) => {
    getJob(id).then((respone: any) => {
      done(respone.Data);
    }).catch(err => error(err));
  }

const deleteItem = (id: string, done: any, onError: any) => {
  deleteJob(id).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const updateItem = (id: number | string, data: any, done: any, onError: any) => {
  updateJob(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const createItem = (data: any, done: any, onError: any) => {
  createJob(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const validate = (item: any = {}) => {
  let result: any = {};
  if (['danKhachXemPhong'].includes(IdToJobType[item.TypeId]?.code)) {
    result = requiredValidate(item, ['TypeId',  'UserName', 'Employee', 'BuildingId', 'Urls']);
  } else if(['khaoSatPhong'].includes(IdToJobType[item.TypeId]?.code)) {
    result = requiredValidate(item, ['TypeId', 'UserName', 'Employee', 'BuildingId', 'Urls',  'Lat', 'Long']);
    console.log(result)
  } else {
    result = requiredValidate(item, ['TypeId', 'UserName', 'Employee', 'Urls']);
  }
  return result;
}

export default useFormJob;