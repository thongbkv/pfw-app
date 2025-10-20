import { createJob, getJob, updateJob, deleteJob } from "@/api/main/job";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { IdToJobType, JobStatuses } from "@/constants/job";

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
  const baseValidateFields = ['TypeId', 'Employee' ];
  if (['danKhachXemPhong'].includes(IdToJobType[item.TypeId]?.code)) {
    result = requiredValidate(item, [...baseValidateFields, 'BuildingId']);
  } else if(['khaoSatPhong'].includes(IdToJobType[item.TypeId]?.code)) {
    result = requiredValidate(item, [...baseValidateFields, 'BuildingId',  'Lat', 'Long']);
  } else if(['dangTin'].includes(IdToJobType[item.TypeId]?.code)) {
    result = requiredValidate(item, baseValidateFields);
  } else {
    result = requiredValidate(item, [...baseValidateFields, 'AfterStatusId', 'UserName']);
  }

  if (result.valid) {
    if (item.StatusId === JobStatuses.pending.id) {
      result = requiredValidate(item, ['DueDate']);
    } else {
      result = requiredValidate(item, ['Urls']);
    }

  }
  return result;
}

export default useFormJob;