import { forwardRef, useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { HStack, SvgIcon } from "../ui";
import RoomFilterItem from "./RoomFilterItem";
import LevelMenu from "./LevelMenu";
import { Building, BuildingLevel } from "@/types";
import { RoomStatus } from "@/constants/room";
import { Colors } from "@/constants/Colors";

const RoomFilter = forwardRef(function (props: {
  currentBuilding?: Building;
  onLayout?: any;
  onLevelSelect?: (item: BuildingLevel) => void;
  onRoomStatusSelect: (status: string) => void;
  currentRoomStatus: string;
}, ref: any) {
  const { currentBuilding, currentRoomStatus } = props;
  const [ data, setData ] = useState<any[]>([]);

  useEffect(() => {
    if (currentBuilding) {
      setData(
        buildData(currentBuilding)
      )
    }
  }, [currentBuilding, currentRoomStatus])

  return (
    <ScrollView
      ref={ref}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      showsVerticalScrollIndicator={false}
      onLayout={props.onLayout}
    >
      <HStack className="gap-3 items-center">
        <TouchableOpacity>
          <SvgIcon name="filter" color={Colors.default.primary}/>
        </TouchableOpacity>

        {data.map((item: any, index: number) => (
          <RoomFilterItem
            key={index}
            name={item.name}
            color={item.color}
            number={item.number}
            active={props.currentRoomStatus === item.id}
            onSelect={() => props.onRoomStatusSelect(item.id)}
          />
        ))}
      </HStack>
    </ScrollView>
  );
});

const buildData = (building: Building) => {
  const data: any[] = [
    {
      id: 'all',
      name: "Tổng phòng",
      color: '#1291A3',
      number: 0,
    },
    ...['trong', 'sapTrong', 'dangO', 'dangCoc'].map(code => RoomStatus[code]).map((status: any) => ({
      ...status,
      number: 0,
    })),
  ];

  data.forEach(item => {
    // item.number = countBuildingRooms(building, item.id);
    item.number = building?.meta?.[`${item.id}Total`]
  })

  return data;
}

const countBuildingRooms = (building: Building, status: string) => {
  let sum: number = 0;
  building?.levels?.forEach(level => {
    level.rooms?.forEach(room => {
      if (status === 'all' || room.status === status) {
        sum += 1;
      }
    });
  });

  return sum;
}

export default RoomFilter;