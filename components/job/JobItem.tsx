import UserNavigate from "@/components/commons/UserNavigate";
import CustomTouchableOpacity from "@/components/CustomTouchableOpacity";
import { XDivider } from "@/components/Divider";
import { Box, HStack, Input, SvgIcon, Text, VStack } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { IdToJobStatus, IdToJobType, JobStatuses, JobTypes } from "@/constants/job";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles, UserStatuses } from "@/constants/user";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import DropdownSelect from "../commons/DropdownSelect";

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
  const isReminder = item.DueDate?.length > 0;

  const navigateToEdit = () => {
    router.navigate({pathname: isReminder ? "/(private)/new-edit-reminder" : "/(private)/new-edit-job", params: { id: item.Id } });
  }

  const hanClickAction = () => {
    if (schema.action === "edit") {
      router.navigate({pathname: isReminder ? "/(private)/new-edit-reminder" : "/(private)/new-edit-job", params: { id: item.Id } });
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


  const onChangeStatus = (item: any, status: string) => {
    router.navigate({pathname: isReminder ? "/(private)/new-edit-reminder" : "/(private)/new-edit-job", params: { id: item.Id, statusId: status } });
  }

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
                  name={isReminder ? "reminderSmall" : schema.icon}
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
          <HStack className="gap-3 items-center">
            <Text className="w-1/3 text-text-extra text-sm">Trạng thái xử lý</Text>
            {item.StatusId === JobStatuses.pending.id ? <View className="flex-1">
              <JobStatusSelect
                status={{
                  value: JobStatuses.pending.id,
                  name: JobStatuses.pending.name,
                  color: JobStatuses.pending.color,
                }}
                onSelect={(selected) => onChangeStatus(item, selected?.value)}
              />
            </View> :
            <Text className="flex-1 text-sm font-medium" style={{ color: IdToJobStatus[item.StatusId]?.color }}>{item.StatusName || "--"}</Text>
          }
          </HStack>
          {item.DueDateStr?.length > 0 && <HStack className="gap-3 items-center">
            <Text className="w-1/3 text-text-extra text-sm">Hạn hoàn thành</Text>
            <Text className="flex-1 text-sm font-medium">{item.DueDateStr}</Text>
          </HStack>}
          {!props.disableUser && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            {!!item.User && <VStack className="gap-1 flex-1">
              <UserNavigate item={{name: `${item.User.FullName} - ${item.User.PhoneNumber}`, value: item.User.UserName}}/>

              <HStack className="gap-1 flex-wrap">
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


function JobStatusSelect(props: {
  status: any;
  onSelect: (selected: any) => any;
}) {
  const { status, onSelect } = props;
  const items = Object.keys(JobStatuses).map((k: string) => ({
    name: JobStatuses[k].name,
    value: JobStatuses[k].id,
    iconColor: JobStatuses[k].color,
    icon: "dot",
  }));

  return (
    <DropdownSelect
      items={items}
      clearable={false}
      onSelect={onSelect}
      showBackdrop={true}
      showActiveTrigger={true}
      trigger={({ containerProps }) => (
        <Input {...containerProps} className="border-0">
          <HStack
            className="justify-between rounded-xl gap-3 items-center px-2 py-1"
            style={{
              backgroundColor: status.color,
            }}
          >
            <Text className="text-sm text-white font-medium">{status.name}</Text>
            <SvgIcon name="dropdown" color={"white"} />
          </HStack>
        </Input>
      )}
    />
  );
}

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
  } else if (code === "BuildingName") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">{data.BuildingName || "--"}</Text>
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
