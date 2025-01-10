import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Input,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { users } from "@/api/sampleData";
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
import { JobTypes } from "@/constants/job";
import { ReminderStatuses } from "@/constants/reminder";
import DropdownSelect from "../commons/DropdownSelect";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() => router.navigate("/(private)/new-user")}
              >
                <ButtonText>Tạo nhắc lịch</ButtonText>
                <SvgIcon name="addReminder" color={"white"} />
              </Button>
              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Người dùng"
                  selections={users.map((user) => ({
                    name: `${user.FullName} - ${user.PhoneNumber}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.user}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      user: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  selections={users.map((user) => ({
                    name: `${user.FullName} - ${user.PhoneNumber}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.staff}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      staff: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Vai trò"
                  selections={Object.keys(UserRoles).map((key) => {
                    return {
                      value: key,
                      name: UserRoles[key].name,
                      icon: "dot",
                      iconColor: UserRoles[key].color,
                    };
                  })}
                  value={searchParams.role}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      role: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Loại công việc"
                  selections={Object.keys(JobTypes).map((key) => {
                    return {
                      value: key,
                      name: JobTypes[key].name,
                    };
                  })}
                  value={searchParams.jobType}
                  placeholder="Chọn loại công việc"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      jobType: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Trạng thái xử lý"
                  selections={Object.keys(ReminderStatuses).map((key) => {
                    return {
                      value: key,
                      name: ReminderStatuses[key].name,
                      icon: "dot",
                      iconColor: ReminderStatuses[key].color,
                    };
                  })}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  value={searchParams.status}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      status: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                />
                <FormDateRange
                  label="Hạn hoàn thành"
                  onChange={(value) => {
                    const newSearchParams = {
                      ...searchParams,
                      deadline: value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  placeholder="Chọn khoảng thời gian"
                  value={searchParams.deadline}
                />
                <FormDateRange
                  onChange={(value) => {
                    const newSearchParams = {
                      ...searchParams,
                      createdRange: value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  value={searchParams.createdRange}
                  label="Ngày tạo"
                  placeholder="Chọn khoảng thời gian"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={[{}, {}, {}, {}, {}, {}]}
            itemRenderer={ReminderItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="user"
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    20
                  </Text>{" "}
                  nhắc lịch{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    80
                  </Text>{" "}
                  người dùng
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
      <UserMenu
        user={openMenuUser}
        isOpen={!!openMenuUser}
        onClose={() => setOpenMenuUser(null)}
      />
    </SafeContainer>
  );
}

const ReminderItem = (props: { onOpenMenu: (item: any) => void }) => {
  const { onOpenMenu } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Loại công việc
            </Text>
            <HStack className="flex-1 justify-between items-center">
              <Text className="font-medium text-sm text-primary-0">
                Khảo sát phòng
              </Text>
              <TouchableOpacity>
                <SvgIcon
                  name="edit"
                  color={Colors.default.primary}
                  onPress={() => router.navigate("/(private)/new-reminder")}
                />
              </TouchableOpacity>
            </HStack>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Tòa nhà</Text>
            <Text className="flex-1 text-sm">AT Cozy House Tân Bình</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nội dung</Text>
            <Text className="flex-1 text-sm">Hẹn đến chụp ảnh phòng</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Hạn hoàn thành
            </Text>
            <Text className="flex-1 text-sm">18/01/2025 10:00</Text>
          </HStack>
          <HStack className="gap-3 items-center">
            <Text className="w-1/3 text-text-extra text-sm">
              Trạng thái xử lý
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
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            <VStack className="gap-1 flex-1">
              <HStack className="gap-1 items-center">
                <Text className="text-sm">Trần Anh Tuấn - 0988833236</Text>
                <SvgIcon name="logout" color={Colors.default.primary} />
              </HStack>

              <HStack>
                <Text
                  style={{ backgroundColor: UserRoles.khachThue.color }}
                  className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                >
                  {UserRoles.khachThue.name}
                </Text>
              </HStack>
            </VStack>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <HStack className="gap-1 flex-1">
              <Text className="w-fit text-sm">trangvm</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
          </HStack>
        </VStack>
        <View style={[{ height: 2, overflow: "hidden" }]}>
          <View
            style={[
              {
                height: 1,
                borderWidth: 2,
                borderColor: Colors.default.primary,
                borderStyle: "dashed",
              },
            ]}
          ></View>
        </View>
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

const UserMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  user?: any;
}) => {
  const { user } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Thông tin",
      icon: "infoCircleOutline",
    },
    {
      name: "Tạo công việc",
      icon: "jobAdd",
    },
    {
      name: "Tạo nhắc lịch",
      icon: "reminderAdd",
    },
    {
      name: "Tạo cơ hội",
      icon: "starAdd",
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
    },
    {
      name: "Tạo mật khẩu mới",
      icon: "key",
      to: "/(private)/new-password",
    },
    {
      name: "Khoá",
      icon: "unlock",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1">
          <SvgIcon name="user" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{user?.FullName}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};

function StatusSelect(props: {
  status: any;
  onSelect: (selected: string) => any;
}) {
  const { status, onSelect } = props;
  const items = Object.keys(ReminderStatuses).map((k: string) => ({
    name: ReminderStatuses[k].name,
    value: k,
    iconColor: ReminderStatuses[k].color,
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
            <Text className="text-sm text-white">{status.name}</Text>
            <SvgIcon name="dropdown" color={"white"} />
          </HStack>
        </Input>
      )}
    />
  );
}
