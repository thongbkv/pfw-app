import { mediaData, reactData, staffs, users } from "@/api/sampleData";
import UserNavigate from "@/components/commons/UserNavigate";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { StatusSelect } from "@/components/reminders/ReminderList";
import { HStack, SvgIcon, VStack, Text, Box } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import { opportunityLevels } from "@/constants/opportunity";
import { UserRoles, UserStatuses } from "@/constants/user";
import { router } from "expo-router";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";

export const ReactTab = (props: {type: string}) => {
  const [openCarousel, setOpenCarousel] = useState<any>(null);
  const { type } = props;

  return (
    <VStack className="w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="react" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Tác động</Text>
      </HStack>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect className="flex-1" placeholder="Loại tác động" />
        <FormSelect
          selections={(type === 'staff' ? users : staffs).map((user) => ({
            name: type === 'staff' ? user.FullName : `${user.UserName} - ${user.FullName}`,
            value: user.UserName,
          }))}
          className="flex-1"
          placeholder={type === 'staff' ? 'Người dùng' : "Nhân viên"}
        />
      </HStack>
      <SectionList
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `react-${item.id}-${index}`}
        scrollEnabled={false}
        sections={reactData}
        renderItem={({ section, item, index, separators }) => (
          <Item key={`react-${index}`} showUser={type === 'staff'} item={item} openCarousel={(data) => setOpenCarousel(data)} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
      />
      {openCarousel && (
        <Carousel
          open={!!openCarousel}
          onClose={() => setOpenCarousel(null)}
          data={openCarousel}
        />
      )}
    </VStack>
  );
};

const itemSchema: any = {
  danKhachXemPhong: {
    name: "Dẫn khách xem phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["buildingName", "content", "images", "checkin"],
  },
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
    fields: ["jobType", "content", "deadline", "reminderStatus"],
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
    action: "showMenu",
    fields: [
      "code",
      "levelOpportunity",
      "valueOpportunity",
      "estimatedTimeStar",
    ],
  },
};

export const Item = (props: { item: any; openCarousel: (data: any) => void, showUser?: boolean }) => {
  const { openCarousel } = props;
  const item = props.item;
  const schema = itemSchema[item.type];

  const hanClickAction = () => {
    if (schema.action === "edit") {
      router.navigate("/(private)/new-job")
    }
  }

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <TouchableOpacity className="flex-1" onPress={hanClickAction}>
              <HStack className="gap-1 items-center">
                <SvgIcon
                  name={schema.icon}
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
                <Text className="text-primary-0 font-medium">
                  {schema.name}
                </Text>
              </HStack>
            </TouchableOpacity>

            {schema.action === "edit" ? (
              <TouchableOpacity>
                <SvgIcon
                  name="edit"
                  color={Colors.default.primary}
                  onPress={() => router.navigate("/(private)/new-job")}
                />
              </TouchableOpacity>
            ) : schema.action === "view" ? (
              <TouchableOpacity>
                <SvgIcon
                  name="info"
                  variant="circleOutline"
                  color={Colors.default.primary}
                  // onPress={() => router.navigate("/(private)/new-edit-reminder")}
                />
              </TouchableOpacity>
            ) : schema.action === "showMenu" ? (
              <TouchableOpacity>
                <SvgIcon
                  name="threeDot"
                  color={Colors.default.primary}
                  // onPress={() => router.navigate("/(private)/new-edit-reminder")}
                />
              </TouchableOpacity>
            ) : null}
          </HStack>
          {schema.fields.map((field: string, index: number) => (
            <AttributeRow
              key={index}
              code={field}
              data={item}
              onOpenCarousel={openCarousel}
            />
          ))}
          {props.showUser && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            <VStack className="gap-1 flex-1">
              <UserNavigate className="flex-1" item={{name: `${item.user.FullName} - ${item.user.PhoneNumber}`}}/>
              <HStack>
                <Text
                  style={{ backgroundColor: UserRoles[item.user.role].color }}
                  className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                >
                  {UserRoles[item.user.role].name}
                </Text>
              </HStack>
            </VStack>
          </HStack>}

          {!props.showUser &&<HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" item={{name: `trangvm`}}/>
          </HStack>}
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

const AttributeRow = (props: {
  code: string;
  data: any;
  type?: string;
  onOpenCarousel: (data: any) => void;
}) => {
  const { code, data, type, onOpenCarousel } = props;
  let LeftComponent = () => (
    <Text className="flex-1 text-sm">{data[code]}</Text>
  );
  if (code === "checkin") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm text-primary-0 font-medium underline">
        {data[code]}
      </Text>
    );
  } else if (code === "images") {
    LeftComponent = () => (
      <TouchableOpacity
        className="flex-1"
        onPress={() => onOpenCarousel(mediaData)}
      >
        <HStack className="gap-1 items-center">
          <SvgIcon name="eyeImage" color="#356DF1" />
          <Text
            style={{ color: "#356DF1" }}
            className="flex-1 text-sm font-medium underline"
          >
            Xem
          </Text>
        </HStack>
      </TouchableOpacity>
    );
  } else if (code === "detail") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">
        {data[code] ? (
          <HStack className="gap-1 items-center">
            <Text
              style={{ color: UserStatuses[data[code].statusFrom].color }}
              className="text-sm"
            >
              {UserStatuses[data[code].statusFrom].name}
            </Text>
            <SvgIcon name="next" width={16} height={16} />
            <Text
              style={{ color: UserStatuses[data[code].statusTo].color }}
              className="text-sm"
            >
              {UserStatuses[data[code].statusTo].name}
            </Text>
          </HStack>
        ) : (
          "--"
        )}
      </Text>
    );
  } else if (code === "levelOpportunity") {
    LeftComponent = () => (
      <Text
        className="flex-1 text-sm font-medium"
        style={{ color: opportunityLevels[data[code]].color }}
      >
        {opportunityLevels[data[code]].name}
      </Text>
    );
  } else if (code === "jobType") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">{JobTypes[data[code]].name}</Text>
    );
  } else if (code === "reminderStatus") {
    return (
      <HStack className="gap-3 items-center">
        <Text className="w-1/3 text-text-extra text-sm">
          {attributeNameMap[code]?.name}
        </Text>
        <View className="flex-1">
          <StatusSelect
            status={{
              value: "chuaXuLy",
              name: "Chưa xử lý",
              color: "#EF6A85",
            }}
            onSelect={() => {}}
          />
        </View>
      </HStack>
    );
  }

  return (
    <HStack className="gap-3">
      <Text className="w-1/3 text-text-extra text-sm">
        {attributeNameMap[code]?.name}
      </Text>
      <LeftComponent />
    </HStack>
  );
};




const attributeNameMap: any = {
  code: {
    name: "Mã cơ hội",
  },
  levelOpportunity: { name: "Giai đoạn cơ hội" },
  valueOpportunity: { name: "Giá trị cơ hội" },
  estimatedTimeStar: { name: "Ngày thu tiền dự kiến" },
  content: { name: "Nội dung" },
  images: { name: "Hình ảnh" },
  jobType: { name: "Loại công việc" },
  deadline: { name: "Hạn hoàn thành" },
  reminderStatus: { name: "Trạng thái xử lý" },
  detail: { name: "Chi tiết" },
  buildingName: { name: "Toà nhà" },
  checkin: { name: "Check-in" },
};
