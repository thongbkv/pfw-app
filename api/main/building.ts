import { doGet } from "./base";

export const getBuildingSelections = ({params}: {params: {Keyword: string}}) => doGet(`Building/AutoComplete`, params);
export const getBuildings = ({params}: {params: any}) => doGet(`Building/SearchBuilding`, {...params, PageSize: 10});
