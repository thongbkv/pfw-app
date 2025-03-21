import { doGet } from "./base";

export const loadDistricts = async (searchText?: string | null | undefined) => {
  return doGet(`Location/SearchDistrict`, {Keyword: searchText});
};

export const loadCities = async (searchText?: string | null | undefined) => {
  return doGet(`Location/SearchCity`, {Keyword: searchText});
};

export const loadWards = async (searchText?: string | null | undefined) => {
  // return Promise.resolve(wards);
  return doGet(`Location/SearchWard`, {Keyword: searchText});
};

export const loadStreets = async (searchText?: string | null | undefined) => {
  // return Promise.resolve(wards);
  return doGet(`Location/SearchStreet`, {Keyword: searchText});
};

export const loadTargetAreas = async () => {
  return doGet(`Location/GetTargetAreas`);
};

const districts = [
  {
    Id: 1,
    Name: "Hoàn Kiếm",
    FullAddress: "Quận Hoàn Kiếm, Hà Nội",
    Pre: "Quận",
    DisplayOrder: null,
    CityId: 1,
    City: null,
  },
  {
    Id: 2,
    Name: "Ba Đình",
    FullAddress: "Quận Ba Đình, Hà Nội",
    Pre: "Quận",
    DisplayOrder: null,
    CityId: 1,
    City: null,
  },
];
const cities = [
  {
    Id: 1,
    Name: "Hà Nội",
    FullAddress: "Hà Nội",
  },
  {
    Id: 2,
    Name: "TP Hồ Chí Minh",
    FullAddress: "TP Hồ Chí Minh",
  },
];

const wards = [
  {
    Id: 42,
    Name: "Cửa Đông",
    FullAddress: "Phường Cửa Đông, Quận Hoàn Kiếm, Hà Nội",
    Pre: "Phường",
    DisplayOrder: null,
    DistrictId: 1,
    District: null,
  },
  {
    Id: 43,
    Name: "Cửa Nam",
    FullAddress: "Phường Cửa Nam, Quận Hoàn Kiếm, Hà Nội",
    Pre: "Phường",
    DisplayOrder: null,
    DistrictId: 1,
    District: null,
  },
];
