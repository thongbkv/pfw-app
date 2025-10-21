import { doDelete, doGet, doPost, doPut } from "./base";

export const getOpportunities = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`Opportunity/SearchOpportunity`, {PageSize: 10, ...(params || {})});
export const getOpportunity = (id: number | string) => doGet(`Opportunity/PrepareCreateUpdate/${id}`);
export const updateOpportunity = (data: any) => doPost(`Opportunity/CreateUpdate`, data);
export const matchCodePriceOpportunity = (data: any) => doPost(`Opportunity/PaymentMatching`, data);
export const approveMatchCodePriceOpportunity = (id: number | string) => doPost(`Opportunity/ApproveOpportunity/${id}`);
export const createOpportunity = (data: any) => doPost(`Opportunity/CreateUpdate`, data);
export const deleteOpportunity = (id: number | string) => doDelete(`Opportunity/RemoveOpportunity/${id}`);

export const getTabOpportunities = ({params}: {params?: {PageIndex?: number, PageSize?: number}}) => doGet(`Opportunity/GetOpportunities`, {PageSize: 10, ...(params || {})});
