import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getUsers = ({params}: {params?: any}) => doGet(`User/SearchUser`, {PageSize: 10, ...(params || {}), TypeId: 1});
export const getStaffs = ({params}: {params?: any}) => doGet(`User/SearchUser`, {PageSize: 10, ...(params || {}), TypeId: 2});
export const getUserFormData = ({typeId, userName}: {typeId?: number; userName?: string}) => doGet(`User/PrepareCreateUpdate`, userName ? {typeId, userName} : {typeId});
export const updateUser = (data: any) => doPost(`User/CreateUpdate`, data);
export const createUser = (data: any) => doPost(`User/CreateUpdate`, data);
export const updatePassword = (data: any) => doPost(`User/ResetPassword`, data);
export const getUsersByKeywords = (keyword?: string) => doGet(`User/Autocomplete`, { Keyword: keyword, TypeId: 1});
export const getStaffsByKeywords = (keyword?: string, params?: any) => doGet(`User/Autocomplete`, { Keyword: keyword, TypeId: 2, ...(params || {})});
export const blockUser = (username: string) => doPost(`User/BlockUser?userName=${username}`);
export const unblockUser = (username: string) => doPost(`User/UnBlockUser?userName=${username}`);

export const getUserDetail = (username: string) => doGet(`User/GetProfile?userName=${username}`);

export const getLeadUsers = ({params}: {params?: any}) => doGet(`User/SearchLead`, {PageSize: 10, ...(params || {})});
export const claimUser = (username: string) => doPost(`User/ClaimUser?userName=${username}`);