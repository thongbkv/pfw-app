import { doDelete, doGet, doPost, doPut } from "./base";

export const getOpportunities = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`Opportunity/SearchOpportunity`, {PageSize: 10, ...(params || {})});
export const getOpportunity = (id: number | string) => doGet(`Opportunity/PrepareCreateUpdate/${id}`);
export const updateOpportunity = (data: any) => doPut(`Opportunity/CreateUpdate`, data);
export const createOpportunity = (data: any) => doPost(`Opportunity/CreateUpdate`, data);