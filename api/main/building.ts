import { doGet } from "./base";

export const getBuildingSelections = ({params}: {params: {Keyword: string}}) => doGet(`Building/AutoComplete`, params);
