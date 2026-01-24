import { loadCities, loadDistricts, loadStreets, loadWards } from "@/api/main/address";
import { useEffect, useState } from "react";

export const useAddressV2 = () => {
  const [cities, setCities] = useState<any[]>([]);
  const [districts, setDistricts] = useState<any[]>([]);
  const [wards, setWards] = useState<any[]>([]);
  const [streets, setStreets] = useState<any[]>([]);

  const [loadingCity, setLoadingCity] = useState(false);
  const [loadingDistrict, setLoadingDistrict] = useState(false);
  const [loadingWard, setLoadingWard] = useState(false);
  const [loadingStreet, setLoadingStreet] = useState(false);

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async (keyword?: string) => {
    setLoadingCity(true);
    try {
      const data: any = await loadCities(keyword);
      setCities(data || []);
    } catch (error) {
      console.error("Failed to load cities", error);
    } finally {
      setLoadingCity(false);
    }
  };

  const fetchDistricts = async (cityId: number, keyword?: string) => {
    if (!cityId) {
      setDistricts([]);
      return;
    }
    setLoadingDistrict(true);
    try {
      const data: any = await loadDistricts(keyword, cityId);
      setDistricts(data || []);
    } catch (error) {
      console.error("Failed to load districts", error);
    } finally {
      setLoadingDistrict(false);
    }
  };

  const fetchWards = async (cityId: number, districtId?: number | null, keyword?: string) => {
    if (!cityId) {
      setWards([]);
      return;
    }
    setLoadingWard(true);
    try {
      const data: any = await loadWards(keyword, cityId, districtId ?? undefined);
      setWards(data || []);
    } catch (error) {
      console.error("Failed to load wards", error);
    } finally {
      setLoadingWard(false);
    }
  };

  const fetchStreets = async (cityId: number, districtId?: number | null, keyword?: string) => {
    if (!cityId) {
      setStreets([]);
      return;
    }
    setLoadingStreet(true);
    try {
      const data: any = await loadStreets(keyword, cityId, districtId ?? undefined);
      setStreets(data || []);
    } catch (error) {
      console.error("Failed to load streets", error);
    } finally {
      setLoadingStreet(false);
    }
  };

  const resetDistricts = () => setDistricts([]);
  const resetWards = () => setWards([]);
  const resetStreets = () => setStreets([]);

  return {
    cities,
    districts,
    wards,
    streets,
    loadingCity,
    loadingDistrict,
    loadingWard,
    loadingStreet,
    fetchCities,
    fetchDistricts,
    fetchWards,
    fetchStreets,
    resetDistricts,
    resetWards,
    resetStreets,
  };
};
