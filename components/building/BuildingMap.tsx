import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import BuildingDetail from "./BuildingDetail";
import StickyBuildingFilter from "./StickyBuildingFilter";
import { createRef, useEffect, useRef, useState } from "react";
import { useHeaderHeight } from "@react-navigation/elements";
import React from "react";
import { Building, BuildingLevel } from "@/types";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { buildingData } from "@/api/sampleData";

export default function (props: any) {
  const params = useLocalSearchParams();
  const paramsRoomStatus = params.roomStatus as string;
  const [roomFilterY, setRoomFilterY] = useState(0);
  const roomFilterRef = useRef<any>();
  const stickyRef = createRef<any>();
  const headerHeight = useHeaderHeight();
  const [currentBuilding, setCurrentBuilding] = useState<Building>(
    buildingData.data[0]
  );
  const [currentRoomStatus, setCurrentRoomStatus] = useState(
    paramsRoomStatus ?? "all"
  );

  const onRoomStatusSelect = (status: string) => {
    setCurrentRoomStatus(status);
  };

  const navigation = useNavigation();

  const buildDetailRef = createRef<any>();

  const onLevelSelect = (item: BuildingLevel) => {
    buildDetailRef.current?.scrollToLevel(item);
  };

  return (
    <SafeContainer>
        {currentBuilding && (
          <StickyBuildingFilter
            stickyRef={stickyRef}
            currentBuilding={currentBuilding}
            onRoomStatusSelect={onRoomStatusSelect}
            currentRoomStatus={currentRoomStatus}
            onLevelSelect={onLevelSelect}
            roomFilterY={roomFilterY}
            show={true}
            headerHeight={headerHeight}
          />
        )}

        {currentBuilding && (
          <BuildingDetail
            onScroll={(event: any) => {
              const offset = event.nativeEvent.contentOffset;
              stickyRef.current.onScroll(offset.y);
            }}
            buildDetailRef={buildDetailRef}
            currentBuilding={currentBuilding}
            onRoomStatusSelect={onRoomStatusSelect}
            currentRoomStatus={currentRoomStatus}
            onLevelSelect={onLevelSelect}
            roomFilterRef={roomFilterRef}
            setRoomFilterY={setRoomFilterY}
          />
        )}
    </SafeContainer>
  );
}
