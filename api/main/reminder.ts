import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getReminders = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`api/Reminder/GetLstReminder`, {PageSize: 10, ...(params || {})});
export const getReminder = (id: number | string) => doGet(`api/Reminder/GetById/${id}`);
export const updateReminder = (data: any) => doPut(`api/Reminder/UpdateReminder`, data);
export const updateReminderStatus = (id: number, isDone: boolean) => doPut(`api/Reminder/UpdateStatus`, {Id: id, IsDone: isDone});
export const createReminder = (data: any) => doPost(`api/Reminder/AddReminder`, data);
export const deleteReminder = (id: number | string) => doDelete(`api/Reminder/Remove?Id=${id}`);
export const getApartmentsByBuildingId = (id: number | string) => doGet(`Apartment/GetApartmentByBuildingId?BuildingId=${id}`);