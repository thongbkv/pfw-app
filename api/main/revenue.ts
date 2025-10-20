import { doDelete, doGet, doPost, doPut } from "./base";

export const getRevenues = ({params}: {params?: {ParentId?: string, PageIndex?: number, PageSize?: number}}) => doGet(`BankNote/SearchBankNote?`, {PageSize: 10, ...(params || {})});
export const getRevenue = (id: number | string) => doGet(`BankNote/PrepareCreateUpdate/${id}`);
export const updateRevenue = (data: any) => doPost(`BankNote/CreateUpdate`, data);
export const createRevenue = (data: any) => doPost(`BankNote/CreateUpdate`, data);
export const deleteRevenue = (id: number | string) => doDelete(`BankNote/RemoveBankNote/${id}`);


export const getRevenueById = (id: string) => doGet(`BankNote/GetBankNoteById/${id}`);