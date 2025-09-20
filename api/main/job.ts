import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getJobs = ({params}: {params?: { PageIndex?: number, PageSize?: number}}) => doGet(`Job/SearchJob`, {PageSize: 10, ...(params || {})});
export const getJob = (id: number | string) => doGet(`Job/PrepareCreateUpdate/${id}`);
export const updateJob = (data: any) => doPost(`Job/CreateUpdate`, data);
export const createJob = (data: any) => doPost(`Job/CreateUpdate`, data);
export const deleteJob = (id: number | string) => doDelete(`Job/RemoveJob/${id}`);
export const getLastUserStatus = (username: string) => doGet(`api/Job/GetStatusIdFinal?username=${username}`);