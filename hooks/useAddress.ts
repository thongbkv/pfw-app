import { loadCities, loadDistricts, loadStreets, loadWards } from "@/api/main/address";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const result: any = {
  cities: [],
  idToCity: {},
  idToDistrict: {},
  idToWard: {},
  idToStreet: {},
}

export const useAddress = () => {
  const [cities, setCities] = useState<any>(result.cities);
  const [idToCity, setIdToCity] = useState<any>(result.idToCity);
  const [idToDistrict, setIdToDistrict] = useState<any>(result.idToDistrict);
  const [idToWard, setIdToWard] = useState<any>(result.idToWard);
  const [idToStreet, setIdToStreet] = useState<any>(result.idToStreet);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!cities.length){
      getAddress().then((data) => {
        const processedData = processAddress(data);
        setIdToCity(processedData.idToCity);
        setIdToDistrict(processedData.idToDistrict);
        setIdToWard(processedData.idToWard);
        setIdToStreet(processedData.idToStreet);
        setCities(processedData.cities);

        result.cities = processedData.cities;
        result.idToCity = processedData.idToCity;
        result.idToDistrict = processedData.idToDistrict;
        result.idToWard = processedData.idToWard;
        result.idToStreet = processedData.idToStreet;
      });
    }
  }, []);

  // const getAddress = async () => {
  //   setLoading(true);
  //   const savedData = await AsyncStorage.getItem("all-addresses");
  //   console.log(savedData)

  //   if (!savedData) {
  //     const data = await loadAllAddresses();
  //     await AsyncStorage.setItem("all-addresses", JSON.stringify(data));
  //     setLoading(false);
  //     return data;
  //   } else {
  //     setLoading(false);
  //     return JSON.parse(savedData);
  //   }
  // };

  const getAddress = async () => {
    setLoading(true);
    const data = await loadAllAddresses();
    setLoading(false);
    return data
  }

  const formatAddress = (data: any = {}) => {
    return [
      data.Address ?? false,
      idToWard[data.WardId]?.Name ?? false,
      idToDistrict[data.DistrictId]?.Name ?? false,
      idToCity[data.CityId]?.Name ?? false,
    ]
      .filter(Boolean)
      .join(", ");
  };

  return {
    cities,
    idToCity,
    idToDistrict,
    idToStreet,
    idToWard,
    loading,
    formatAddress,
  };
};

const processAddress = (data: {
  cities: any[];
  districts: any[];
  wards: any[];
  streets: any[];
}) => {
  const idToCity: any = {};
  const idToDistrict: any = {};
  const idToWard: any = {};
  const idToStreet: any = {};

  const districtGroupCityId: any = {};
  const wardGroupDistrictId: any = {};
  const streetGroupDistrictId: any = {};

  data.streets.forEach((street) => {
    idToStreet[street.Id] = street;
    streetGroupDistrictId[street.DistrictId] =
      streetGroupDistrictId[street.DistrictId] || [];
    streetGroupDistrictId[street.DistrictId].push(street);
  });

  data.wards.forEach((ward) => {
    idToWard[ward.Id] = ward;
    wardGroupDistrictId[ward.DistrictId] =
      wardGroupDistrictId[ward.DistrictId] || [];
    wardGroupDistrictId[ward.DistrictId].push(ward);
  });

  data.districts.forEach((district) => {
    idToDistrict[district.Id] = district;
    districtGroupCityId[district.CityId] =
      districtGroupCityId[district.CityId] || [];
    districtGroupCityId[district.CityId].push(district);

    district.wards = wardGroupDistrictId[district.Id];
    district.streets = streetGroupDistrictId[district.Id];
  });

  data.cities.forEach((city) => {
    idToCity[city.Id] = city;

    city.districts = districtGroupCityId[city.Id];
  });

  return {
    idToCity,
    idToDistrict,
    idToWard,
    idToStreet,
    cities: data.cities,
  };
};

const loadAllAddresses = async () => {
  const cities: any = await loadCities();
  const districts: any = await loadDistricts();
  const wards: any = await loadWards();
  const streets: any = await loadStreets();

  return {
    cities,
    districts,
    wards,
    streets,
  };
};
