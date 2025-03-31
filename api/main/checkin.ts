import { doDelete, doGet, doPost, doPut } from "./base";

export const getPersionalCheckins = ({
  params,
}: any) =>
  doGet(`api/TimeKeeping/HistoryTimeKeepingPersonal`, {
    ...(params || {}),
  });

export const getHistoryCheckins = ({
  params,
}: any) =>
  doGet(`api/TimeKeeping/HistoryTimeKeeping`, {
    ...(params || {}),
  });

export const deleteCheckin = (id: number | string) => doDelete(`api/TimeKeeping/delete/${id}`);

export const createCheckin = (data: any) => doPost(`api/TimeKeeping/AddTimeKeeping`, data);
export const getOfficeLocation = () => doGet(`api/TimeKeeping/GetLatLong`, {});