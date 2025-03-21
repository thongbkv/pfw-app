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
import { UserLevels, UserStatuses } from "@/constants/user";
import { callNumber, copyToClipboard, measurePageY } from "@/utils";
import { createRef, useEffect, useRef, useState } from "react";
import FormSelect from "../FormSelect";
import CustomSelect from "../commons/CustomSelect";
import { XDivider, YDivider } from "../Divider";
import TabsComponent from "../users/components/TabsComponent";
import { router } from "expo-router";
import UserNavigate from "../commons/UserNavigate";
import useToast from "@/hooks/useToast";
import { useHeaderHeight } from "@react-navigation/elements";

export default function () {
  const { show: showToast } = useToast();
  const [headerY, setHeaderY] = useState(0);
  const stickyRef = createRef<any>();
  const headerHeight = useHeaderHeight();

  return (
    <SafeContainer className="bg-white">
      <StickyHeader
        headerY={headerY}
        show={false}
        stickyRef={stickyRef}
        item={undefined}
        headerHeight={headerHeight}
      />
      <ContentContainer className="bg-[#F4F4F4]"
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
              <VStack className="gap-4 w-full items-center">
                <HStack className="flex-1 items-center justify-between gap-2">
                  <HStack className="flex-1 gap-2">
                    <Image
                      source={require("assets/images/default-avatar.png")}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 12,
                      }}
                    />

                    <VStack>
                      <Text className="text-primary-0 font-medium">
                        Minh Trang - trangvm
                      </Text>
                      <HStack className="items-center gap-1">
                        <Text className="text-secondary-0 text-xs font-medium">
                          Digman
                        </Text>
                        <SvgIcon
                          name="dot"
                          width={4}
                          height={4}
                          color={Colors.default.secondary}
                        />
                        <Text className="text-secondary-0 text-xs font-medium">
                          Salesman
                        </Text>
                        <SvgIcon
                          name="dot"
                          width={4}
                          height={4}
                          color={Colors.default.secondary}
                        />
                        <Text className="text-secondary-0 text-xs font-medium">
                          Leader
                        </Text>
                      </HStack>
                    </VStack>
                  </HStack>
                  <TouchableOpacity
                    onPress={() => router.navigate("/(private)/new-edit-staff")}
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
                        onPress={() => callNumber("0981234666")}
                      >
                        <Text className=" text-sm text-secondary-0 font-medium underline">
                          0981234666
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          copyToClipboard("0981234666").then((res) =>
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
                      item={{ name: "ducbn" }}
                      textClassName="font-medium"
                    />
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Nhóm</Text>
                    <Text className=" text-sm font-medium">Ngân Hà</Text>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Văn phòng</Text>
                    <Text className=" text-sm font-medium">Bình Thạnh</Text>
                  </HStack>
                </VStack>
              </VStack>
            </View>
          </Container>

          <TabsComponent type="staff" />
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
                  source={require("assets/images/default-avatar.png")}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                  }}
                />

                <VStack>
                  <Text className="text-primary-0 font-medium">
                    Minh Trang - trangvm
                  </Text>
                  <HStack className="items-center gap-1">
                    <Text className="text-secondary-0 text-xs font-medium">
                      Digman
                    </Text>
                    <SvgIcon
                      name="dot"
                      width={4}
                      height={4}
                      color={Colors.default.secondary}
                    />
                    <Text className="text-secondary-0 text-xs font-medium">
                      Salesman
                    </Text>
                    <SvgIcon
                      name="dot"
                      width={4}
                      height={4}
                      color={Colors.default.secondary}
                    />
                    <Text className="text-secondary-0 text-xs font-medium">
                      Leader
                    </Text>
                  </HStack>
                </VStack>
              </HStack>
              <TouchableOpacity
                onPress={() => router.navigate("/(private)/new-edit-staff")}
              >
                <SvgIcon name="edit" color={Colors.default.primary} />
              </TouchableOpacity>
            </HStack>
            <XDivider />
            <VStack className="gap-3 flex-1 w-full">
              <HStack className="gap-3 items-center justify-between">
                <Text className="text-sm  text-text-extra">Số điện thoại</Text>
                <HStack className="gap-2 items-center">
                  <TouchableOpacity onPress={() => callNumber("0981234666")}>
                    <Text className=" text-sm text-secondary-0 font-medium underline">
                      0981234666
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() =>
                      copyToClipboard("0981234666").then((res) =>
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
