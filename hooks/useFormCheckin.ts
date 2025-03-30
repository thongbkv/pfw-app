import { createCheckin } from "@/api/main/checkin";
import useData from "./useFormData";
import { requiredValidate } from "./utils";

const useFormCheckin = (options: {initItem: any}) => {
  return useData(undefined, {createItem, validateHandler: validate, inititalData: options.initItem})
}

const createItem = (data: any, done: any, onError: any) => {
  createCheckin(data).then((respone: any) => {
    done(respone);
  }).catch(error => onError(error));
}

const validate = (item: any = {}) => {
  let result;
  if (item.Type === 3) {
    result = requiredValidate(item, ['Type', 'Day', 'Note']);
  } else if (item.IsCompany) {
    result = requiredValidate(item, ['Type', 'Day', 'Lat', 'Long', 'IsCompany']);
  } else {
    result = requiredValidate(item, ['Type', 'Day', 'IsCompany']);
  }

  return result;;
}

export default useFormCheckin;