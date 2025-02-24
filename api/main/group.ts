import { doDelete, doGet, doPost, doPut } from "./base";

export const getGroups = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`GetGroup`, {PageSize: 10, ...(params || {})});
export const getGroup = (id: number | string) => doGet(`GetById/${id}`);
export const updateGroup = (data: any) => doPut(`UpdateGroup`, data);
export const createGroup = (data: any) => doPost(`AddGroup`, {...data, code: 'tes2'});
export const deleteGroup = (id: number | string) => doDelete(`RemoteGroup?Id=${id}`);

