import {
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
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import { useCallback, useEffect, useMemo, useState } from "react";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import { router, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import Container from "../commons/Container";
import FormDate from "../FormDate";
import { Image } from "expo-image";
import { XDivider } from "../Divider";
import {
  daysOfWeek,
  generateDaysInMonth,
} from "../ui/date-range-input/DateRangePicker";
import dayjs, { Dayjs } from "dayjs";
import { DATE_FORMAT } from "@/constants/formats";
import { deleteCheckin, getHistoryCheckins, getPersionalCheckins } from "@/api/main/checkin";
import useToast from "@/hooks/useToast";
import { handleLoadStaffSelections } from "@/utils";
import { useDataSync } from "@/hooks/useDataSync";
import CommonActionSheet from "../CommonActionSheet";
import { useAppContext } from "@/lib/app/Provider";
import { UserMenu } from "../staffs/StaffList";

export default function (props: any) {
  const { profileData } = useAppContext();
  const params = useLocalSearchParams();
  const [searchParams, setSearchParams] = useState<any>({
    month: dayjs().format("MM/YYYY"),
    staff: profileData?.UserName,
  });
  const [currentTab, setCurrentTab] = useState<"checkin" | "history">();
  const [checkinData, setCheckinData] = useState<any>();

  const [historyData, setHistoryData] = useState<any>();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const { outdatedData, markUpdated } = useDataSync();

  useEffect(() => {
    if (params.tab) {
      setCurrentTab(params.tab as any);

      if (params.staff) {
        setSearchParams({ ...searchParams, staff: params.staff });
        loadHistoryData({ ...searchParams, staff: params.staff });
      }
    } else {
      setCurrentTab("checkin");
    }
  }, [params.tab, params.staff]);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`checkins-list`]) {
        handleRefresh();
        markUpdated(`checkins-list`);
      }
    }, [outdatedData[`checkins-list`]])
  );

  useEffect(() => {
    if (currentTab === "checkin" && !checkinData) {
      loadCheckInData();
    }

    if (currentTab === "history" && !historyData) {
      loadHistoryData();
    }
  }, [currentTab]);

  const loadCheckInData = (newSearchParams?: any) => {
    const applySearchParams = newSearchParams || searchParams;
    const [month, year] = applySearchParams.month.split("/");
    setLoading(true);
    getPersionalCheckins({
      params: {
        month,
        year,
      },
    })
      .then((res: any) => {
        setCheckinData(res.Data);
      })
      .catch((err) => {
        showToast({ message: err.message });
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  };

  const loadHistoryData = (newSearchParams?: any) => {
    const applySearchParams = newSearchParams || searchParams;
    const [month, year] = applySearchParams.month.split("/");
    setLoading(true);
    getHistoryCheckins({
      params: {
        month,
        year,
        staff: applySearchParams.staff,
      },
    })
      .then((res: any) => {
        setHistoryData(res.Data);
      })
      .catch((err) => {
        showToast({ message: err.message });
      })
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setCheckinData(null);
    setHistoryData(null);
    if (currentTab === "checkin") {
      loadCheckInData(searchParams);
    }

    if (currentTab === "history") {
      loadHistoryData(searchParams);
    }
  };

  const handleDeleteItem = (item: any) => {
    setLoading(true);
    deleteCheckin(item.Id).then(res => {
      setLoading(false);
      handleRefresh();
    }).catch(err => {
      setLoading(false);
      showToast({ message: err.message })
    })
  }

  const handleSearchChange = (name: string, value: string) => {
    setCheckinData(null);
    setHistoryData(null);
    const newSearchParams = { ...searchParams, [name]: value };
    setSearchParams(newSearchParams);

    if (currentTab === "checkin") {
      loadCheckInData(newSearchParams);
    }

    if (currentTab === "history") {
      loadHistoryData(newSearchParams);
    }
  };

  const TabContent = currentTab === "checkin" ? CheckInTab : HistoryTab;

  return (
    <SafeContainer loading={loading && !refreshing}>
      <ContentContainer onRefresh={handleRefresh} refreshing={refreshing}>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <VStack className="gap-2">
                <FormDate
                  type="month"
                  value={searchParams.month}
                  onChange={(value) => handleSearchChange("month", value)}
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
                <TabContent
                  month={searchParams.month}
                  data={currentTab === "checkin" ? checkinData : historyData}
                  updateSearchParams={handleSearchChange}
                  handleDeleteItem={handleDeleteItem}
                  searchParams={searchParams}
                />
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

const Calendar = (props: { data: { [key: string]: any }; month: string }) => {
  const { data: workdayData } = props;
  const today = dayjs();
  const monthObject = dayjs(props.month, "MM/YYYY");
  const data = generateDaysInMonth(monthObject);
  const todayStr = today.format(DATE_FORMAT);

  return (
    <View className="box-border flex-row flex-wrap justify-start">
      {daysOfWeek.map((day) => (
        <View
          key={day}
          style={{
            flexBasis: "14.285%",
            backgroundColor: "#E7EDEF",
            paddingVertical: 8,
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
          workday={workdayData[day.dayValue]?.workday}
        />
      ))}
    </View>
  );
};

const workDayTypeMap: any = {
  remote: {
    color: "#FF971A",
    label: "H",
    text: "Làm từ xa",
  },
  company: {
    color: "#356DF1",
    label: "X",
    text: "Tại công ty",
  },
  offline: {
    color: "#EF6A85",
    label: "P",
    text: "Nghỉ phép",
  },
};

const Day = (props: {
  isToday: boolean;
  month: string;
  day: { day: number; month: string; dayValue: string };
  workday?: {
    count: number;
    type: "remote" | "company" | "offline";
  };
}) => {
  const { day, month, isToday, workday } = props;
  const workdayValue = workday?.type ? workDayTypeMap[workday.type] : null;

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
        {
          <Text style={{ color: workdayValue?.color }}>
            {day.month === month &&
              workday &&
              `${workday?.type !== "offline" ? workday?.count : ''}${workdayValue?.label
              }`}
          </Text>
        }
      </VStack>
    </View>
  );
};

const CheckInTab = (props: { data: any; month: string }) => {
  const data = props.data || {};
  const checkinByDay = useMemo(() => {
    const result: any = {};
    (data.LstKPI || []).forEach((item: any) => {
      const [date] = item.Day.split("T");
      const [year, month, day] = date.split("-");

      item.workday = {
        count: item.WorkingDay,
      };
      // offline
      if (item.Type === 3) {
        item.workday.type = "offline";
      } else {
        if (item.IsCompany) {
          item.workday.type = "company";
        } else {
          item.workday.type = "remote";
        }
      }
      result[[day, month, year].join("/")] = item;
    });
    return result;
  }, [data.LstKPI]);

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
      <Calendar data={checkinByDay} month={props.month} />
      <VStack className="gap-2">
        <HStack className="gap-2">
          <CountBadge
            text={"Tổng ngày công"}
            metric={data.Total}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountJob"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Số ngày công chuẩn"}
            metric={data.WorkingDayOfMonth}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountCheckin"}
          />
          <CountBadge
            text={"Ngày công tại công ty (X)"}
            metric={data.DayCompany}
            color={"#356DF1"}
            bgColor={"#EBF5FF"}
            icon={"badgeCountX"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày công làm từ xa (H)"}
            metric={data.DayRemote}
            color={"#FF971A"}
            bgColor={"#FFF7ED"}
            icon={"badgeCountH"}
          />
          <CountBadge
            text={"Ngày nghỉ phép (P)"}
            metric={data.Onleave}
            color={"#EF6A85"}
            bgColor={"#FFF3FC"}
            icon={"badgeCountP"}
          />
        </HStack>
      </VStack>
    </VStack>
  );
};

const processData = (data: any[]) => {
  data.forEach((item) => {
    item.dayObject = dayjs(item.Day);
    item.dayLabel = item.dayObject.format('[Ngày] DD-MM-YYYY');
    item.workday = {
      count: item.WorkingDay,
    };
    // offline
    if (item.Type === 3) {
      item.workday.type = "offline";
    } else {
      if (item.IsCompany) {
        item.workday.type = "company";
      } else {
        item.workday.type = "remote";
      }
    }
  });

  const sortedData = data.sort((a, b) => b.dayObject.unix() - a.dayObject.unix());
  const grouped: any = {};
  sortedData.forEach(item => {
    if (!grouped[item.dayLabel]) grouped[item.dayLabel] = [];
    grouped[item.dayLabel].push(item)
  })

  const result = Object.keys(grouped).map(key => ({
    title: key,
    data: grouped[key]
  }))

  return result
};

const HistoryTab = (props: { data: any; month: string, searchParams?: any, updateSearchParams?: any, handleDeleteItem?: any }) => {
  const data = props.data || {};
  const searchParams = props.searchParams || {};
  const processedData = processData(data.LstKPI || [])
  const currentDay = dayjs().startOf('day');
  const [openMenuUser, setOpenMenuUser] = useState<any>();

  return (
    <VStack className="gap-6">
      <FormSearchableSelect
        label="Nhân viên"
        loadSelections={handleLoadStaffSelections}
        defaultLoadSelection
        placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
        clearable
        onChange={selected => props.updateSearchParams('staff', selected?.value)}
        value={searchParams.staff ? { name: searchParams.staff, value: searchParams.staff } : null}
      />
      <VStack className="gap-2">
        <HStack className="gap-2">
          <CountBadge
            text={"Nhân viên"}
            metric={data.CountStaff}
            color={"#2AC6C5"}
            bgColor={"#E8F8F4"}
            icon={"badgeCountStaff"}
          />
          <CountBadge
            text={"Tổng ngày công"}
            metric={data.Total}
            color={"#00597F"}
            bgColor={"#CCD6DA4D"}
            icon={"badgeCountCheckin"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày công tại công ty (X)"}
            metric={data.DayCompany}
            color={"#356DF1"}
            bgColor={"#EBF5FF"}
            icon={"badgeCountX"}
          />
          <CountBadge
            text={"Ngày công làm từ xa (H)"}
            metric={data.DayRemote}
            color={"#FF971A"}
            bgColor={"#FFF7ED"}
            icon={"badgeCountH"}
          />
        </HStack>
        <HStack className="gap-2">
          <CountBadge
            text={"Ngày nghỉ phép (P)"}
            metric={data.Onleave}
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
          keyExtractor={(item, index) => `checkin-${item.Id}-${index}`}
          scrollEnabled={false}
          sections={processedData}
          initialNumToRender={10000}
          renderItem={({ section, item, index, separators }) => (
            <Item
              key={`checkin-${index}`}
              item={item}
              currentDay={currentDay}
              handleDeleteItem={props.handleDeleteItem}
              onClickUser={(user: any) => setOpenMenuUser(user)} />
          )}
          SectionSeparatorComponent={({ leadingItem }) =>
            leadingItem && <View className="w-full h-6 bg-white" />
          }
          renderSectionHeader={({ section: { title } }) => (
            <Text className="font-medium mb-3">{title}</Text>
          )}
        />
        <UserMenu
          user={openMenuUser}
          isOpen={!!openMenuUser}
          onClose={() => setOpenMenuUser(null)}
        />
      </VStack>
    </VStack>
  );
};

const Item = (props: { item: any, handleDeleteItem: any, currentDay: Dayjs, onClickUser: (user: any) => void }) => {
  const { item, handleDeleteItem, onClickUser } = props;
  const workdayValue = item.workday?.type ? workDayTypeMap[item.workday.type] : null;
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const showDelete = useMemo(() => {
    return props.currentDay.unix() <= dayjs(item.Day).startOf('day').unix()
  }, [item.Day])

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

            <TouchableOpacity onPress={() => onClickUser(item.ProfileUsername)}>
              <VStack>
                <Text className="text-primary-0 font-medium">
                  {item.ProfileUsername?.FullName} - {item.Staff}
                </Text>
                <HStack className="items-center gap-1">
                  {(item.ProfileUsername?.Roles || []).map((role: string, index: number) => <HStack key={index} className=" gap-1 items-center">
                    <Text className="text-secondary-0 text-xs font-medium">
                      {role}
                    </Text>
                    {index < (item.ProfileUsername?.Roles || []).length - 1 && <SvgIcon
                      name="dot"
                      width={4}
                      height={4}
                      color={Colors.default.secondary}
                    />}
                  </HStack>)}
                </HStack>
              </VStack>
            </TouchableOpacity>
          </HStack>
          <Text
            style={{ backgroundColor: workdayValue.color }}
            className="rounded-lg py-1 px-2 text-sm font-medium text-white"
          >
            {workdayValue?.text}
          </Text>
        </HStack>
        <XDivider />
        {item.workday?.type !== "offline" ? (
          <VStack className="gap-2">
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Check-in</Text>
              <Text className="text-sm">{item.CheckinStr}</Text>
            </HStack>
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Check-out</Text>
              <Text className="text-sm">{item.CheckoutStr}</Text>
            </HStack>
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Ngày công</Text>
              <Text className="text-sm">{item.WorkingDay}</Text>
            </HStack>
          </VStack>
        ) : (
          <VStack className="gap-2">
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Lý do</Text>
              <Text className="text-sm">{item.Note}</Text>
            </HStack>
            <HStack className="gap-3 justify-between">
              <Text className=" text-text-extra text-sm">Ngày tạo</Text>
              <Text className="text-sm">{item.CreatedDateStr}</Text>
            </HStack>
            <HStack>
              {showDelete && <><Button onPress={() => setShowConfirmDelete(true)} action="disabled" className="flex-1 rounded">
                <SvgIcon name="trash" color={Colors.default.primary} />
                <ButtonText className="text-primary-0 text-sm font-medium">
                  Xoá
                </ButtonText>
              </Button>
                <CommonActionSheet
                  actionType="negative"
                  icon={"redTrash"}
                  isOpen={showConfirmDelete}
                  onClose={() => setShowConfirmDelete(false)}
                  actionContent={'Xoá'}
                  onActionPress={() => handleDeleteItem(item)}
                >
                  <Text>Bạn có chắc chắn muốn xóa ngày nghỉ phép này?</Text>
                </CommonActionSheet>
              </>}
            </HStack>
          </VStack>
        )}
      </VStack>
    </Box>
  );
};
