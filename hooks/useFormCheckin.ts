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
  const { valid, errors } = requiredValidate(item, ['Type', 'Day']);

  return { valid, errors };
}

export default useFormCheckin;