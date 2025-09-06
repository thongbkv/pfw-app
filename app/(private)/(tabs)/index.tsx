import { userImportData } from "@/api/sampleData";
import Container from "@/components/commons/Container";
import LoadingScreen from "@/components/commons/LoadingScreen";
import SafeContainer from "@/components/commons/SafeContainer";
import FormDateRange from "@/components/FormDateRange";
import FormSelect from "@/components/FormSelect";
import ListItems from "@/components/ListItems";
import { ReminderItem } from "@/components/reminders/ReminderList";
import {
  Avatar,
  AvatarImage,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "@/components/ui";
import AlertBadge from "@/components/ui/alert-badge";
import { ImportUserItem } from "@/components/users/ImportUser";
import { Colors } from "@/constants/Colors";
import { groupOptions } from "@/constants/kpi";
import { StaffRoles, StaffRolesIdMap } from "@/constants/staff";
import { AllRoleIdMapNames, UserRoleIdMap } from "@/constants/user";
import { useAppContext } from "@/lib/app/Provider";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function () {
  const insets = useSafeAreaInsets();
  const { profileData, isLoading } = useAppContext();

  return (
    <View>
      <View
        style={{ height: insets.top, width: "100%" }}
        className="bg-white"
      />
      <ScrollView stickyHeaderIndices={[1]} stickyHeaderHiddenOnScroll>
        <LoadingScreen show={isLoading}/>
        <HomeHeader profileData={profileData}/>
        <VStack
          className="mt-6 gap-6"
          style={{
            paddingBottom: Platform.OS === "ios" ? insets.bottom + 70 : 70,
          }}
        >
          <WorkResult />
          <GroupResult />
          <RankTable />
          <ImportUserList />
          <ReminderList />
          <EstCom />
        </VStack>
      </ScrollView>
    </View>
  );
}

const HomeHeader = (props: any) => {
  const profileData = props.profileData || {};
  console.log(profileData);
  return (
    <Container
      className="bg-white"
      style={{
        boxShadow: "0px 2px 4px 0px #0000000D",
      }}
    >
      <HStack className="w-full py-3 gap-2 items-center">
        <TouchableOpacity className="flex-1" onPress={() => router.navigate({pathname: "/detail-staff", params: {me: 1, username: profileData.UserName}})}>
          <HStack className="flex-1 items-center gap-2">
            <Avatar size="md" className="bg-transparent">
              <AvatarImage
                className="rounded-xl"
                borderRadius={12}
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

const WorkResult = () => {
  const [tabActive, setTabActive] = useState("salesman");

  return (
    <SectionContainer title="Kết quả công việc" icon="work">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack className="gap-2">
            <FormDateRange
              value={"01/12/2024 - 31/12/2024"}
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className=" flex-1"
            />
            <Button onPress={() => {}} className="w-2/5" action="secondary">
              <ButtonText>Xem chi tiết</ButtonText>
            </Button>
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
          {tabActive === "salesman" ? (
            <WorkResultSalesman />
          ) : (
            <WorkResultDigman />
          )}
        </VStack>
      </Container>
    </SectionContainer>
  );
};

const WorkResultSalesman = () => {
  return (
    <VStack className="gap-2">
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          text="KPIs"
          metric="12.000.000đ"
          bgColor="#E8F8F4"
          icon="reportKpi"
        />
        <KpiBadge
          color="#356DF1"
          text="Thực tế"
          metric="10.000.000đ"
          bgColor="#EBF5FF"
          icon="reportReality"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#EF6A85"
          text="Còn thiếu"
          metric="2.000.000đ"
          bgColor="#FFF3FC"
          icon="reportMissing"
        />
        <KpiBadge
          color="#3CC081"
          text="KPIs đạt"
          metric="80%"
          bgColor="#E8F8F4"
          icon="reportSuccess"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          bgColor="#CCD6DA4D"
          text="Khách thuê"
          metric="50"
          icon="reportCustomers"
        />
        <KpiBadge
          color="#FF971A"
          bgColor="#FFF7ED"
          text="Cơ hội"
          metric="60"
          icon="reportLead"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          text="Cơ hội thành công"
          metric="50"
          color="#356DF1"
          bgColor="#EBF5FF"
          icon="reportOpportunity"
        />
        <KpiBadge
          text="Công việc"
          metric="60"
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
                20.849.000đ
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

const WorkResultDigman = () => {
  return (
    <VStack className="gap-2">
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#2AC6C5"
          text="KPIs"
          metric="400"
          bgColor="#E8F8F4"
          icon="reportKpi"
          unitText="phòng xuất bản"
        />
        <KpiBadge
          color="#356DF1"
          text="Thực tế"
          metric="300"
          bgColor="#EBF5FF"
          icon="reportRoomPublished"
          unitText="phòng xuất bản"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          color="#EF6A85"
          text="Còn thiếu"
          metric="100"
          bgColor="#FFF3FC"
          unitText="phòng xuất bản"
          icon="reportMiss"
        />
        <KpiBadge
          color="#3CC081"
          text="KPIs đạt"
          metric="80%"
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
            <Text className="text-xs">20 chủ toà nhà</Text>
            <Text className="text-xs">10 chủ đầu tư</Text>
            <Text className="font-medium" style={{ color: "#2AC6C5" }}>
              30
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
          metric="60"
          icon="reportBuildingPosted"
        />
      </HStack>
      <HStack className="w-full gap-2">
        <KpiBadge
          text="Phòng đã đăng"
          metric="50"
          color="#356DF1"
          bgColor="#EBF5FF"
          icon="reportRoomPosted"
        />
        <KpiBadge
          text="Công việc"
          metric="60"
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
  );
};

const RankTable = () => {
  const data = [
    {
      rank: 1,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 2,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 3,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 4,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 5,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 6,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
    {
      rank: 0,
      name: "...",
      address: "...",
      value: "...",
    },
    {
      myrank: true,
      rank: 15,
      name: "Nguyễn Đức Anh",
      address: "Ngân Hà / Bình Thạnh / Q7",
      value: "15.000.000đ",
    },
  ];
  const [tabActive, setTabActive] = useState("salesman");

  return (
    <SectionContainer title="Bảng xếp hạng" icon="award">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack>
            <FormDateRange
              value={"01/12/2024 - 31/12/2024"}
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className="flex-1"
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
              <Text className="text-primary-0 font-medium">15/50&nbsp;</Text>
              <Text className="text-primary-0">
                {tabActive === "salesman" ? "Salesman" : "Digman"}
              </Text>
            </Text>
          </HStack>

          <FlatList
            data={data}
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
                  className="items-center"
                  style={{
                    backgroundColor: bgColor,
                  }}
                >
                  <View className="px-1 w-6 items-center">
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
                  <Text className={`text-xs ${textClass} px-2 py-3 flex-1`}>
                    {item.name}
                  </Text>
                  <Text
                    className={`text-xs ${textClass} px-2 py-3 flex-1`}
                    numberOfLines={1}
                    ellipsizeMode={"tail"}
                  >
                    {item.address}
                  </Text>
                  <Text className={`text-xs ${textClass} px-2 py-3`}>
                    {item.value}
                  </Text>
                </HStack>
              );
            }}
          />
        </VStack>
      </Container>
    </SectionContainer>
  );
};

const KpiBadge = (props: {
  text: string;
  metric: string;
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

const ImportUserList = () => {
  return (
    <ListItems
      emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
      data={[userImportData[1], userImportData[2]]}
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
  );
};

const ReminderList = () => {
  return (
    <ListItems
      emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
      data={[{}, {}]}
      itemRenderer={ReminderItem}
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

const GroupResult = () => {
  return (
    <SectionContainer title="Kết quả nhóm" icon="groupFilled">
      <Container className="w-full">
        <VStack className="gap-5">
          <HStack className="w-full gap-2">
            <KpiBadge
              color="#00597F"
              text="Văn phòng"
              metric="3"
              bgColor="#CCD6DA4D"
            />
            <KpiBadge
              color="#00597F"
              text="Nhóm"
              metric="15"
              bgColor="#CCD6DA4D"
            />
            <KpiBadge
              color="#00597F"
              text="Nhân viên"
              metric="10"
              bgColor="#CCD6DA4D"
            />
          </HStack>
          <HStack className="gap-2">
            <FormDateRange
              value={"01/12/2024 - 31/12/2024"}
              activeContainerClassName={"border-0"}
              bgColor="#F0F0F1"
              className="flex-1"
            />
            <FormSelect
              selections={groupOptions}
              isRequired
              className="w-[40%]"
              clearable
              inputBackgroundColor="#F0F0F1"
              placeholder="Chọn nhóm"
            />
          </HStack>
          <VStack className="gap-2">
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#2AC6C5"
                text="KPIs"
                metric="12.000.000đ"
                bgColor="#E8F8F4"
                icon="reportKpi"
              />
              <KpiBadge
                color="#356DF1"
                text="Thực tế"
                metric="10.000.000đ"
                bgColor="#EBF5FF"
                icon="reportReality"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#EF6A85"
                text="Còn thiếu"
                metric="2.000.000đ"
                bgColor="#FFF3FC"
                icon="reportMissing"
              />
              <KpiBadge
                color="#3CC081"
                text="KPIs đạt"
                metric="80%"
                bgColor="#E8F8F4"
                icon="reportSuccess"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                color="#2AC6C5"
                bgColor="#CCD6DA4D"
                text="Khách thuê"
                metric="50"
                icon="reportCustomers"
              />
              <KpiBadge
                color="#FF971A"
                bgColor="#FFF7ED"
                text="Cơ hội"
                metric="60"
                icon="reportLead"
              />
            </HStack>
            <HStack className="w-full gap-2">
              <KpiBadge
                text="Cơ hội thành công"
                metric="50"
                color="#356DF1"
                bgColor="#EBF5FF"
                icon="reportOpportunity"
              />
              <KpiBadge
                text="Công việc"
                metric="60"
                color="#00597F"
                bgColor="#CCD6DA4D"
                icon="reportWork"
              />
            </HStack>
          </VStack>
        </VStack>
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
