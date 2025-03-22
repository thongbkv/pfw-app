import { createUser, getUserFormData, updateUser } from "@/api/main/user";
import useData from "./useFormData";
import { requiredValidate } from "./utils";
import {
  getGroup,
  deleteGroup,
  updateGroup,
  createGroup,
} from "@/api/main/group";

const useFormUser = (id: string, options: { params?: any; type: string }) => {
  return useData(id, {
    fetchItem: fetchItem.bind(null, options?.type),
    updateItem,
    createItem,
    validateHandler: validate,
    requireInitializeData: true
  });
};

const fetchItem = (type: string, userName: string, done: any, error: any) => {
  const typeId = type === "user" ? 1 : type === "staff" ? 2 : undefined;
  getUserFormData({ typeId, userName })
    .then((respone: any) => {
      done(respone.Data);
    })
    .catch((err) => error(err));
};

const updateItem = (
  id: number | string,
  data: any,
  done: any,
  onError: any
) => {
  updateUser(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const createItem = (data: any, done: any, onError: any) => {
  createUser(data)
    .then((respone: any) => {
      done(respone);
    })
    .catch((error) => onError(error));
};

const validate = (item: any = {}) => {
  const { valid, errors } = requiredValidate(item, [
    "FullName",
    "RoleIds",
    "PhoneNumber",
    "GenderId",
    "UserName",
    "Password",
    "CityId",
    "TargetArea",
    "IsActive",
    // "AffiliateName",
    // "Manager",
  ]);

  return { valid, errors };
};

export default useFormUser;
