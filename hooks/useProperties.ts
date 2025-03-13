import { loadCities, loadDistricts, loadStreets, loadWards } from "@/api/main/address";
import { getProperties } from "@/api/main/room";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const result: any = {
  properties: [],
  group: {

  },
  map: {

  }
}

export const useProperties = () => {
  const [properties, setProperties] = useState<any>(result.properties);
  const [group, setGroup] = useState<any>(result.group);
  const [map, setMap] = useState<any>(result.map);

  useEffect(() => {
    if (!result.properties.length){
      getProperties({}).then((data: any) => {
        setProperties(data.Data);
        data.Data.forEach((item: any) => {
          if (!result.group[item.GroupId]) result.group[item.GroupId] = [];
          result.group[item.GroupId].push(item);

          result.map[item.Id] = item;
        })

        setGroup({...result.group})
        setMap({...result.map})

        result.properties = data.Data;
      });
    }
  }, []);

  return {
    properties,
    group,
    map,
  }
}