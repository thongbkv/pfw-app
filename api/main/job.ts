import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getJobs = ({params}: {params?: { PageIndex?: number, PageSize?: number}}) => doGet(`Job/SearchJob`, {PageSize: 10, ...(params || {})});
export const getJob = (id: number | string) => doGet(`Job/PrepareCreateUpdate/${id}`);
export const updateJob = (data: any) => doPost(`Job/CreateUpdate`, data);
export const createJob = (data: any) => doPost(`Job/CreateUpdate`, data);
export const deleteJob = (id: number | string) => doDelete(`Job/RemoveJob/${id}`);
export const getLastUserStatus = (username: string) => doGet(`Job/GetLastJobStatus?userName=${username}`);

export const getUserJobs = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number}}) => doGet(`Job/GetUserJob`, {PageSize: 10, ...(params || {})});



// export const getUserJobs = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number}}) => doGet(`Job/GetUserJob`, {PageSize: 10, IsReminder: false, RoleId: 1, ...(params || {})});
// export const getUserReminders = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number}}) => doGet(`Job/GetUserJob`, {PageSize: 10, IsReminder: true, RoleId: 1, ...(params || {})});

// export const getStaffJobs = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number}}) => doGet(`Job/GetUserJob`, {PageSize: 10, IsReminder: false, RoleId: 2, ...(params || {})});
// export const getStaffReminders = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number}}) => doGet(`Job/GetUserJob`, {PageSize: 10, IsReminder: true, RoleId: 2, ...(params || {})});