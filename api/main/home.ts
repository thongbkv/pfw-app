import { doGet } from "./base";

export const getWorkResult = (params: {RoleId: string, FromDate: string, ToDate: string}) => doGet(`Home/WorkResult`, params);
export const getGroupResult = (params: {GroupId?: string, FromDate: string, ToDate: string}) => doGet(`Home/GroupResult`, params);
export const getImportUsers = () => doGet(`Home/GetReleasedLead`);
export const getReminders = () => doGet(`Home/GetReminder`);
export const getRankings = (params: {RoleId?: string, FromDate: string, ToDate: string}) => doGet(`Home/GetRanking`, params);