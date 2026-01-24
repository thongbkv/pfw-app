import { createJob, getJob, updateJob, deleteJob } from "@/api/main/job";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import { IdToJobType, JobStatuses } from "@/constants/job";
import {
  createOpportunity,
  deleteOpportunity,
  getOpportunity,
  matchCodePriceOpportunity,
  updateOpportunity,
} from "@/api/main/opportunity";
import { opportunityLevelsMap } from "@/constants/opportunity";

const useFormOpportunity = (
  id: string,
  options?: { params?: any; isMatchCodePrice?: boolean }
) => {
  const { isMatchCodePrice } = options || {};
  return useData(id, {
    fetchItem: fetchItem,
    deleteItem,
    updateItem: isMatchCodePrice ? matchCodePriceItem : updateItem,
    createItem,
    validateHandler: isMatchCodePrice ? validateMatchCodePrice : validate,
    requireInitializeData: true,
  });
};

const fetchItem = (id: string, done: any, error: any) => {
  getOpportunity(id)
    .then((respone: any) => {
      done(respone.Data);
    })
    .catch((err) => error(err));
};

const deleteItem = (id: string, done: any, onError: any) => {
  deleteOpportunity(id)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const matchCodePriceItem = (
  id: number | string,
  data: any,
  done: any,
  onError: any
) => {
  matchCodePriceOpportunity(data)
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
  updateOpportunity(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const createItem = (data: any, done: any, onError: any) => {
  createOpportunity(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const validate = (item: any = {}) => {
  let result: any = {};
  const baseValidateFields = [
    "StageId",
    "StatusId",
    "EstimatedPaymentDate",
    "UserName",
    "SaleUserName",
    "TargetArea",
  ];
  if (["thatBai"].includes(opportunityLevelsMap[item.StageId]?.code)) {
    result = requiredValidate(item, [
      ...baseValidateFields,
      "BuildingId",
      "ApartmentId",
      "ReasonId",
      "ApartmentPrice",
      "ContractMonths",
      "DepositDate",
      "ExpectedCommission"
    ]);
  } else if (
    ["tiemNang"].includes(opportunityLevelsMap[item.StageId]?.code)
  ) {
    result = requiredValidate(item, [
      ...baseValidateFields,
      "BuildingId",
      "ApartmentId",
      "ApartmentPrice",
      "ContractMonths",
      "DepositDate",
      "ExpectedCommission"
    ]);
  } else if (
    ["daCoc"].includes(opportunityLevelsMap[item.StageId]?.code)
  ) {
    result = requiredValidate(item, [
      ...baseValidateFields,
      "BuildingId",
      "ApartmentId",
      "ApartmentPrice",
      "ContractMonths",
      "DepositDate",
      "ExpectedCommission",
      "DepositMonths",
      "DepositMethod",
      "DepositEndDate",
      "DepositStartDate",
      "PlannedDate"
    ]);
  } else {
    result = requiredValidate(item, [...baseValidateFields]);
  }

  return result;
};

const validateMatchCodePrice = (item: any = {}) => {
  let result: any = {};
  const baseValidateFields = [
    "BankNoteId",
    "BuildingId",
    "ApartmentId",
    "ApartmentPrice",
    "PaymentDateStr",
    "Amount",
    "EstimatedPaymentDate",
    "ContractMonths",
    "DepositDate",
    "ExpectedCommission",
    "DepositMonths",
    "DepositMethod",
    "DepositEndDate",
    "DepositStartDate",
    "PlannedDate"
  ];
  result = requiredValidate(item, baseValidateFields);
  return result;
};

export default useFormOpportunity;
