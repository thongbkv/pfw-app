import { doDelete, doGet, doPost, doPut, serializeParamsObject } from "./base";

export const getRooms = ({params}: {params?: any}) => doGet(`Apartment/SearchApartment`, serializeParamsObject({PageSize: 10, ...(params || {})}));
export const getRoom = (id: number | string) => doGet(`Apartment/Detail/${id}`);
export const getProperties = ({groupId}: {groupId?: number}) => doGet(`Common/GetProperties`, {groupId});
export const updateKPI = (data: any) => doPut(`api/KPI/UpdateKPI`, data);
export const createKPI = (data: any) => doPost(`api/KPI/AddKPI`, data);