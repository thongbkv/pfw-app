import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getJobs = ({params}: {params?: { PageIndex?: number, PageSize?: number}}) => doGet(`api/Job/GetLstJob`, {PageSize: 10, ...(params || {})});
export const getJob = (id: number | string) => doGet(`api/Job/GetJobById/${id}`);
export const updateJob = (data: any) => doPut(`api/Job/UpdateJob`, data);
export const createJob = (data: any) => doPost(`api/Job/AddJob`, data);
export const deleteJob = (id: number | string) => doDelete(`api/Job/RemoveJob?Id=${id}`);
export const getLastUserStatus = (username: string) => doGet(`api/Job/GetStatusIdFinal?username=${username}`);