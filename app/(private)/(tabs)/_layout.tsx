import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionTitleText,
  AccordionTrigger,
  Button,
  ChevronDownIcon,
  ChevronUpIcon,
  Grid,
  GridItem,
  HStack,
  SvgIcon,
  VStack,
  Text,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { BottomTabBarProps } from "expo-router/js-tabs";
import { Href, router, Tabs } from "expo-router";
import {
  Alert,
  Image,
  ImageSourcePropType,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { headerOptions } from "../_layout";
import CommonActionSheet from "@/components/CommonActionSheet";
import { useState } from "react";
import { useDataSync } from "@/hooks/useDataSync";

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          ...(headerOptions as any),
          headerTitle: "Danh sách người dùng",
        }}
      />
      <Tabs.Screen
        name="jobs"
        options={{
          ...(headerOptions as any),
          headerTitle: "Danh sách công việc",
        }}
      />
      <Tabs.Screen
        name="rooms"
        options={{
          ...(headerOptions as any),
          headerTitle: "Danh sách phòng",
        }}
      />
      <Tabs.Screen name="checkin"
        options={{
          ...(headerOptions as any),
          headerTitle: "Chấm công",
        }}
      />
      <Tabs.Screen name="more" options={{ headerShown: false }} />
    </Tabs>
  );
}

const TabBar = (props: BottomTabBarProps) => {
  const { state, descriptors, emitter, navigateToTab } = props;
  const [openMenu, setOpenMenu] = useState(false);
  const insets = useSafeAreaInsets();
  return (
    <HStack
      style={{
        backgroundColor: "white",
        // Android vẽ tràn viền (edge-to-edge): chừa thêm phần thanh điều hướng của máy
        paddingBottom: Platform.OS === "ios" ? 26 : insets.bottom + 8,
        boxShadow: "0px -2px 4px 0px #0000000D",
      }}
      className="justify-between px-4 pt-3"
    >
      {state.routes.map((route: any, index: number) => {
        return (
          <TabBarItem
            key={route.name}
            route={route}
            emitter={emitter}
            navigateToTab={navigateToTab}
            options={descriptors[route.key].options}
            onOpenMenu={() => setOpenMenu(true)}
            isFocused={state.routes[state.index].name === route.name}
          />
        );
      })}
      <MoreActionSheet isOpen={openMenu} onClose={() => setOpenMenu(false)} />
    </HStack>
  );
};

const TabBarItem = (props: {
  options: any;
  route: any;
  emitter: BottomTabBarProps["emitter"];
  navigateToTab: BottomTabBarProps["navigateToTab"];
  isFocused: boolean;
  onOpenMenu: () => void;
}) => {
  const { isFocused, route, options, emitter, navigateToTab, onOpenMenu } = props;
  const { markOutdated } = useDataSync();

  const onPress = () => {
    const event = emitter.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      if (route.name === "more") {
        onOpenMenu();
      } else if (!isFocused) {
        navigateToTab(route.key);
      } else {
        if (route.name === 'users') {
          markOutdated('user-list')
        } else if (route.name === 'checkin') {
          markOutdated('checkins-list')
        } else {
          markOutdated(`${route.name}-list`)
        }
      }
    }
  };

  const onLongPress = () => {
    emitter.emit({
      type: "tabLongPress",
      target: route.key,
    });
  };

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      onPress={onPress}
      onLongPress={onLongPress}
      style={{
        backgroundColor: isFocused ? Colors.default.primary : "white",
      }}
      className="p-2 rounded-xl"
    >
      <VStack className="items-center gap-1">
        <View>
          <SvgIcon
            name={iconMapping[route.name]}
            color={isFocused ? "white" : Colors.default.base}
          />
        </View>
      </VStack>
    </TouchableOpacity>
  );
};

const MoreActionSheet = (props: { isOpen: boolean; onClose: () => void }) => {
  const { isOpen, onClose } = props;
  return (
    <CommonActionSheet
      title={
        <Text className="font-medium text-base color-primary-0">Mở rộng</Text>
      }
      isOpen={isOpen}
      onClose={onClose}
    >
      <ScrollView className="h-[75vh]" showsVerticalScrollIndicator={false}>
        <VStack className=" gap-4">
          {moreMenuData.map((group, index) => (
            <MenuGroupV2
              key={index}
              onCloseMenu={onClose}
              title={group.title}
              menus={group.menus}
            />
          ))}
        </VStack>
      </ScrollView>
    </CommonActionSheet>
  );
};

type MoreMenuItem = { name: string } & (
  | { icon: string; to: Href; image?: never; url?: never }
  | { image: ImageSourcePropType; url: string; icon?: never; to?: never }
);

const moreMenuData: {
  title: string;
  menus: MoreMenuItem[];
}[] = [
  {
    title: "Người dùng",
    menus: [
      {
        icon: "tabUser",
        name: "Danh sách người dùng",
        to: "/(private)/(tabs)/users",
      },
      { icon: "addUserMenu", name: "Nhận người dùng", to: "/(private)/(tabs)/more/import-user" },
    ],
  },
  {
    title: "Công việc",
    menus: [
      { icon: "tabJob", name: "Danh sách công việc", to: "/(private)/(tabs)/jobs" },
      {
        icon: "reminder",
        name: "Danh sách nhắc lịch",
        to: "/(private)/(tabs)/more/reminder-list",
      },
    ],
  },
  {
    title: "Cơ hội",
    menus: [
      { icon: "star", name: "Danh sách cơ hội", to: "/(private)/(tabs)/more/opportunity-list" },
      { icon: "revenue", name: "Danh sách tiền thu", to: "/(private)/(tabs)/more/revenue-list" },
    ],
  },
  {
    title: "Phòng",
    menus: [
      { icon: "tabRoom", name: "Danh sách phòng", to: "/(private)/(tabs)/rooms" },
      { icon: "building", name: "Danh sách toà nhà", to: "/(private)/(tabs)/more/building-list" },
    ],
  },
  {
    title: "Nhân viên",
    menus: [
      { icon: "myAccount", name: "Tài khoản của tôi", to: "/" },
      { icon: "tabCheckin", name: "Chấm công", to: "/(private)/(tabs)/checkin" },
      { icon: "staff", name: "Danh sách nhân viên", to: "/(private)/(tabs)/more/staff-list" },
      { icon: "kpi", name: "DS Chỉ tiêu (KPIs)", to: "/(private)/(tabs)/more/kpi-list" },
      { icon: "groupUser", name: "Danh sách nhóm", to: "/(private)/(tabs)/more/group-list" },
      { icon: "report", name: "Báo cáo", to: "/(private)/(tabs)/more/report" },
    ],
  },
  {
    title: "Sản phẩm khác của Phòngtốt",
    menus: [
      {
        name: "Phòngtốt",
        image: require("@/assets/images/pfr-icon.png"),
        url: "https://phongtot.com/appinstall/",
      },
      {
        name: "Phòngtốt for Pro",
        image: require("@/assets/images/pfp-icon.png"),
        url: "https://phongtot.com/forpro/appinstall/",
      },
      {
        name: "Phòngtốt for Host",
        image: require("@/assets/images/pfh-icon.png"),
        url: "https://phongtot.com/forhost/appinstall/",
      },
      {
        name: "Phongtot.com",
        image: require("@/assets/images/browser.png"),
        url: "https://phongtot.com/",
      },
    ],
  },
];

const MenuGroupV2 = (props: {
  title: string;
  menus: MoreMenuItem[];
  onCloseMenu: () => void;
}) => {
  const { title, menus, onCloseMenu } = props;
  const [isExpanded, setIsExpanded] = useState(true)

  const handlePress = async (menu: MoreMenuItem) => {
    if (menu.url !== undefined) {
      try {
        await Linking.openURL(menu.url);
        onCloseMenu();
      } catch {
        Alert.alert("Không thể mở liên kết", "Vui lòng thử lại sau.");
      }
      return;
    }
    router.navigate(menu.to);
    onCloseMenu();
  };

  return (
    <VStack className="gap-1">
      <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
        <HStack className="items-center justify-between">
          <Text className="text-base text-primary-0 font-medium">
            {title}
          </Text>
          {isExpanded ? (
            <SvgIcon
              name="up"
              color={Colors.default.primary}
              width={20}
              height={20}
            />
          ) : (
            <SvgIcon
              name="dropdown"
              width={20}
              height={20}
              color={Colors.default.primary}
            />
          )}
        </HStack>
      </TouchableOpacity>
      {isExpanded && <View className="mt-0 pt-1 bg-white w-full">
        {/* 2 cột cố định: Grid của components/ui đang xếp thành 1 cột sau khi lên SDK 53 */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 7 }}>
          {menus.map((menu, index) => (
            <View key={index} style={{ width: "48.8%" }}>
              <TouchableOpacity
                className="px-3 py-2 items-center rounded-xl"
                style={{ backgroundColor: "#E7EDEF" }}
                onPress={() => handlePress(menu)}
              >
                <HStack className="gap-1 items-center">
                  {menu.image !== undefined ? (
                    <Image
                      source={menu.image}
                      style={{ width: 32, height: 36 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <SvgIcon
                      name={menu.icon}
                      color={Colors.default.primary}
                      width={32}
                      height={32}
                    />
                  )}
                  <Text className="text-sm flex-1">{menu.name}</Text>
                </HStack>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>}
    </VStack>
  )
}

const MenuGroup = (props: {
  title: string;
  menus: { icon: string; name: string; to: Href }[];
  onCloseMenu: () => void;
}) => {
  const { title, menus, onCloseMenu } = props;

  const handlePress = (menu: any) => {
    router.navigate(menu.to);
    onCloseMenu();
  };
  return (
    <Accordion defaultValue={['a']} className=" bg-transparent" type="single" variant="unfilled">
      <AccordionItem value="a" className="p-0 bg-transparent gap-2">
        <AccordionHeader>
          <AccordionTrigger className="p-0">
            {({ isExpanded }: { isExpanded: boolean }) => {
              return (
                <HStack className="items-center justify-between">
                  <AccordionTitleText className="text-base text-primary-0 font-medium">
                    {title}
                  </AccordionTitleText>
                  {isExpanded ? (
                    <AccordionIcon
                      as={ChevronUpIcon}
                      color={Colors.default.primary}
                    />
                  ) : (
                    <AccordionIcon
                      as={ChevronDownIcon}
                      color={Colors.default.primary}
                    />
                  )}
                </HStack>
              );
            }}
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent className="mt-0 pt-1 bg-white w-full">
          <Grid
            _extra={{
              className: "grid-cols-2 ",
            }}
            className="gap-2"
          >
            {menus.map((menu, index) => (
              <GridItem
                key={index}
                _extra={{
                  className: "grid-cols-2",
                }}
              >
                <TouchableOpacity
                  className="px-3 py-2 items-center rounded-xl"
                  style={{ backgroundColor: "#E7EDEF" }}
                  onPress={() => handlePress(menu)}
                >
                  <HStack className="gap-1 items-center">
                    <SvgIcon
                      name={menu.icon}
                      color={Colors.default.primary}
                      width={32}
                      height={32}
                    />
                    <Text className="text-sm flex-1">{menu.name}</Text>
                  </HStack>
                </TouchableOpacity>
              </GridItem>
            ))}
          </Grid>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

const iconMapping: any = {
  index: "tabHome",
  users: "tabUser",
  jobs: "tabJob",
  rooms: "tabRoom",
  checkin: "tabCheckin",
  more: "tabMore",
};
