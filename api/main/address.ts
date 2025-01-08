// import { doGet } from "./base";

export const loadDistricts = async () => {
  return Promise.resolve(districts);
  // return doGet(`Location/SearchDistrict`);
};

export const loadCities = async () => {
  return Promise.resolve(cities);

  // return doGet(`Location/SearchCity`);
};

export const loadWards = async () => {
  return Promise.resolve(wards);
  // return doGet(`Location/SearchWard`);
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
