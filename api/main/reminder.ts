import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getReminders = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`api/Reminder/GetLstReminder`, {PageSize: 10, ...(params || {})});
export const getReminder = (id: number | string) => doGet(`api/Reminder/GetLstReminder/${id}`);
export const updateReminder = (data: any) => doPut(`api/Reminder/UpdateReminder`, data);
export const createReminder = (data: any) => doPost(`api/Reminder/AddReminder`, data);
export const deleteGroup = (id: number | string) => doDelete(`RemoteGroup?Id=${id}`);