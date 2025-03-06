import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getGroups = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`GetGroup`, serializeParamsObject({PageSize: 10, ...(params || {})}));
export const getGroup = (id: number | string) => doGet(`GetById/${id}`);
export const updateGroup = (data: any) => doPut(`UpdateGroup`, data);
export const createGroup = (data: any) => doPost(`AddGroup`, data);
export const deleteGroup = (id: number | string) => doDelete(`RemoteGroup?Id=${id}`);

