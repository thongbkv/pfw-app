import { doDelete, doGet, doPost, doPut } from "./base";

export const getKPIs = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`api/KPI/GetLstKPI`, {PageSize: 10, ...(params || {})});
export const getKPI = (id: number | string) => doGet(`api/KPI/GetKPIById/${id}`);
export const updateKPI = (data: any) => doPut(`api/KPI/UpdateKPI`, data);
export const createKPI = (data: any) => doPost(`api/KPI/AddKPI`, data);