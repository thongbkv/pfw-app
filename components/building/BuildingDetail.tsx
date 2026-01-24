import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  SectionList,
  SectionListScrollParams,
  TouchableOpacity,
  View,
  ViewProps,
} from "react-native";
import { HStack, SvgIcon, VStack, Text } from "../ui";
import RoomFilter from "./RoomFilter";
import { copyToClipboard, measurePageY, openLink, share } from "@/utils";
import React, {
  createRef,
  forwardRef,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Building, BuildingLevel, BuildingRoom } from "@/types";
import { RoomItem } from "./RoomList";
import { Colors } from "@/constants/Colors";
import LevelMenu from "./LevelMenu";
import ContentContainer from "../ContentContainer";
import LoadingScreen from "../commons/LoadingScreen";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import { twMerge } from "tailwind-merge";
import MenuSheet from "../MenuSheet";
import useToast from "@/hooks/useToast";
import { getRoom } from "@/api/main/room";
import { ShareMenu as RoomShareMenu } from "../room/RoomDetail";


const ContentWrapper = forwardRef((props: ViewProps, ref: any) => {
  const { children, className, ...restProps } = props;

  return (
    <View
      ref={ref}
      className={twMerge("px-3 w-full bg-white", className)}
      {...restProps}
    >
      {children}
    </View>
  );
});

export type BuildingDetailProps = {
  currentBuilding?: Building;
  onRoomStatusSelect: (status: string) => void;
  currentRoomStatus: string;
  roomFilterRef: any;
  setRoomFilterY: (y: number) => any;
  onLevelSelect: (item: BuildingLevel) => void;
  buildDetailRef: any;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  loadingCurrentBuilding?: boolean;
  onRefresh: any
  refreshing: boolean
};

class LevelList extends SectionList<
  BuildingRoom[],
  {
    title: string;
    data: BuildingRoom[][];
    level: BuildingLevel;
  }
> { }

export default function BuildingDetail(props: BuildingDetailProps) {
  const { currentBuilding, currentRoomStatus, loadingCurrentBuilding } = props;
  const sectionListRef = createRef<LevelList>();
  const [showLevelMenu, setShowLevelMenu] = useState(false);
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [roomData, setRoomData] = useState<any>({});
  const { show: showToast } = useToast();
  const apartment = roomData.Apartment || {};
  const promotion = roomData.Promotion || {};
  const building = roomData.Building || {};
  const [isOpenRoomShare, setIsOpenRoomShare] = useState(false);
  const medias = useMemo(
    () => JSON.parse(apartment.MediaJson || "[]").concat(apartment.VideoUrls || []),
    [apartment.MediaJson, apartment.VideoUrls]
  );


  props.buildDetailRef.current = {
    scrollToLevel: (level: BuildingLevel) => {
      const index = props.currentBuilding?.levels?.findIndex(
        (lv) => lv.id === level.id
      );

      if (index != null) {
        sectionListRef.current?.scrollToLocation({
          animated: true,
          sectionIndex: index,
          itemIndex: 1,
          viewOffset: 250,
        } as SectionListScrollParams);
      }
    },
  };

  const [expandedSections, setExpandedSections] = useState(
    new Set(currentBuilding?.levels?.map((level) => level.id))
  );

  useEffect(() => {
    setExpandedSections(
      new Set(currentBuilding?.levels?.map((level) => level.id))
    );
  }, [currentBuilding?.meta]);

  const onOpenRoomMenu = (item: BuildingRoom) => {
    setLoading(true);
    getRoom(item.id)
      .then((res: any) => {
        setRoomData(res.Data);
        setIsOpenRoomShare(true);
      })
      .catch((err) => {
        showToast({ message: err.message });
      })
      .finally(() => setLoading(false));
  };

  const levelToggle = (level: BuildingLevel) => {
    setExpandedSections((expandedSections) => {
      const next = new Set(expandedSections);
      if (next.has(level.id)) {
        next.delete(level.id);
      } else {
        next.add(level.id);
      }
      return next;
    });
  };

  const data = useMemo(() => {
    return (
      currentBuilding?.levels?.map((level) => ({
        title: level.name,
        data: filterRooms(level.rooms, currentRoomStatus),
        level,
      })) ?? []
    );
  }, [currentBuilding, currentRoomStatus]);

  return (
    <>
      <LevelList
        onScroll={props.onScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={<HeaderComponent {...props} />}
        ref={sectionListRef}
        // Fix missing section
        initialNumToRender={100}
        stickySectionHeadersEnabled={false}
        sections={data}
        // extraData={expandedSections}
        keyExtractor={(item, index) =>
          item.map((room: any) => room.id).join("-")
        }
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-8 bg-white" />
        }
        renderItem={({ section, item, index, separators }) => {
          // if (!expandedSections.has(section.level.id)) return null;

          return (
            <ContentWrapper>
              <LoadingScreen show={!!loadingCurrentBuilding} />
              <ContentContainer
                scrollable={false}
                style={{
                  paddingBottom: 0,
                  paddingTop: 0,
                  paddingLeft: 0,
                  paddingRight: 0,
                }}
              >
                <HStack key={index} className="gap-3">
                  {item.map((room: any, index: any) => (
                    <RoomItem key={index} data={room} onOpenMenu={onOpenRoomMenu} />
                  ))}

                  {item.length === 1 && <View style={{ flex: 1 }} />}
                </HStack>
              </ContentContainer>
            </ContentWrapper>
          );
        }}
        renderSectionHeader={({ section: { level, title } }) => (
          <ContentWrapper>
            <ContentContainer
              style={{
                paddingBottom: 0,
                paddingTop: 0,
                paddingLeft: 0,
                paddingRight: 0,
              }}
              scrollable={false}
            >
              <LevelHeader
                level={level}
                onPress={() => setShowLevelMenu(true)}
              />
            </ContentContainer>
          </ContentWrapper>
        )}
        // ListFooterComponent={() => (
        //   <ContentWrapper className="bg-white pb-16">
        //     <LoadMoreButton />
        //   </ContentWrapper>
        // )}
        directionalLockEnabled={true}
      />
      <LevelMenu
        levels={props.currentBuilding?.levels}
        title={"Chọn tầng"}
        isOpen={showLevelMenu}
        onClose={() => setShowLevelMenu(false)}
        onPress={(item) => {
          props.onLevelSelect?.(item);
        }}
      />
      <LoadingScreen show={loading} mode="dark" />
      <RoomShareMenu
        medias={medias}
        building={building}
        promotion={promotion}
        room={apartment}
        isOpen={isOpenRoomShare}
        onClose={() => setIsOpenRoomShare(false)}
      />
    </>
  );
}

const filterRooms = (
  rooms: BuildingRoom[],
  currentRoomStatus: string
): BuildingRoom[][] => {
  return toPairs(
    (
      rooms?.filter(
        (room) =>
          currentRoomStatus === "all" || room.status === currentRoomStatus
      ) ?? []
    ).sort(function (a, b) {
      // Sort room by name
      return a.name.localeCompare(b.name, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    })
  );
};

const toPairs = (list: any[]) => {
  const newList = [];

  for (let i = 0; i < list.length; i++) {
    if (i % 2 === 0) {
      newList.push([list[i]]);
    } else {
      newList[newList.length - 1].push(list[i]);
    }
  }

  return newList;
};

const HeaderComponent = (props: any) => {
  const [openShare, setOpenShare] = useState(false);

  return (
    <VStack className="gap-5 sticky top-0">
      <ContentWrapper className="pt-3 pb-8 gap-5 rounded-tl-xl rounded-tr-xl">
        <ContentContainer
          style={{
            paddingBottom: 0,
            paddingTop: 0,
            paddingLeft: 0,
            paddingRight: 0,
          }}
          scrollable={false}
        >
          <VStack className="gap-6">
            {props.currentBuilding?.meta && (
              <HStack>
                <VStack className="flex-1">
                  <Text className="text-primary text-lg font-semibold">
                    {props.currentBuilding.name}
                  </Text>
                  {!!props.currentBuilding.address?.length && <Text className="text-sm text-text-extra">
                    {props.currentBuilding.address}
                  </Text>}
                </VStack>
                <HStack className="w-1/5 justify-end">
                  <TouchableOpacity
                    onPress={() => setOpenShare(true)}
                  >
                    <SvgIcon name="share" color={Colors.default.primary} />
                  </TouchableOpacity>
                </HStack>
              </HStack>
            )}

            {props.currentBuilding?.meta && (
              <RoomFilter
                currentBuilding={props.currentBuilding}
                onRoomStatusSelect={props.onRoomStatusSelect}
                currentRoomStatus={props.currentRoomStatus}
                ref={props.roomFilterRef}
                onLayout={measurePageY.bind(null, props.setRoomFilterY)}
                onLevelSelect={props.onLevelSelect}
              />
            )}
            <ShareMenu isOpen={openShare} onClose={() => setOpenShare(false)} building={props.currentBuilding} />
          </VStack>
        </ContentContainer>
      </ContentWrapper>
    </VStack>
  );
};

export const ShareMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  building?: any;
}) => {
  const { building } = props;
  const { show: showToast } = useToast();

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
    if (item.action) item.action();
  };

  const items = [
    {
      name: "Copy link tòa nhà",
      icon: "copy",
      action: () => {
        copyToClipboard(building.Url).then((res) =>
          showToast({ message: "Đã copy", action: "success" })
        );
      },
    },
    {
      name: "Gửi ảnh sơ đồ tòa nhà",
      icon: "map",
      action: () => {
        share({
          content: {
            message: building.floorUrl,
          },
        });
      },
    },
    {
      name: "Xem trên web",
      icon: "browser",
      action: () => {
        openLink(building.websiteUrl);
      },
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1">
          <Text className="font-medium text-primary-0">
            {building.name}
          </Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};

const LevelHeader = forwardRef(
  (
    props: {
      level: BuildingLevel;
      onPress?: (item: BuildingLevel) => void;
    },
    ref: any
  ) => {
    return (
      <TouchableOpacity
        ref={ref}
        onPress={() => props.onPress?.(props.level)}
        className="mb-3"
      >
        <HStack
          className="gap-1 items-center"
          style={{
            borderBottomWidth: 1.5,
            borderBottomColor: Colors.default.primary,
            paddingVertical: 8,
            paddingHorizontal: 12,
            alignSelf: "flex-start",
          }}
        >
          <SvgIcon name="level" color={Colors.default.primary} />

          <Text className="text-primary font-semibold">{props.level.name}</Text>

          <SvgIcon name="dropdown" color={Colors.default.primary} />
        </HStack>
      </TouchableOpacity>
    );
  }
);
