import { doGet, serializeParamsObject } from "./base";

export const getBuildingSelections = ({params}: {params: {Keyword: string}}) => doGet(`Building/AutoComplete`, params);
export const getBuildings = ({params}: {params: any}) => doGet(`Building/SearchBuilding`, serializeParamsObject({...params, PageSize: 10}));

export const getBuilding = (id: number | string, params?: any) => doGet(`Building/Detail?BuildingId=${id}`, params).then((response: any) => {
  const data = response.Data;
  const buildingInfo = data.Building;
  return {
    id: buildingInfo.Id,
    name: buildingInfo.Name,
    websiteUrl: buildingInfo.Url,
    address: buildingInfo.Address,
    floorUrl: buildingInfo.FloorUrl,
    meta: {
      allTotal: data.ApartmentTotal,
      trongTotal: data.VacantTotal,
      dangCocTotal: data.HoldTotal,
      dangOTotal: data.OccupiedTotal,
      sapTrongTotal: data.PendingVacancyTotal,
      customerCount: data.TenantTotal,
    },
    levels: data.Floors?.sort((a: any, b: any) => a.Id - b.Id).filter((floor: any) => floor.Value)?.map((floor: any) => ({
      id: floor.Id,
      name: getFloorName(floor.Id),
      rooms: (floor.Apartments || []).map((room: any) => ({
        id: room.Id,
        buildingId: buildingInfo.Id,
        name: room.Name,
        status: RoomStatusMap[room.LeaseStatusId as any],
        statusStr: room.LeaseStatusName,
        price: room.Price,
        promotionPrice: room.PromotionPrice,
        tenantCount: room.TenantCount,
        typeName: room.TypeName,
        acreage: room.Acreage,
      }))
    }))
  }
})

const getFloorName = (code: number) => {
  let name = '';
  if (code === -1) {
    name = 'hầm'
  } else {
    name = code.toString()
  };

  return `Tầng ${name}`;
}

export const getCommissionRate = (buildingId: number, months: number) => doGet(`Building/GetCommissionPolicy?buildingId=${buildingId}&months=${months}`)

const RoomStatusMap: any = {
  1: 'trong',
  2: 'dangCoc',
  3: 'dangO',
  4: 'sapTrong',
}