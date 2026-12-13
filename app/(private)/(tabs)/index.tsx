import { getGroups } from "@/api/main/group";
import { getGroupResult, getImportUsers, getRankings, getReminders, getWorkResult } from "@/api/main/home";
import { getLeadUsers } from "@/api/main/user";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import Container from "@/components/commons/Container";
import LoadingScreen from "@/components/commons/LoadingScreen";
import FormDateRange from "@/components/FormDateRange";
import FormSelect from "@/components/FormSelect";
import { JobItem } from "@/components/job/JobItem";
import ListItems from "@/components/ListItems";
import {
  Avatar,
  AvatarImage,
  Button,
  ButtonText,
  Center,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "@/components/ui";
import AlertBadge from "@/components/ui/alert-badge";
import { ImportUserItem } from "@/components/users/ImportUser";
import { Colors } from "@/constants/Colors";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import { AllRoleIdMapNames, ImportUserStatus } from "@/constants/user";
import useListData from "@/hooks/useListData";
import useToast from "@/hooks/useToast";
import { loadAllData } from "@/hooks/utils";
import { useAppContext } from "@/lib/app/Provider";
import { currencyFormat, formatDate, intersectionUnique, numberFormat } from "@/utils";
import dayjs from "dayjs";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const styles = StyleSheet.create({
  container: { flex: 1 },
  customIndicator: {
    position: "absolute",
    top: 80, // Điều chỉnh vị trí
    alignSelf: "center",
  },
});

export default function () {
  const insets = useSafeAreaInsets();
  const { profileData, isLoading, loadProfile } = useAppContext();
  const [workRefreshState, setWorkRefreshState] = useState('finished');
  const [groupRefreshState, setGroupRefreshState] = useState('finished');
  const [importUserListRefreshState, setImportUserListRefreshState] = useState('finished');
  const [reminderRefreshState, setReminderRefreshState] = useState('finished');
  const [rankRefreshState, setRankRefreshState] = useState('finished');
  const handleRefresh = () => {
    loadProfile();
    setWorkRefreshState('init');
    setGroupRefreshState('init');
    setImportUserListRefreshState('init');
    setReminderRefreshState('init');
    setRankRefreshState('init');
  };

  const refreshing = workRefreshState === 'init' || groupRefreshState === 'init' || importUserListRefreshState === 'init' || reminderRefreshState === 'init';
  return (
    <View>
      <View
        style={{ height: insets.top, width: "100%" }}
        className="bg-white"
      />

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["transparent"]}
            tintColor={"transparent"}
          />
        }
        stickyHeaderIndices={[1]}
        stickyHeaderHiddenOnScroll
      >
        <LoadingScreen show={isLoading} />
        <HomeHeader profileData={profileData} />
        <VStack
          className="mt-6 gap-6"
          style={{
            paddingBottom: Platform.OS === "ios" ? insets.bottom + 70 : 70,
          }}
        >
          <WorkResult reloadTrigger={workRefreshState === 'init'} onRefreshDone={() => setWorkRefreshState('finished')} />
          {intersectionUnique(profileData?.RoleIds || [], ['Leader', 'Manager', 'Admin']).length > 0 && <GroupResult reloadTrigger={groupRefreshState === 'init'} onRefreshDone={() => setGroupRefreshState('finished')} />}
          <RankTable reloadTrigger={rankRefreshState === 'init'} onRefreshDone={() => setRankRefreshState('finished')} />
          <ImportUserList reloadTrigger={importUserListRefreshState === 'init'} onRefreshDone={() => setImportUserListRefreshState('finished')} />
          <ReminderList reloadTrigger={reminderRefreshState === 'init'} onRefreshDone={() => setReminderRefreshState('finished')} />
          <EstCom />
        </VStack>
      </ScrollView>
      {Platform.OS === 'ios' && refreshing && (
        <View style={styles.customIndicator}>
          <AnimatedLoading />
        </View>
      )}
    </View>
  );
}

const HomeHeader = (props: any) => {
  const profileData = props.profileData || {};

  return (
    <Container
      className="bg-white"
      style={{
        boxShadow: "0px 2px 4px 0px #0000000D",
      }}
    >
      <HStack className="w-full py-3 gap-2 items-center">
        <TouchableOpacity className="flex-1" onPress={() => router.navigate({ pathname: "/detail-staff", params: { me: 1, username: profileData.UserName } })}>
          <HStack className="flex-1 items-center gap-2">
            <Avatar size="md" className="bg-transparent">
              <AvatarImage
                className="rounded-xl"
                style={{ borderRadius: 12 }}
                source={profileData.Avatar ? {
                  uri: profileData.Avatar,
                } : require('/assets/images/default-avatar.png')}
              />
            </Avatar>
            <VStack className="flex-1">
              <Text className="font-medium text-sm">{profileData.FullName} - {profileData.UserName}</Text>
              <HStack className="items-center">
                {(profileData.RoleIds || []).map((roleId: string, index: number) => <HStack key={index} className="items-center">
                  <Text className="text-primary-0 text-xs">{AllRoleIdMapNames[roleId] || roleId}</Text>
                  {index + 1 < (profileData.RoleIds || []).length && <Dot />}
                </HStack>)}
              </HStack>
            </VStack>
          </HStack>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.navigate("/notifications")}>
          <SvgIcon name="notification" />
          <AlertBadge number={99} offsetX={30} />
        </TouchableOpacity>
      </HStack>
    </Container>
  );
};

const SectionContainer = (
  props: React.PropsWithChildren<{
    title: string;
    icon: string;
  }>
) => {
  const { icon, title, children } = props;

  return (
    <View>
      <Container>
        <View className="w-fit mr-auto">
          <HStack className="gap-2 items-center w-fit bg-white p-3 rounded-tl-xl rounded-tr-xl">
            <SvgIcon
              name={icon}
              color={Colors.default.primary}
              width={24}
              height={24}
            />
            <Text className="text-primary-0 w-fit text-xl font-semibold">
              {title}
            </Text>
          </HStack>
        </View>
      </Container>

      <View className="bg-white py-6">{children}</View>
    </View>
  );
};

const WorkResult = (props: { reloadTrigger: boolean, onRefreshDone: () => void }) => {
  const { reloadTrigger, onRefreshDone } = props;
  const [searchParams, setSearchParams] = useState({
    RoleId: "Salesman",
    FromDate: dayjs().startOf("month").format(DATE_FORMAT),
    ToDate: dayjs().endOf("month").format(DATE_FORMAT),
  });

  const [data, setData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const { show: showToast } = useToast();


  const loadData = () => {
    setIsLoading(true);

    const processedParams = {
      ...searchParams,
      FromDate: formatDate(searchParams.FromDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
      ToDate: formatDate(searchParams.ToDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
    }
    getWorkResult(processedParams).then((data: any) => {
      setData(data.Data);
    }).finally(() => {
      setIsLoading(false);
      onRefreshDone();
    }).catch((error: any) => {
      showToast({ message: error.message });
    });
  }

  useEffect(() => {
    loadData();
  }, [searchParams]);

  useEffect(() => {
    if (reloadTrigger) {
      loadData();
    }
  }, [reloadTrigger]);

  return (
    <SectionContainer title="Kết quả công việc" icon="work">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack className="gap-2">
            <FormDateRange
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className=" flex-1"
              value={
                searchParams.FromDate && searchParams.ToDate
                  ? [searchParams.FromDate, searchParams.ToDate].join(" - ")
                  : null
              }
              onChange={(value) => {
                const [from, to] = value?.split(' - ') || [];
                setSearchParams({ ...searchParams, FromDate: from, ToDate: to })
              }}
            />
            <Button onPress={() => router.navigate("/(private)/(tabs)/jobs")} className="w-2/5" action="secondary">
              <ButtonText>Xem chi tiết</ButtonText>
            </Button>
          </HStack>
          <HStack>
            <TabButton
              onPress={() => setSearchParams({ ...searchParams, RoleId: "Salesman" })}
              active={searchParams.RoleId === "Salesman"}
              text={"Salesman"}
            />
            <TabButton
              onPress={() => setSearchParams({ ...searchParams, RoleId: "Digman" })}
              active={searchParams.RoleId === "Digman"}
              text={"Digman"}
            />
          </HStack>
          {searchParams.RoleId === "Salesman" ? (
            <WorkResultSalesman data={data} />
          ) : (
            <WorkResultDigman data={data} />
          )}
        </VStack>
        {isLoading && <Center className="absolute bottom-0 left-0 right-0 top-0"><AnimatedLoading /></Center>}
      </Container>
    </SectionContainer>
  );
};

const WorkResultSalesman = (props: { data: any }) => {
  const data = props.data || {};
  const missing = (data.KPI || 0) - (data.Actual || 0);
  const successPercent = data.KPI ? (data.Actual || 0) / (data.KPI || 0) * 100 : 0;

  return (
    <VStack className="gap-2">
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          text="KPIs"
          metric={currencyFormat(data.KPI || 0)}
          bgColor="#E8F8F4"
          icon="reportKpi"
        />
        <KpiBadge
          color="#356DF1"
          text="Thực tế"
          metric={currencyFormat(data.Actual || 0)}
          bgColor="#EBF5FF"
          icon="reportReality"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#EF6A85"
          text="Còn thiếu"
          metric={currencyFormat(missing || 0)}
          bgColor="#FFF3FC"
          icon="reportMissing"
        />
        <KpiBadge
          color="#3CC081"
          text="KPIs đạt"
          metric={`${Math.round(successPercent)}%`}
          bgColor="#E8F8F4"
          icon="reportSuccess"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          bgColor="#CCD6DA4D"
          text="Khách thuê"
          metric={data.TenantTotal}
          icon="reportCustomers"
        />
        <KpiBadge
          color="#FF971A"
          bgColor="#FFF7ED"
          text="Cơ hội"
          metric={data.OpportunityTotal}
          icon="reportLead"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          text="Cơ hội thành công"
          metric={data.SuccessOpportunityTotal}
          color="#356DF1"
          bgColor="#EBF5FF"
          icon="reportOpportunity"
        />
        <KpiBadge
          text="Công việc"
          metric={data.JobTotal}
          color="#00597F"
          bgColor="#CCD6DA4D"
          icon="reportWork"
        />
      </HStack>

      <View className="rounded-xl bg-[#CCD6DA] p-4">
        <TouchableOpacity
          onPress={() => router.navigate("/(private)/estimate-com")}
        >
          <HStack className="gap-3 items-center">
            <View
              className="bg-white rounded-full p-4 items-center justify-center"
              style={{ aspectRatio: 1 }}
            >
              <SvgIcon name="wallet" />
            </View>
            <VStack className="flex-1">
              <Text className="text-primary-0 text-xl font-semibold">
                {currencyFormat(data.EstimatedIncome || 0)}
              </Text>
              <Text className="text-xs">Thu nhập tạm tính</Text>
            </VStack>

            <SvgIcon name="info" variant="circleOutline" color="#00597F" />
            <View></View>
          </HStack>
        </TouchableOpacity>
      </View>
    </VStack>
  );
};

const WorkResultDigman = (props: { data: any }) => {
  const data = props.data || {};
  const missing = (data.KPI || 0) - (data.Actual || 0);
  const successPercent = data.KPI ? (data.Actual || 0) / (data.KPI || 0) * 100 : 0;

  return (
    <VStack className="gap-2">
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          text="KPIs"
          metric={numberFormat(data.KPI || 0)}
          bgColor="#E8F8F4"
          icon="reportKpi"
          unitText="toà nhà xuất bản"
        />
        <KpiBadge
          color="#356DF1"
          text="Thực tế"
          metric={numberFormat(data.Actual || 0)}
          bgColor="#EBF5FF"
          icon="reportRoomPublished"
          unitText="toà nhà xuất bản"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#EF6A85"
          text="Còn thiếu"
          metric={numberFormat(missing || 0)}
          bgColor="#FFF3FC"
          unitText="toà nhà xuất bản"
          icon="reportMiss"
        />
        <KpiBadge
          color="#3CC081"
          text="KPIs đạt"
          metric={`${Math.round(successPercent)}%`}
          bgColor="#E8F8F4"
          icon="reportSuccess"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <HStack
          className="py-3 pr-3 flex-1 rounded-lg items-center"
          style={{
            backgroundColor: "#E8F8F4",
          }}
        >
          <VStack
            className="flex-1 gap-1 border-l-2 pl-3"
            style={{
              borderLeftColor: "#2AC6C5",
            }}
          >
            <Text className="text-xs">{numberFormat(data.OwnerTotal || 0)} chủ toà nhà, chủ đầu tư</Text>
            <Text className="text-xs">{numberFormat(data.ManagementTotal || 0)} quản lý</Text>
            <Text className="font-medium" style={{ color: "#2AC6C5" }}>
              {numberFormat((data.ManagementTotal || 0) + (data.OwnerTotal || 0))}
            </Text>
          </VStack>
          <VStack
            className="rounded-xl items-center justify-center p-2"
            style={{ backgroundColor: "#0000000D", aspectRatio: 1 }}
          >
            <View style={{ width: 32, height: 32 }}>
              <SvgIcon
                name={"reportHostGreen"}
                width={"100%"}
                height={"100%"}
              />
            </View>
          </VStack>
        </HStack>
        <KpiBadge
          color="#00597F"
          bgColor="#CCD6DA4D"
          text="Toà nhà đã đăng"
          metric={numberFormat(data.BuildingTotal || 0)}
          icon="reportBuildingPosted"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          text="Phòng đã đăng"
          metric={numberFormat(data.ApartmentTotal || 0)}
          color="#356DF1"
          bgColor="#EBF5FF"
          icon="reportRoomPosted"
        />
        <KpiBadge
          text="Công việc"
          metric={numberFormat(data.JobTotal || 0)}
          color="#00597F"
          bgColor="#CCD6DA4D"
          icon="reportWork"
        />
      </HStack>

      <View className="rounded-xl bg-[#CCD6DA] p-4">
        <HStack className="gap-3 items-center">
          <View
            className="bg-white rounded-full p-4 items-center justify-center"
            style={{ aspectRatio: 1 }}
          >
            <SvgIcon name="wallet" />
          </View>
          <VStack className="flex-1">
            <Text className="text-primary-0 text-xl font-semibold">
              {currencyFormat(data.EstimatedIncome || 0)}
            </Text>
            <Text className="text-xs">Thu nhập tạm tính</Text>
          </VStack>
          <TouchableOpacity
            onPress={() => router.navigate("/(private)/estimate-com")}
          >
            <SvgIcon name="info" variant="circleOutline" color="#00597F" />
          </TouchableOpacity>
          <View></View>
        </HStack>
      </View>
    </VStack>
  );
};

const RankTable = (props: { reloadTrigger: boolean, onRefreshDone: () => void }) => {
  const { reloadTrigger, onRefreshDone } = props;
  const [tabActive, setTabActive] = useState("salesman");
  const { show: showToast } = useToast();

  const [searchParams, setSearchParams] = useState({
    RoleId: tabActive === "salesman" ? "Salesman" : "Digman",
    FromDate: dayjs().startOf("month").format(DATE_FORMAT),
    ToDate: dayjs().endOf("month").format(DATE_FORMAT),
  });

  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    const processedParams = {
      RoleId: tabActive === "salesman" ? "Salesman" : "Digman",
      FromDate: formatDate(searchParams.FromDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
      ToDate: formatDate(searchParams.ToDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
    }
    getRankings(processedParams).then((data: any) => {
      setData(data.Data);
    }).catch((error: any) => {
      showToast({ message: error.message });
      setData([]);
    }).finally(() => {
      setLoading(false);
      onRefreshDone();
    });
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    load();
  }, [searchParams, tabActive]);

  useEffect(() => {
    if (reloadTrigger) {
      load();
    }
  }, [reloadTrigger]);

  // Transform rankings data
  const rankingsData = useMemo(() => {
    if (!data.Rankings) {
      return [];
    }

    const { Rankings, UserRanking, UserIndex } = data;
    const result: any[] = [];
    const currentUserName = UserRanking?.UserName;

    // Format address helper
    const formatAddress = (item: any) => {
      const parts = [];
      if (item.OfficeName) parts.push(item.OfficeName);
      if (item.TeamName) parts.push(item.TeamName);
      return parts.join(" / ");
    };

    const valueText = (item: any) => {
      return tabActive === "salesman" ? currencyFormat(item.AmountTotal) : `${numberFormat(item.BuildingTotal)} toà nhà`;
    };

    let userAdded = false;

    // Transform rankings (top 6)
    Rankings.forEach((item: any, index: number) => {
      const isCurrentUser = !!currentUserName && item.UserName === currentUserName;
      result.push({
        rank: index + 1,
        name: item.FullName,
        address: formatAddress(item),
        value: valueText(item),
        ...(isCurrentUser && { myrank: true }),
      });
      if (isCurrentUser) {
        userAdded = true;
      }
    });

    // If user is not in Rankings, add UserRanking
    if (!userAdded && UserRanking) {
      // If user is in top 7 or less, show top 7 (6 from Rankings + 1 UserRanking)
      if (UserIndex <= 7) {
        result.push({
          myrank: true,
          rank: UserIndex,
          name: UserRanking.FullName,
          address: formatAddress(UserRanking),
          value: valueText(UserRanking),
        });
      } else {
        // User is beyond top 7, add "..." separator
        result.push({
          rank: 0,
          name: "...",
          address: "...",
          value: "...",
        });
        // Add user ranking
        result.push({
          myrank: true,
          rank: UserIndex,
          name: UserRanking.FullName,
          address: formatAddress(UserRanking),
          value: valueText(UserRanking),
        });
      }
    }

    return result;
  }, [data, tabActive]);


  return (
    <SectionContainer title="Bảng xếp hạng" icon="award">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack>
            <FormDateRange
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className=" flex-1"
              value={
                searchParams.FromDate && searchParams.ToDate
                  ? [searchParams.FromDate, searchParams.ToDate].join(" - ")
                  : null
              }
              onChange={(value) => {
                const [from, to] = value?.split(' - ') || [];
                setSearchParams({ ...searchParams, FromDate: from, ToDate: to })
              }}
            />
            <View className="w-[30%]" />
          </HStack>
          <HStack>
            <TabButton
              onPress={() => setTabActive("salesman")}
              active={tabActive === "salesman"}
              text={"Salesman"}
            />
            <TabButton
              onPress={() => setTabActive("digman")}
              active={tabActive === "digman"}
              text={"Digman"}
            />
          </HStack>

          <HStack className="gap-2">
            <SvgIcon name="rank" color={Colors.default.primary} />
            <Text>
              <Text className="text-primary-0">
                Bạn đang đứng ở vị trí thứ&nbsp;
              </Text>
              <Text className="text-primary-0 font-medium">
                {data.UserIndex || 0}/{data.Total || 0}&nbsp;
              </Text>
              <Text className="text-primary-0">
                {tabActive === "salesman" ? "Salesman" : "Digman"}
              </Text>
            </Text>
          </HStack>

          <FlatList
            data={rankingsData}
            scrollEnabled={false}
            renderItem={({ item, index }) => {
              const textClass = item.myrank ? "text-white" : "text-primary-0";
              const bgColor = item.myrank
                ? "#2AC6C5"
                : item.rank % 2 == 1
                  ? "#F8F5F1"
                  : "transparent";
              return (
                <HStack
                  className="items-center flex-1"
                  style={{
                    backgroundColor: bgColor,
                  }}
                >
                  <View className="px-1 w-8 items-center">
                    {item.rank == 1 && <SvgIcon name="top1" />}
                    {item.rank == 2 && <SvgIcon name="top2" />}
                    {item.rank == 3 && <SvgIcon name="top3" />}
                    {item.rank == 0 && (
                      <Text className={`text-xs ${textClass}`}>...</Text>
                    )}
                    {item.rank >= 4 && (
                      <Text className={`text-xs ${textClass}`}>
                        {item.rank}
                      </Text>
                    )}
                  </View>
                  <Text className={`text-xs ${textClass} px-2 py-3 w-[35%]`}>
                    {item.name}
                  </Text>
                  <Text
                    className={`text-xs ${textClass} px-2 py-3 w-[35%]`}
                    numberOfLines={1}
                    ellipsizeMode={"tail"}
                  >
                    {item.address}
                  </Text>
                  <Text className={`text-xs ${textClass} text-right px-2  py-3 flex-1`}>
                    {item.value}
                  </Text>
                </HStack>
              );
            }}
          />
        </VStack>
        {loading && <Center className="absolute bottom-0 left-0 right-0 top-0"><AnimatedLoading /></Center>}
      </Container>
    </SectionContainer>
  );
};

const KpiBadge = (props: {
  text: string;
  metric: string | number | undefined;
  color: string;
  bgColor: string;
  icon?: string;
  unitText?: string;
}) => {
  const { text, metric, color, bgColor, icon, unitText } = props;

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
        {!!unitText?.length && <Text className="text-xs">{unitText}</Text>}
      </VStack>
      {!!icon?.length && (
        <VStack
          className="rounded-xl items-center justify-center p-2"
          style={{ backgroundColor: "#0000000D", aspectRatio: 1 }}
        >
          <View style={{ width: 32, height: 32 }}>
            <SvgIcon name={icon} width={"100%"} height={"100%"} />
          </View>
        </VStack>
      )}
    </HStack>
  );
};

const TabButton = (props: {
  text: string;
  active: boolean;
  onPress: () => void;
}) => {
  const { active, text, onPress } = props;

  return (
    <TouchableOpacity
      style={{
        backgroundColor: active ? "#00597F" : "white",
        boxShadow: active ? "0px 2px 8px 0px #00597F4D" : "none",
      }}
      className={`px-4 py-3  rounded-xl`}
      onPress={onPress}
    >
      <Text style={{ color: active ? "white" : "#96969E" }}>{text}</Text>
    </TouchableOpacity>
  );
};

const Dot = () => {
  return (
    <View
      style={{ width: 4, height: 4 }}
      className="bg-primary-0 rounded-full mx-1"
    />
  );
};

const ImportUserList = (props: { reloadTrigger: boolean, onRefreshDone: () => void }) => {
  const { reloadTrigger, onRefreshDone } = props;

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getImportUsers().then((data: any) => {
      setData(data.Data);
    }).catch((error: any) => {
      setData([]);
    }).finally(() => {
      setLoading(false);
      onRefreshDone();
    });
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (reloadTrigger) {
      load();
    }
  }, [reloadTrigger]);

  return (
    <View>
      <ListItems
        emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
        data={data}
        itemRenderer={ImportUserItem}
        loadMore
        itemProps={{}}
        onPressLoadMore={() => router.navigate('/more/import-user')}
        header={
          <HStack className="items-center gap-2">
            <SvgIcon
              name="twoUser"
              width={24}
              height={24}
              color={Colors.default.primary}
            />
            <Text className="w-fit text-primary text-xl font-semibold items-center">
              Người dùng từ Phongtot.com
            </Text>
          </HStack>
        }
      />
      {loading && <Center className="absolute bottom-0 left-0 right-0 top-0"><AnimatedLoading /></Center>}
    </View>
  );
};

const ReminderList = (props: { reloadTrigger: boolean, onRefreshDone: () => void }) => {
  const { reloadTrigger, onRefreshDone } = props;

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = () => {
    setLoading(true);
    getReminders().then((data: any) => {
      setData(data.Data);
    }).catch((error: any) => {
      setData([]);
    }).finally(() => {
      setLoading(false);
      onRefreshDone();
    });
  }

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (reloadTrigger) {
      load();
    }
  }, [reloadTrigger]);

  return (
    <ListItems
      emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
      data={data}
      itemRenderer={JobItem}
      itemProps={{}}
      loadMore
      onPressLoadMore={() => router.navigate("/more/reminder-list")}
      header={
        <HStack className="items-center gap-2">
          <SvgIcon
            name="reminderFilled"
            width={24}
            height={24}
            color={Colors.default.primary}
          />
          <Text className="w-fit text-primary text-xl font-semibold items-center">
            Nhắc lịch
          </Text>
        </HStack>
      }
    />
  );
};

const GroupResult = (props: { reloadTrigger: boolean, onRefreshDone: () => void }) => {
  const { reloadTrigger, onRefreshDone } = props;
  const [searchParams, setSearchParams] = useState({
    GroupId: "",
    FromDate: dayjs().startOf("month").format(DATE_FORMAT),
    ToDate: dayjs().endOf("month").format(DATE_FORMAT),
  });

  const [data, setData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const { show: showToast } = useToast();
  const [groupOptionData, setGroupOptionData] = useState<any>({ loading: false });

  useEffect(() => {
    setGroupOptionData({ loading: true });
    loadAllData({ params: {}, fetchHandler: getGroups, listKey: 'lstGroup' }).then((data: any[]) => {
      setGroupOptionData({ options: data.map((item) => ({ name: item.Name, value: item.Id })), loading: false });
    }).catch(err => {
      setGroupOptionData({ loadError: err.message, loading: false });
    })

  }, [searchParams.GroupId])

  const loadData = () => {
    setIsLoading(true);

    const processedParams = {
      ...searchParams,
      FromDate: formatDate(searchParams.FromDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
      ToDate: formatDate(searchParams.ToDate, {
        valueFormat: DATE_FORMAT,
        outputFormat: UPDATE_DATE_FORMAT,
      }),
    }
    getGroupResult(processedParams).then((data: any) => {
      setData(data.Data);
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setIsLoading(false);
      onRefreshDone();
    });
  };

  useEffect(() => {
    loadData();
  }, [searchParams]);

  useEffect(() => {
    if (reloadTrigger) {
      loadData();
    }
  }, [reloadTrigger]);

  const missing = (data.SalesmanKPI || 0) - (data.SalesmanActual || 0);
  const successPercent = data.SalesmanKPI ? (data.SalesmanActual || 0) / (data.SalesmanKPI || 0) * 100 : 0;
  const digmanMissing = (data.DigmanKPI || 0) - (data.DigmanActual || 0);
  const digmanSuccessPercent = data.DigmanKPI ? (data.DigmanActual || 0) / (data.DigmanKPI || 0) * 100 : 0;

  return (
    <SectionContainer title="Kết quả nhóm" icon="groupFilled">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack className="w-full gap-2">
            <KpiBadge
              color="#00597F"
              text="Văn phòng"
              metric={numberFormat(data.OfficeTotal || 0)}
              bgColor="#CCD6DA4D"
            />
            <KpiBadge
              color="#00597F"
              text="Nhóm"
              metric={numberFormat(data.TeamTotal || 0)}
              bgColor="#CCD6DA4D"
            />
            <KpiBadge
              color="#00597F"
              text="Nhân viên"
              metric={numberFormat(data.EmployeeTotal || 0)}
              bgColor="#CCD6DA4D"
            />
          </HStack>
          <HStack className="gap-2">
            <FormDateRange
              value={
                searchParams.FromDate && searchParams.ToDate
                  ? [searchParams.FromDate, searchParams.ToDate].join(" - ")
                  : null
              }
              onChange={(value) => {
                const [from, to] = value?.split(' - ') || [];
                setSearchParams({ ...searchParams, FromDate: from, ToDate: to })
              }}
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className="flex-1"
            />
            <FormSelect
              selections={groupOptionData.options}
              loading={groupOptionData.loading}
              loadError={groupOptionData.loadError}
              value={searchParams.GroupId}
              isRequired
              className="w-[40%]"
              clearable
              inputBackgroundColor="#F0F0F1"
              placeholder="Chọn nhóm"
              onChange={(value) => {
                setSearchParams({ ...searchParams, GroupId: value?.value })
              }}
            />
          </HStack>
          <VStack className="gap-2">
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#2AC6C5"
                text="KPIs"
                metric={currencyFormat(data.SalesmanKPI || 0)}
                bgColor="#E8F8F4"
                icon="reportKpi"
              />
              <KpiBadge
                color="#356DF1"
                text="Thực tế"
                metric={currencyFormat(data.SalesmanActual || 0)}
                bgColor="#EBF5FF"
                icon="reportReality"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#EF6A85"
                text="Còn thiếu"
                metric={currencyFormat(missing || 0)}
                bgColor="#FFF3FC"
                icon="reportMissing"
              />
              <KpiBadge
                color="#3CC081"
                text="KPIs đạt"
                metric={`${Math.round(successPercent)}%`}
                bgColor="#E8F8F4"
                icon="reportSuccess"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#2AC6C5"
                text="KPIs"
                metric={numberFormat(data.DigmanKPI || 0)}
                bgColor="#E8F8F4"
                icon="reportKpi"
                unitText="toà nhà xuất bản"
              />
              <KpiBadge
                color="#356DF1"
                text="Thực tế"
                metric={numberFormat(data.DigmanActual || 0)}
                bgColor="#EBF5FF"
                icon="reportRoomPublished"
                unitText="toà nhà xuất bản"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#EF6A85"
                text="Còn thiếu"
                metric={numberFormat(digmanMissing || 0)}
                bgColor="#FFF3FC"
                icon="reportMiss"
                unitText="toà nhà xuất bản"
              />
              <KpiBadge
                color="#3CC081"
                text="KPIs đạt"
                metric={`${Math.round(digmanSuccessPercent)}%`}
                bgColor="#E8F8F4"
                icon="reportSuccess"
              />
            </HStack>
          </VStack>
        </VStack>
        {isLoading && <Center className="absolute bottom-0 left-0 right-0 top-0"><AnimatedLoading /></Center>}
      </Container>
    </SectionContainer>
  );
};

const EstCom = () => {
  return (
    <SectionContainer title="Thu nhập tạm tính" icon="wallet">
      <Container className="w-full">
        <VStack className="gap-5">
          <View className="rounded-xl bg-[#CCD6DA] p-4">
            <HStack className="gap-3 items-center">
              <View
                className="bg-white rounded-full p-4 items-center justify-center"
                style={{ aspectRatio: 1 }}
              >
                <SvgIcon name="wallet" />
              </View>
              <VStack className="flex-1">
                <Text className="text-primary-0 text-xl font-semibold">
                  20.849.000đ
                </Text>
                <Text className="text-xs">Thu nhập tạm tính</Text>
              </VStack>
              <TouchableOpacity
                onPress={() => router.navigate("/(private)/estimate-com")}
              >
                <SvgIcon name="info" variant="circleOutline" color="#00597F" />
              </TouchableOpacity>
              <View></View>
            </HStack>
          </View>
        </VStack>
      </Container>
    </SectionContainer>
  );
};
