import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getGroups = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`GetGroup`, serializeParamsObject({PageSize: 10, ...(params || {})}));
export const getUserFormData = ({typeId, userName}: {typeId?: number; userName?: string}) => doGet(`User/PrepareCreateUpdate`, userName ? {typeId, userName} : {typeId});
export const updateUser = (data: any) => doPost(`User/CreateUpdate`, data);
export const createUser = (data: any) => doPost(`User/CreateUpdate`, data);
export const updatePassword = (data: any) => doPost(`User/ResetPassword`, data);