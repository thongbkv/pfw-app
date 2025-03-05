import { createKPI, getKPI, updateKPI } from "@/api/main/kpi";
import useData from "./useFormData";
import { requiredValidate } from "./utils";

const useFormKpi = (id: string, options?: {params?: any}) => {
  return useData(id, {fetchItem: fetchItem, updateItem, createItem, validateHandler: validate})
}

  const fetchItem = (id: string, done: any, error: any) => {
    getKPI(id).then((respone: any) => {
      done(respone.Data);
    }).catch(err => error(err));
  }


const updateItem = (id: number | string, data: any, done: any, onError: any) => {
  updateKPI(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const createItem = (data: any, done: any, onError: any) => {
  createKPI(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const validate = (item: any = {}) => {
  const { valid, errors } = requiredValidate(item, ['Year', 'Month', 'BranchId', 'GroupId', 'Staff', 'DigmanKPI', 'SalesmanKPI']);

  return { valid, errors };
}

export default useFormKpi;