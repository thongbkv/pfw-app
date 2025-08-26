import { doGet } from "./base";

export const getReacts = async ({params}: {params?: {userName?: string, employeeName?: string, typeId?: number, actionId?: number}}) => doGet(`Track/SearchTrack`, {PageSize: 10, ...(params || {})});