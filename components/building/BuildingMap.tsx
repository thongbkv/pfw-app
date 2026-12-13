import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import BuildingDetail from "./BuildingDetail";
import StickyBuildingFilter from "./StickyBuildingFilter";
import { createRef, useEffect, useRef, useState } from "react";
import { useHeaderHeight } from "expo-router/react-navigation";
import React from "react";
import { Building, BuildingLevel } from "@/types";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { buildingData } from "@/api/sampleData";
import { getBuilding } from "@/api/main/building";
import useToast from "@/hooks/useToast";

export default function (props: any) {
  const params = useLocalSearchParams();
  const paramsRoomStatus = params.roomStatus as string;
  const [roomFilterY, setRoomFilterY] = useState(0);
  const roomFilterRef = useRef<any>(null);
  const stickyRef = createRef<any>();
  const headerHeight = useHeaderHeight();
  const [currentBuilding, setCurrentBuilding] = useState<Building>({});
  const [buildingDetailLoading, setBuildingDetailLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);


  const [data, setData] = useState<any>({});
  const [currentRoomStatus, setCurrentRoomStatus] = useState(
    paramsRoomStatus ?? "all"
  );
  const { show: showToast } = useToast();

  useEffect(() => {
      loadBuilding(params.id as string);
  }, [params.id]);

  const loadBuilding = (id: number | string) => {
    setBuildingDetailLoading(true);
    getBuilding(id)
      .then((response) => {
        setCurrentBuilding(response);
        setBuildingDetailLoading(false);
      })
      .catch((error) => {
        setBuildingDetailLoading(false);
        showToast({ message: error.message });
      }).finally(() => {
        setRefreshing(false)
      });
  };

  const onRoomStatusSelect = (status: string) => {
    setCurrentRoomStatus(status);
  };

  const navigation = useNavigation();

  const buildDetailRef = createRef<any>();

  const onLevelSelect = (item: BuildingLevel) => {
    buildDetailRef.current?.scrollToLevel(item);
  };

  const reload = () => {
    if (currentBuilding) {
      setRefreshing(true)
      loadBuilding(currentBuilding.id)
    }
  }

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
            onRefresh={reload}
            refreshing={refreshing}
          />
        )}
    </SafeContainer>
  );
}
