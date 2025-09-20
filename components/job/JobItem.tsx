import UserNavigate from "@/components/commons/UserNavigate";
import CustomTouchableOpacity from "@/components/CustomTouchableOpacity";
import { XDivider } from "@/components/Divider";
import { StatusSelect } from "@/components/reminders/ReminderList";
import { Box, HStack, SvgIcon, Text, VStack } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { IdToJobType, JobTypes } from "@/constants/job";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles, UserStatuses } from "@/constants/user";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";

const itemSchema: any = {
  danKhachXemPhong: {
    name: "Dẫn khách xem phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["BuildingName", "Note", "Urls", "checkin"],
  },
  khaoSatPhong: {
    name: "Khảo sát phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["BuildingName", "Note", "Urls", "checkin"],
  },
  goiDien: {
    name: "Gọi điện",
    icon: "jobBold",
    action: "edit",
    fields: ["Note", "Urls"],
  },
  nhanTin: {
    name: "Nhắn tin",
    icon: "jobBold",
    action: "edit",
    fields: ["Note", "Urls"],
  },
  nhanNguoiDung: {
    name: "Nhận người dùng",
    icon: "jobBold",
    action: "edit",
    fields: ["Note"],
  },
  ghiChu: {
    name: "Ghi chú",
    icon: "jobBold",
    action: "edit",
    fields: ["Note", "Urls"],
  },
  dangTin: {
    name: "Đăng tin",
    action: "edit",
    icon: "jobBold",
    fields: ["Note", "Urls"],
  },
};

export const JobItem = (props: { item: any; openCarousel: (data: any) => void, disableUser?: boolean, disableStaff?: boolean }) => {
  const { openCarousel } = props;
  const item = props.item;
  const schema = itemSchema[IdToJobType[item.TypeId]?.code];

  const navigateToEdit = () => {
    router.navigate({pathname: "/(private)/new-edit-job", params: { id: item.Id } });
  }

  const hanClickAction = () => {
    if (schema.action === "edit") {
      router.navigate({pathname: "/(private)/new-edit-job", params: { id: item.Id } });
    }
  }

  const userRoles = item.User?.Roles?.map((r: any) => {
    const roleCode = UserRoleIdMap[r]
    if (roleCode) {
      return {
        name: UserRoles[roleCode].name,
        color: UserRoles[roleCode].color,
      };
    } else {
      return {
        name: AllRoleIdMapNames[r] || r,
        color: "#96969E",
      };
    }
  });

  if (!schema) {
    return null;
  }

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <CustomTouchableOpacity className="flex-1" onPress={hanClickAction}>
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
            </CustomTouchableOpacity>

            {schema.action === "edit" ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="edit"
                  color={Colors.default.primary}
                  onPress={navigateToEdit}
                />
              </CustomTouchableOpacity>
            ) : schema.action === "view" ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="info"
                  variant="circleOutline"
                  color={Colors.default.primary}
                  // onPress={() => router.navigate("/(private)/new-edit-reminder")}
                />
              </CustomTouchableOpacity>
            ) : schema.action === "showMenu" ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="threeDot"
                  color={Colors.default.primary}
                  // onPress={() => router.navigate("/(private)/new-edit-reminder")}
                />
              </CustomTouchableOpacity>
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
          {!props.disableUser && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            {!!item.User && <VStack className="gap-1 flex-1">
              <UserNavigate item={{name: `${item.User.FullName} - ${item.User.PhoneNumber}`, value: item.User.UserName}}/>

              <HStack>
                {userRoles?.map((role: any, index: number) => (
                  <Text
                    key={index}
                    style={{ backgroundColor: role.color }}
                    className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                  >
                    {role.name}
                  </Text>
                ))}
              </HStack>
            </VStack>}
          </HStack>}

          {!props.disableStaff &&<HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" type="staff" item={{value: item.Employee}}/>
          </HStack>}
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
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
        {data['checkinAddress']}
      </Text>
    );
  } else if (code === "Urls") {
    LeftComponent = () => (
      !!data[code]?.length ? <TouchableOpacity
        className="flex-1"
        onPress={() => onOpenCarousel(data[code]?.map((item: any) => ({type: "image", uri: item})))}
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
      </TouchableOpacity> : <></>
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
        ) :
        data.Content ? (
          <Text className="flex-1 text-sm">{data.Content}</Text>
        ) : (
          "--"
        )}
      </Text>
    );
  }  else if (code === "jobType") {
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
  } else if (code === "BuildingName") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">{data.BuildName || "--"}</Text>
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
  estimatedTimeStar: { name: "Ngày thu tiền dự kiến" },
  Note: { name: "Nội dung" },
  Urls: { name: "Hình ảnh" },
  jobType: { name: "Loại công việc" },
  deadline: { name: "Hạn hoàn thành" },
  reminderStatus: { name: "Trạng thái xử lý" },
  detail: { name: "Chi tiết" },
  BuildingName: { name: "Toà nhà" },
  checkin: { name: "Check-in" },
};
