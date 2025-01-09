import { Button, HStack, SvgIcon, VStack } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Tabs } from "expo-router";
import {
  Platform,
  Pressable,
  TouchableOpacity,
  View,
  Text,
} from "react-native";
import { headerOptions } from "../_layout";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="users"
        options={{
          ...headerOptions as any,
          headerTitle: 'Danh sách người dùng'
        }}
      />
      <Tabs.Screen
        name="jobs"
      />
      <Tabs.Screen
        name="rooms"
      />
      <Tabs.Screen
        name="checkin"
      />
      <Tabs.Screen
        name="more"
      />
    </Tabs>
  );
}

const TabBar = (props: BottomTabBarProps) => {
  const { state, descriptors, navigation } = props;
  return (
    <HStack
      style={{
        backgroundColor: 'white',
        paddingBottom: Platform.OS === "ios" ? 26 : 8,
      }}
      className="justify-between px-4 pt-3"
    >
      {state.routes.map((route: any, index: number) => {
        return (
          <TabBarItem
            key={route.name}
            route={route}
            navigation={navigation}
            options={descriptors[route.key].options}
            isFocused={state.routes[state.index].name === route.name}
          />
        );
      })}
    </HStack>
  );
};

const TabBarItem = (props: {
  options: any;
  route: any;
  navigation: any;
  isFocused: boolean;
}) => {
  const { isFocused, route, options, navigation } = props;

  const onPress = () => {
    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!isFocused && !event.defaultPrevented) {
      navigation.navigate(route.name, route.params);
    }
  };

  const onLongPress = () => {
    navigation.emit({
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
        backgroundColor: isFocused ? Colors.default.primary : 'white'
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

const iconMapping: any = {
  index: "tabHome",
  users: "tabUser",
  jobs: "tabJob",
  rooms: "tabRoom",
  checkin: "tabCheckin",
  more: 'tabMore'
};
