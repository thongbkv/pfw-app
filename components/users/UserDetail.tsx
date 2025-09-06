import { Animated, SectionList, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import Container from "../commons/Container";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { Image } from "expo-image";
import { UserLevelIdMap, UserLevels, UserRoleIdMap, UserRoles, UserStatuses, UserStatusIdMap } from "@/constants/user";
import { callNumber, copyToClipboard, measurePageY } from "@/utils";
import { createRef, useEffect, useRef, useState } from "react";
import FormSelect from "../FormSelect";
import CustomSelect from "../commons/CustomSelect";
import { XDivider, YDivider } from "../Divider";
import ListItems from "../ListItems";
import Carousel from "../gallery/Carousel";
import { opportunityLevels } from "@/constants/opportunity";
import { JobTypes } from "@/constants/job";
import { ReminderItem, StatusSelect } from "../reminders/ReminderList";
import { jobData, reactData, staffs } from "@/api/sampleData";
import { ReactTab } from "./components/ReactTab";
import { JobTab } from "./components/JobTab";
import { ReminderTab } from "./components/ReminderTab";
import { OpportunityTab } from "./components/OpportunityTab";
import { InfoTab } from "./components/InfoTab";
import TabsComponent from "./components/TabsComponent";
import UserNavigate from "../commons/UserNavigate";
import useToast from "@/hooks/useToast";
import { useHeaderHeight } from "@react-navigation/elements";
import { router, useLocalSearchParams } from "expo-router";
import { useUserDetail } from "@/hooks/useReactQuery";
import { getUserDetail } from "@/api/main/user";

export default function () {
  const { username } = useLocalSearchParams();
  const { show: showToast } = useToast();
  const [headerY, setHeaderY] = useState(0);
  const stickyRef = createRef<any>();
  const headerHeight = useHeaderHeight();

  const [userDetail, setUserDetail] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [refetching, setRefetching] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getUserDetail(username as string).then((res) => {
      setUserDetail(res);
    }).catch((err) => {
      showToast({message: err.message});
    }).finally(() => {
      setIsLoading(false);
    });
  }, [username]);

  const handleRefetch = () => {
    setRefetching(true);
    getUserDetail(username as string).then((res) => {
      setUserDetail(res);
      setRefetching(false);
    }).catch((err) => {
      showToast({message: err.message});
    }).finally(() => {
      setRefetching(false);
    });
  };

  const user = userDetail?.Data || {};
  return (
    <SafeContainer loading={isLoading} className="bg-white">
      <StickyHeader
        headerY={headerY}
        show={false}
        stickyRef={stickyRef}
        item={user}
        headerHeight={headerHeight}
      />
      <ContentContainer
        className="bg-[#F4F4F4]"
        onRefresh={handleRefetch}
        refreshing={refetching}
        onScroll={(event: any) => {
          const offset = event.nativeEvent.contentOffset;
          stickyRef.current.onScroll(offset.y);
        }}
      >
        <VStack className="gap-6">
          <Container className="flex-1">
            <View
              className="px-3 py-6 bg-white rounded-xl w-full"
              style={{
                boxShadow: "0px 16px 16px 0px #32324714",
              }}
              onLayout={measurePageY.bind(null, setHeaderY)}
            >
              <HStack className="gap-4 w-full items-center">
                <VStack className="flex-1 items-center gap-2">
                  <Image
                    source={user?.Avatar ?? require("assets/images/default-avatar.png")}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                    }}
                  />
                  <Text className="text-primary-0 font-medium">{user?.FullName ?? "--"}</Text>
                  <TouchableOpacity onPress={() => router.navigate({pathname: "/new-edit-user", params: {username: user.UserName}})}>
                    <SvgIcon name="edit" color={Colors.default.primary} />
                  </TouchableOpacity>
                </VStack>
                <YDivider />
                <VStack className="w-3/5 gap-3">
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Vai trò
                    </Text>
                    <HStack className="gap-2 flex-wrap flex-1">
                      {(user.Roles || []).map((roleId: string, index: number) => <Text key={index} style={{backgroundColor: UserRoles[UserRoleIdMap[roleId]]?.color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
                        {UserRoles[UserRoleIdMap[roleId]]?.name}
                      </Text>)}
                    </HStack>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Số điện thoại
                    </Text>
                    <HStack className="flex-1 gap-2 items-center justify-between">
                      <TouchableOpacity
                        onPress={() => callNumber(user.PhoneNumber)}
                      >
                        <Text className=" text-sm text-secondary-0 font-medium underline">
                          {user.PhoneNumber}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          copyToClipboard(user.PhoneNumber).then((res) =>
                            showToast({ message: "Đã copy", action: "success" })
                          )
                        }
                      >
                        <SvgIcon name="copy" color={Colors.default.secondary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Giai đoạn
                    </Text>
                    <Text
                      className=" text-sm font-medium flex-1"
                      style={{ color: UserLevels[UserLevelIdMap[user.StageId]]?.color }}
                    >
                      {user.StageStr}
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Trạng thái
                    </Text>
                    <Text
                      className=" text-sm font-medium flex-1"
                      style={{ color: UserStatuses[UserStatusIdMap[user.LastJobStatusId]]?.color }}
                    >
                      {user.LastJobStatusStr}
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Nhân viên
                    </Text>
                    <UserNavigate type="staff" item={{ name: user.Manager, value: user.Manager }} />
                  </HStack>
                </VStack>
              </HStack>
            </View>
          </Container>

          <TabsComponent type="user" item={user} triggerRefetch={refetching} />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const StickyHeader = (props: {
  headerY: number;
  show: boolean;
  headerHeight?: number;
  stickyRef: React.MutableRefObject<any>;
  item: any;
}) => {
  const { show, headerY, item } = props;
  const [headerHeight, setHeaderHeight] = useState(props.headerHeight ?? 0);

  const opacity = useRef(new Animated.Value(show ? 1 : 0)).current;
  const [internalShow, setInternalShow] = useState(show);
  const [showFilter, setShowFilter] = useState(false);
  const stickFilter = showFilter;
  const { show: showToast } = useToast();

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
      if (scrollOffset > 200) {
        if (!internalShow) startShow();
      } else {
        if (internalShow && !hiding) startHide();
      }
    }

    const shouldShowFilter =
      headerHeight > 0 &&
      scrollOffset > 0 &&
      scrollOffset > headerY - headerHeight - 24;

    if (shouldShowFilter !== showFilter) {
      setShowFilter(shouldShowFilter);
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

  useEffect(() => {
    updateVisibility();
  }, [headerHeight]);

  return (
    <Animated.View
      className={`${stickFilter ? "pb-3" : ""}`}
      style={{
        opacity,
        width: "100%",
        position: "absolute",
        marginTop: 0,
        zIndex: 100,
        // backgroundColor: "white",
        // boxShadow: "0px 2px 4px 0px #0000000D",
        overflow: "hidden",
        elevation: stickFilter ? 6 : 0,
      }}
    >
      <Container className="mt-3 flex-1 bg-transparent">
        <View
          className="px-3 py-6 bg-white rounded-xl w-full"
          style={{
            boxShadow: "5px 5px 5px 5px rgba(50, 50, 71, 0.08)",
          }}
        >
          <HStack className="gap-4 w-full items-center">
            <VStack className="flex-1 items-center gap-2">
              <Image
                source={require("assets/images/default-avatar.png")}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                }}
              />
              <Text className="text-primary-0 font-medium">{item?.FullName ?? "--"}</Text>
            </VStack>
            <YDivider />
            <VStack className="w-3/5 gap-3">
              <HStack className="gap-3 items-center">
                <Text className="w-2/5 text-sm text-text-extra">Vai trò</Text>
                <HStack className="gap-2 flex-wrap flex-1">
                  {(item.Roles || []).map((roleId: string, index: number) => <Text key={index} style={{backgroundColor: UserRoles[UserRoleIdMap[roleId]]?.color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
                      {UserRoles[UserRoleIdMap[roleId]]?.name}
                  </Text>)}
                </HStack>
              </HStack>
              <HStack className="gap-3 items-center">
                <Text className="w-2/5 text-sm text-text-extra">
                  Số điện thoại
                </Text>
                <HStack className="flex-1 gap-2 items-center justify-between">
                  <TouchableOpacity onPress={() => callNumber(item.PhoneNumber)}>
                    <Text className=" text-sm text-secondary-0 font-medium underline">
                      {item.PhoneNumber}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      copyToClipboard(item.PhoneNumber).then((res) =>
                        showToast({ message: "Đã copy", action: "success" })
                      )
                    }
                  >
                    <SvgIcon name="copy" color={Colors.default.secondary} />
                  </TouchableOpacity>
                </HStack>
              </HStack>
            </VStack>
          </HStack>
        </View>
      </Container>
    </Animated.View>
  );
};
