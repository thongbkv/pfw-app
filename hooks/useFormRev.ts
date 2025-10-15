import { createJob, getJob, updateJob, deleteJob } from "@/api/main/job";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { IdToJobType, JobStatuses } from "@/constants/job";
import {
  createOpportunity,
  deleteOpportunity,
  getOpportunity,
  updateOpportunity,
} from "@/api/main/opportunity";
import { opportunityLevelsMap } from "@/constants/opportunity";
import {
  createRevenue,
  deleteRevenue,
  getRevenue,
  updateRevenue,
} from "@/api/main/revenue";

const useFormRev = (id: string, options?: { params?: any }) => {
  return useData(id, {
    fetchItem: fetchItem,
    deleteItem,
    updateItem,
    createItem,
    validateHandler: validate,
    requireInitializeData: true,
  });
};

const fetchItem = (id: string, done: any, error: any) => {
  getRevenue(id)
    .then((respone: any) => {
      done(respone.Data);
    })
    .catch((err) => error(err));
};

const deleteItem = (id: string, done: any, onError: any) => {
  deleteRevenue(id)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const updateItem = (
  id: number | string,
  data: any,
  done: any,
  onError: any
) => {
  updateRevenue(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const createItem = (data: any, done: any, onError: any) => {
  createRevenue(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const validate = (item: any = {}) => {
  const baseValidateFields = ["TypeId", "Amount", "PaymentDate", "Content"];

  return requiredValidate(item, baseValidateFields);
};

export default useFormRev;
