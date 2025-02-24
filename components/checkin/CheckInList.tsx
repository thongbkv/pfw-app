import {
  Platform,
  ScrollView,
  SectionList,
  TouchableOpacity,
  View,
} from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { checkinData, groups, offices, staffs, users } from "@/api/sampleData";
import {
  UserLevels,
  UserRoles,
  UserSources,
  UserStatuses,
} from "@/constants/user";
import { useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { StaffRoles, StaffStatuses } from "@/constants/staff";
import {
  groupOptions,
  kpiStatus,
  monthFilter,
  officesOptions,
  yearFilter,
} from "@/constants/kpi";
import FormDate from "../FormDate";
import { Image } from "expo-image";
import { checkinTypes } from "@/constants/checkin";
import { XDivider } from "../Divider";
import {
  daysOfWeek,
  generateDaysInMonth,
} from "../ui/date-range-input/DateRangePicker";
import dayjs from "dayjs";
import { DATE_FORMAT } from "@/constants/formats";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const [currentTab, setCurrentTab] = useState<"checkin" | "history">(
    "checkin"
  );
  const router = useRouter();

  const TabContent = currentTab === "checkin" ? CheckInTab : HistoryTab;

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <VStack className="gap-2">
                <FormDate
                  type="month"
                  value={`01/2025`}
                  // iconName={"dropdown"}
                  // onChange={handleMonthChange}
                  className="flex-1"
                  label="Thời gian"
                  displayFormat="[Tháng] MM/YYYY"
                  bgColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <View className="bg-white">
            <Container className="pt-3 pb-6">
              <VStack className="gap-6">
                <HStack className="gap-2 mb-3">
                  <TouchableOpacity
                    onPress={() => setCurrentTab("checkin")}
                    style={{
                      borderColor:
                        currentTab === "checkin"
                          ? Colors.default.primary
                          : "#96969E",
                      backgroundColor:
                        currentTab === "checkin" ? "#E7EDEF" : "white",
                    }}
                    className="flex-1 rounded-lg border py-5"
                  >
                    <Text
                      style={{
                        color:
                          currentTab === "checkin"
                            ? Colors.default.primary
                            : "#96969E",
                      }}
                      className="text-center text-sm"
                    >
                      Chấm công cá nhân
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setCurrentTab("history")}
                    style={{
                      borderColor:
                        currentTab === "history"
                          ? Colors.default.primary
                          : "#96969E",
                      backgroundColor:
                        currentTab === "history" ? "#E7EDEF" : "white",
                    }}
                    className="flex-1 rounded-lg border py-5"
                  >
                    <Text
                      style={{
                        color:
                          currentTab === "history"
                            ? Colors.default.primary
                            : "#96969E",
                      }}
                      className="text-center text-sm"
                    >
                      Lịch sử chấm công
                    </Text>
                  </TouchableOpacity>
                </HStack>
                <TabContent />
              </VStack>
            </Container>
          </View>
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const CountBadge = (props: {
  text: string;
  metric: string;
  color: string;
  bgColor: string;
  icon: string;
}) => {
  const { text, metric, color, bgColor, icon } = props;

  return (
    <HStack
      className="py-3 pr-3 flex-1 items-center rounded-lg"
      style={{
        backgroundColor: bgColor,
      }}
    >
      <VStack
        className="flex-1 gap-1 border-l-2 pl-3"
        style={{
          borderLeftColor: color,
        }}
      >
        <Text className="text-xs">{text}</Text>
        <Text className="font-medium" style={{ color }}>
          {metric}
        </Text>
      </VStack>
      <SvgIcon name={icon} width={38} height={38} />
    </HStack>
  );
};

const Calendar = () => {
  const today = dayjs();
  const data = generateDaysInMonth(today);
  const todayStr = today.format(DATE_FORMAT);

  return (
    <View className="box-border flex-row flex-wrap justify-start">
      {daysOfWeek.map((day) => (
        <View
          key={day}
          style={{
            flexBasis: "14.285%",
            backgroundColor: '#E7EDEF',
            paddingVertical: 8
          }}
        >
          <Text className="text-center">{day}</Text>
        </View>
      ))}

      {data?.days.map((day, index) => (
        <Day
          key={index}
          isToday={todayStr === day.dayValue && day.month === data.monthStr}
          month={data.monthStr}
          day={day}
        />
      ))}
    </View>
  );
};

const Day = (props: {
  isToday: boolean;
  month: string;
  day: { day: number; month: string; dayValue: string };
}) => {
  const { day, month, isToday } = props;
  return (
    <View
      style={{
        paddingVertical: 8,
        marginTop: 5,
        flexBasis: "14.285%",
        borderWidth: isToday ? 1 : 0,
        borderColor: "#96969E",
        borderRadius: 8,
        backgroundColor: isToday ? "#FFF7ED" : "white",
      }}
    >
      <VStack className=" items-center">
        <Text
          style={{
            textAlign: "center",
            color: day.month !== month ? Colors.default.disableText : "#000",
          }}
        >
          {day.day || ""}
        </Text>
        {<Text style={{ color: "#FF971A" }}>{day.month === month && isToday && "0.5H"}</Text>}
      </VStack>
    </View>
  );
};

const CheckInTab = () => {
  return (
    <VStack className="gap-6">
      <Button
        action="secondary"
        className="flex-1"
        onPress={() => router.navigate("/(private)/new-checkin")}
      >
        <ButtonText>Chấm công</ButtonText>
        <SvgIcon name="newCheckin" width={20} height={20} color={"white"} />
      </Button>
      <Calendar />
      <VStack className="gap-2">
        <HStack className="gap-2">
          <CountBadge
            text={"Tổng ngày công"}
            metric={"22"}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountJob"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Tổng ngày công chuẩn"}
            metric={"26"}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountCheckin"}
          />
          <CountBadge
            text={"Ngày công tại công ty (X)"}
            metric={"50"}
            color={"#356DF1"}
            bgColor={"#EBF5FF"}
            icon={"badgeCountX"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày công làm từ xa (H)"}
            metric={"60"}
            color={"#FF971A"}
            bgColor={"#FFF7ED"}
            icon={"badgeCountH"}
          />
          <CountBadge
            text={"Ngày nghỉ phép (P)"}
            metric={"60"}
            color={"#EF6A85"}
            bgColor={"#FFF3FC"}
            icon={"badgeCountP"}
          />
        </HStack>
      </VStack>
    </VStack>
  );
};

const HistoryTab = () => {
  return (
    <VStack className="gap-6">
      <FormSearchableSelect
        label="Nhân viên"
        selections={staffs.map((user) => ({
          name: `${user.FullName} - ${user.UserName}`,
          value: user.UserName,
        }))}
        placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
        clearable
      />
      <VStack className="gap-2">
        <HStack className="gap-2">
          <CountBadge
            text={"Nhân viên"}
            metric={"10"}
            color={"#2AC6C5"}
            bgColor={"#E8F8F4"}
            icon={"badgeCountStaff"}
          />
          <CountBadge
            text={"Tổng ngày công"}
            metric={"50"}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountCheckin"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày công tại công ty (X)"}
            metric={"50"}
            color={"#356DF1"}
            bgColor={"#EBF5FF"}
            icon={"badgeCountX"}
          />
          <CountBadge
            text={"Ngày công làm từ xa (H)"}
            metric={"60"}
            color={"#FF971A"}
            bgColor={"#FFF7ED"}
            icon={"badgeCountH"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày nghỉ phép (P)"}
            metric={"60"}
            color={"#EF6A85"}
            bgColor={"#FFF3FC"}
            icon={"badgeCountP"}
          />
          <View className="pr-3 flex-1"></View>
        </HStack>

        <SectionList
          key={"checkin"}
          ItemSeparatorComponent={({ highlighted }) => (
            <View className="w-full h-3 bg-white" />
          )}
          keyExtractor={(item, index) => `checkin-${item.id}-${index}`}
          scrollEnabled={false}
          sections={checkinData}
          renderItem={({ section, item, index, separators }) => (
            <Item key={`checkin-${index}`} item={item} />
          )}
          SectionSeparatorComponent={({ leadingItem }) =>
            leadingItem && <View className="w-full h-6 bg-white" />
          }
          renderSectionHeader={({ section: { title } }) => (
            <Text className="font-medium mb-3">{title}</Text>
          )}
        />
      </VStack>
    </VStack>
  );
};

const Item = (props: { item: any }) => {
  const { item } = props;

  return (
    <Box className="rounded-xl border-[1.5px] border-primary-0 p-2">
      <VStack className="gap-4">
        <HStack className="justify-between items-center">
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
          <Text
            style={{ backgroundColor: checkinTypes[item.type].color }}
            className="rounded-lg py-1 px-2 text-sm font-medium text-white"
          >
            {checkinTypes[item.type].name}
          </Text>
        </HStack>
        <XDivider />
        {item.type !== "offline" ? (
          <VStack className="gap-2">
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Check-in</Text>
              <Text className="text-sm">{item.checkInTime}</Text>
            </HStack>
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Check-out</Text>
              <Text className="text-sm">{item.checkoutTime}</Text>
            </HStack>
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Ngày công</Text>
              <Text className="text-sm">{item.workCount}</Text>
            </HStack>
          </VStack>
        ) : (
          <VStack className="gap-2">
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Lý do</Text>
              <Text className="text-sm">{item.reason}</Text>
            </HStack>
            <HStack>
              <Button action="disabled" className="flex-1 rounded">
                <SvgIcon name="trash" color={Colors.default.primary} />
                <ButtonText className="text-primary-0 text-sm font-medium">
                  Xoá
                </ButtonText>
              </Button>
            </HStack>
          </VStack>
        )}
      </VStack>
    </Box>
  );
};
