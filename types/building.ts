import { IdType } from "./common";

export type Building = {
  id: IdType,
  name: string;
  address?: string,
  levels?: BuildingLevel[];
  meta?: any;
}

export type BuildingLevel = {
  id: IdType,
  name: string;
  rooms: BuildingRoom[];
}

export type BuildingRoom = {
  id: IdType,
  name: string;
  status: string;
  price?: number;
  statusStr?: string;
}

export type BuildingFilter = {
  Id: IdType,
  Name: string;
}