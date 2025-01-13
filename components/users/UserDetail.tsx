import { SectionList, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import Container from "../commons/Container";
import {
  Badge,
  BadgeText,
  Box,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { Image } from "expo-image";
import { UserLevels, UserStatuses } from "@/constants/user";
import { copyToClipboard } from "@/utils";
import { useState } from "react";
import FormSelect from "../FormSelect";
import CustomSelect from "../commons/CustomSelect";
import { XDivider, YDivider } from "../Divider";
import ListItems from "../ListItems";

export default function () {
  const [activeTab, setActiveTab] = useState("tacDong");

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack>
          <Container className="flex-1">
            <View
              className="px-3 py-6 bg-white rounded-xl w-full"
              style={{
                boxShadow: "0px 16px 16px 0px #32324714",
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
                  <Text className="text-primary-0 font-medium">Thuỳ Linh</Text>
                  <TouchableOpacity>
                    <SvgIcon name="edit" color={Colors.default.primary} />
                  </TouchableOpacity>
                </VStack>
                <YDivider />
                <VStack className="w-3/5 gap-3">
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Vai trò
                    </Text>
                    <Text className=" text-sm px-2 py-1 bg-primary-0 rounded-lg text-white">
                      Chủ nhà
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Số điện thoại
                    </Text>
                    <HStack className="flex-1 gap-2 items-center justify-between">
                      <Text className=" text-sm text-secondary-0 font-medium underline">
                        0981234666
                      </Text>
                      <TouchableOpacity
                        onPress={() => copyToClipboard("0981234666")}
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
                      className=" text-sm font-medium"
                      style={{ color: UserLevels.quanTam.color }}
                    >
                      Quan tâm
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Trạng thái
                    </Text>
                    <Text
                      className=" text-sm font-medium"
                      style={{ color: UserStatuses.daLienHe.color }}
                    >
                      Đã liên hệ
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Nhân viên
                    </Text>
                    <HStack className="gap-1">
                      <Text className=" text-sm">trangvm</Text>
                      <TouchableOpacity>
                        <SvgIcon name="logout" color={Colors.default.primary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                </VStack>
              </HStack>
            </View>
          </Container>

          <VStack className="w-full max-w-[840px] mx-auto px-4 py-6 bg-white">
            <Tabs
              activeTab={activeTab}
              onChangeTab={(tab) => setActiveTab(tab)}
            />
            <VStack className="py-6 w-full gap-6">
              <HStack>
                <SvgIcon name="react" color={Colors.default.primary} />
                <Text className="text-lg text-primary-0 font-semibold">
                  Tác động
                </Text>
              </HStack>
              <HStack className="flex-1 items-center gap-2">
                <SvgIcon name="filter" color={Colors.default.primary} />
                <FormSelect className="flex-1" placeholder="Loại tác động" />
                <FormSelect className="flex-1" placeholder="Nhân viên" />
              </HStack>
              <SectionList
                ItemSeparatorComponent={({ highlighted }) => (
                  <View className="w-full h-3 bg-white" />
                )}
                scrollEnabled={false}
                sections={data}
                renderItem={({ section, item, index, separators }) => (
                  <ReminderItem item={item} section={section} />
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
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const data: any = [
  {
    title: "Tháng 11/2024",
    data: [
      {
        type: "khaoSatPhong",
        buildingName: "AT Cozy House Bình Thạnh",
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        checkin: "Số 12, đường Nguyễn Kế Bính, Phường 2, Quận 3, Hồ Chí Minh ",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "goiDien",
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "nhanTin",
        content: "Tư vấn quyền lợi hợp tác",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        content: "Chuyển trạng thái khách hàng",
        from: "daLienHe",
        to: "dangXemXet",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
    ],
  },
  {
    title: "Tháng 10/2024",
    data: [
      {
        type: "nhacLich",
        jobType: "nhanTin",
        content: "Tư vấn khách hàng",
        deadline: "18/01/2025 10:00",
        detail: {
          status: "daXuLy",
          staff: "trangvm",
        },

        createdAt: "18/01/2025 10:00",
      },
      {
        type: "ghiChu",
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "coHoi",
        code: "CH000102",
        level: "tiemNang",
        value: "5.500.000đ",
        estimatedDate: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        content: "Nhận người dùng",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
    ],
  },
];

const itemSchema: any = {
  khaoSatPhong: {
    name: "Khảo sát phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["buildingName", "content", "images", "checkin"],
  },
  goiDien: {
    name: "Gọi điện",
    icon: "jobBold",
    action: "edit",
    fields: ["content", "images"],
  },
  nhanTin: {
    name: "Nhắn tin",
    icon: "jobBold",
    action: "edit",
    fields: ["content", "images"],
  },
  thayDoiThongTin: {
    name: "Thay đổi thông tin",
    icon: "react",
    action: "view",
    fields: ["content", "detail"],
  },
  nhacLich: {
    name: "Nhắc lịch",
    icon: "reminderBold",
    action: "edit",
    fields: ["jobType", "content", "deadline", "status"],
  },
  ghiChu: {
    name: "Ghi chú",
    icon: "jobBold",
    action: "edit",
    fields: ["content", "images"],
  },
  coHoi: {
    name: "Cơ hội",
    icon: "starBold",
    action: "edit",
    fields: ["code", "levelStar", "valueStar", "estimatedTimeStar"],
  },
};

const attributeNameMap: any = {
  code: {
    name: "Mã cơ hội",
  },
  levelStar: { name: "Giai đoạn cơ hội" },
  valueStar: { name: "Giá trị cơ hội" },
  estimatedTimeStar: { name: "Ngày thu tiền dự kiến" },
  content: { name: "Nội dung" },
  images: { name: "Hình ảnh" },
  jobType: { name: "Loại công việc" },
  deadline: { name: "Hạn hoàn thành" },
  status: { name: "Trạng thái xử lý" },
  detail: { name: "Chi tiết" },
  buildingName: { name: "Toà nhà" },
  checkin: { name: "Check-in" },
};

const AttributeRow = (props: { code: string; data: any; type?: string }) => {
  const { code, data, type } = props;

  if (code === "images") return <></>;
  if (code === "levelStar") return <></>;
  if (code === "status") return <></>;
  if (code === "checkin") return <></>;

  return (
    <HStack className="gap-3">
      <Text className="w-1/3 text-text-extra text-sm">
        {attributeNameMap[code]?.name}
      </Text>
      <Text className="flex-1 text-sm">{data[code]}</Text>
    </HStack>
  );
};

const ReminderItem = (props: any) => {
  const item = props.item;
  const schema = itemSchema[item.type];

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <SvgIcon
              name={schema.icon}
              width={20}
              height={20}
              color={Colors.default.primary}
            />
            <Text className="text-primary-0 font-medium flex-1">
              {schema.name}
            </Text>

            <TouchableOpacity>
              <SvgIcon
                name="edit"
                color={Colors.default.primary}
                // onPress={() => router.navigate("/(private)/new-reminder")}
              />
            </TouchableOpacity>
          </HStack>
          {schema.fields.map((field: string) => (
            <AttributeRow code={field} data={item} />
          ))}

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <HStack className="gap-1 flex-1">
              <Text className="w-fit text-sm">trangvm</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
          </HStack>
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">22/11/2024 08:00</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};

const Tabs = (props: {
  activeTab: string;
  onChangeTab: (name: string) => void;
}) => {
  const { onChangeTab, activeTab } = props;
  return (
    <VStack className="flex-1 gap-2">
      <HStack className="justify-between gap-2">
        <TabItem
          name="Tác động"
          count={90}
          active={activeTab === "tacDong"}
          onPress={() => onChangeTab("tacDong")}
        />
        <TabItem
          name="Công việc"
          count={90}
          active={activeTab === "congViec"}
          onPress={() => onChangeTab("congViec")}
        />
        <TabItem
          name="Nhắc lịch"
          count={90}
          active={activeTab === "nhacLich"}
          onPress={() => onChangeTab("nhacLich")}
        />
      </HStack>
      <HStack className="justify-between gap-2">
        <TabItem
          name="Cơ hội"
          count={90}
          active={activeTab === "coHoi"}
          onPress={() => onChangeTab("coHoi")}
        />
        <TabItem
          name="Toà nhà"
          count={90}
          active={activeTab === "toaNha"}
          onPress={() => onChangeTab("toaNha")}
        />
        <TabItem
          name="Thông tin"
          active={activeTab === "thongTin"}
          onPress={() => onChangeTab("thongTin")}
        />
      </HStack>
    </VStack>
  );
};

const TabItem = (props: {
  name: string;
  count?: number;
  active: boolean;
  onPress: () => void;
}) => {
  const { active, onPress } = props;

  return (
    <TouchableOpacity className="flex-1" onPress={onPress}>
      <HStack
        className="rounded-lg border py-5 justify-center items-center gap-1"
        style={{
          borderColor: active
            ? Colors.default.primary
            : Colors.default.textExtra,
          backgroundColor: active ? "#E7EDEF" : "white",
        }}
      >
        <Text
          style={{
            color: active ? Colors.default.primary : Colors.default.textExtra,
          }}
          className="text-sm font-medium"
        >
          {props.name}
        </Text>
        {props.count && (
          <Badge
            className="self-end bg-red-600 rounded-full"
            variant="solid"
            style={{
              paddingTop: 1,
              paddingBottom: 1,
              paddingLeft: 5,
              paddingRight: 5,
              backgroundColor: active ? Colors.default.error : "#EF6A85",
            }}
          >
            <BadgeText className="text-white text-sm">{props.count}</BadgeText>
          </Badge>
        )}
      </HStack>
    </TouchableOpacity>
  );
};
