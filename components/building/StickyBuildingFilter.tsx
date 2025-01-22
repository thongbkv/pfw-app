import { useEffect, useRef, useState } from "react";
import { Animated, View } from "react-native";
import RoomFilter from "./RoomFilter";
import { measureHeight } from "@/utils";
import { Building, BuildingLevel } from "@/types";
import ContentContainer from "../ContentContainer";

export default function StickyBuildingFilter(props: {
  roomFilterY: number;
  show: boolean;
  headerComponent?: React.FC<any>;
  headerComponentProps?: any;
  headerHeight?: number;
  currentBuilding?: Building;
  onRoomStatusSelect: (status: string) => void;
  currentRoomStatus: string;
  onLevelSelect: (item: BuildingLevel) => void;
  stickyRef: React.MutableRefObject<any>;
}) {
  const { roomFilterY, show, headerComponent: Header } = props;
  const [headerHeight, setHeaderHeight] = useState(props.headerHeight ?? 0);

  const [showRoomFilter, setShowRoomFilter] = useState(false);
  const stickFilter = showRoomFilter;

  const opacity = useRef(new Animated.Value(show ? 1 : 0)).current;
  const [internalShow, setInternalShow] = useState(show);

  const startShow = () => {
    setInternalShow(true);
    opacity.stopAnimation(() => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const [hiding, setHiding] = useState(false);
  const startHide = () => {
    setHiding(true);
    setInternalShow(false);
    opacity.stopAnimation(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setHiding(false);
      });
    });
  };

  const scrollOffsetRef = useRef<number>(0);

  const updateVisibility = () => {
    const scrollOffset = scrollOffsetRef.current;

    if (!show) {
      if (scrollOffset > 150) {
        if (!internalShow) startShow();
      } else {
        if (internalShow && !hiding) startHide();
      }
    }

    const shouldShowRoomFilter =
      headerHeight > 0 &&
      scrollOffset > 0 &&
      scrollOffset > roomFilterY - headerHeight -  24;


    if (shouldShowRoomFilter !== showRoomFilter) {
      setShowRoomFilter(shouldShowRoomFilter);
    }
  };

  props.stickyRef.current = {
    onScroll: (scrollOffset: number) => {
      scrollOffsetRef.current = scrollOffset;
      updateVisibility();
    },
  };

  useEffect(() => {
    if (props.headerHeight && props.headerHeight !== headerHeight) {
      setHeaderHeight(props.headerHeight);
    }
  }, [props.headerHeight]);

  useEffect(() => { updateVisibility() }, [headerHeight]);

  if (!internalShow && !hiding) return;
  if (!roomFilterY) return;

  return (
    <Animated.View
      className={`${stickFilter ? "pb-3" : ""}`}
      style={{
        opacity,
        width: "100%",
        position: "absolute",
        marginTop: 0,
        zIndex: 100,
        backgroundColor: "white",
        borderBottomLeftRadius: stickFilter ? 0 : 12,
        borderBottomRightRadius: stickFilter ? 0 : 12,

        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: stickFilter ? 6 : 0,
      }}
    >
      {showRoomFilter && (
        <View className="mt-3 px-3">
          <ContentContainer style={{ paddingBottom: 0, paddingTop: 0, paddingLeft: 0, paddingRight: 0 }} scrollable={false}>
            <RoomFilter
              onRoomStatusSelect={props.onRoomStatusSelect}
              currentBuilding={props.currentBuilding}
              currentRoomStatus={props.currentRoomStatus}
              onLevelSelect={props.onLevelSelect}
            />
          </ContentContainer>
        </View>
      )}
    </Animated.View>
  );
}
