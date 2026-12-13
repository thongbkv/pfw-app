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
import { AllRoleIdMapNames, UserLevels, UserStatuses } from "@/constants/user";
import { callNumber, copyToClipboard, measurePageY } from "@/utils";
import { createRef, useEffect, useRef, useState } from "react";
import FormSelect from "../FormSelect";
import CustomSelect from "../commons/CustomSelect";
import { XDivider, YDivider } from "../Divider";
import TabsComponent from "../users/components/TabsComponent";
import { router, useLocalSearchParams } from "expo-router";
import UserNavigate from "../commons/UserNavigate";
import useToast from "@/hooks/useToast";
import { useHeaderHeight } from "expo-router/react-navigation";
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
      showToast({ message: err.message });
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
      showToast({ message: err.message });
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
      <ContentContainer className="bg-[#F4F4F4]"
        onScroll={(event: any) => {
          const offset = event.nativeEvent.contentOffset;
          stickyRef.current.onScroll(offset.y);
        }}
        onRefresh={handleRefetch}
        refreshing={refetching}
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
              <VStack className="gap-4 w-full items-center">
                <HStack className="flex-1 items-center justify-between gap-2">
                  <HStack className="flex-1 gap-2">
                    <Image
                      source={user?.Avatar ?? require("assets/images/default-avatar.png")}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 12,
                      }}
                    />

                    <VStack>
                      <Text className="text-primary-0 font-medium">
                        {user?.FullName ?? "--"} - {user?.UserName}
                      </Text>
                      <HStack className="items-center gap-1">
                        {(user?.Roles || []).map((roleId: string, index: number) => <HStack key={index} className="items-center">
                          <Text className="text-secondary-0 font-medium text-xs">{AllRoleIdMapNames[roleId] || roleId}</Text>
                          {index + 1 < (user?.Roles || []).length && <Dot />}
                        </HStack>)}
                      </HStack>
                    </VStack>
                  </HStack>
                  <TouchableOpacity
                    onPress={() => router.navigate({ pathname: "/(private)/new-edit-staff", params: { username: user?.UserName } })}
                  >
                    <SvgIcon name="edit" color={Colors.default.primary} />
                  </TouchableOpacity>
                </HStack>
                <XDivider />
                <VStack className="gap-3 flex-1 w-full">
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm  text-text-extra">
                      Số điện thoại
                    </Text>
                    <HStack className="gap-2 items-center">
                      <TouchableOpacity
                        onPress={() => callNumber(user?.PhoneNumber)}
                      >
                        <Text className=" text-sm text-secondary-0 font-medium underline">
                          {user?.PhoneNumber ?? "--"}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          copyToClipboard(user?.PhoneNumber).then((res) =>
                            showToast({ message: "Đã copy", action: "success" })
                          )
                        }
                      >
                        <SvgIcon name="copy" color={Colors.default.secondary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Quản lý bởi</Text>
                    <UserNavigate
                      type="staff"
                      item={{ value: user.Manager }}
                      textClassName="font-medium"
                    />
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Nhóm</Text>
                    <Text className=" text-sm font-medium">{user?.TeamName}</Text>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Văn phòng</Text>
                    <Text className=" text-sm font-medium">{user?.OfficeName}</Text>
                  </HStack>
                </VStack>
              </VStack>
            </View>
          </Container>

          <TabsComponent type="staff" item={user} triggerRefetch={refetching} />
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
            boxShadow: "2px 5px 5px 2px #32324714",
          }}
        >
          <VStack className="gap-4 w-full items-center">
            <HStack className="flex-1 items-center justify-between gap-2">
              <HStack className="flex-1 gap-2">
                <Image
                  source={item?.Avatar ?? require("assets/images/default-avatar.png")}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                  }}
                />

                <VStack>
                  <Text className="text-primary-0 font-medium">
                    {item?.FullName ?? "--"} - {item?.UserName}
                  </Text>
                  <HStack className="items-center gap-1">
                    {(item?.Roles || []).map((roleId: string, index: number) => <HStack key={index} className="items-center">
                      <Text className="text-secondary-0 font-medium text-xs">{AllRoleIdMapNames[roleId] || roleId}</Text>
                      {index + 1 < (item?.Roles || []).length && <Dot />}
                    </HStack>)}
                  </HStack>

                </VStack>
              </HStack>
              <TouchableOpacity
                onPress={() => router.navigate({ pathname: "/(private)/new-edit-staff", params: { username: item?.UserName } })}
              >
                <SvgIcon name="edit" color={Colors.default.primary} />
              </TouchableOpacity>
            </HStack>
            <XDivider />
            <VStack className="gap-3 flex-1 w-full">
              <HStack className="gap-3 items-center justify-between">
                <Text className="text-sm  text-text-extra">Số điện thoại</Text>
                <HStack className="gap-2 items-center">
                  <TouchableOpacity onPress={() => callNumber(item?.PhoneNumber ?? "")}>
                    <Text className=" text-sm text-secondary-0 font-medium underline">
                      {item?.PhoneNumber ?? "--"}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      copyToClipboard(item?.PhoneNumber ?? "").then((res) =>
                        showToast({ message: "Đã copy", action: "success" })
                      )
                    }
                  >
                    <SvgIcon name="copy" color={Colors.default.secondary} />
                  </TouchableOpacity>
                </HStack>
              </HStack>
            </VStack>
          </VStack>
        </View>
      </Container>
    </Animated.View>
  );
};

const Dot = () => {
  return (
    <View
      style={{ width: 4, height: 4 }}
      className="bg-secondary-0 rounded-full mx-1"
    />
  );
};