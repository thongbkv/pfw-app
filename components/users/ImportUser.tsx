import { ScrollView, View } from "react-native";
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
import { staffs, userImportData, users } from "@/api/sampleData";
import {
  ImportUserStatus,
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
import { useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container>
            <VStack className="gap-6">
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
                  selections={staffs.map((user) => ({
                    name: `${user.UserName} - ${user.FullName}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.staff}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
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
                <FormSelect
                  label="Nguồn"
                  selections={Object.keys(UserSources).map((key) => {
                    return {
                      value: key,
                      name: UserSources[key].name,
                    };
                  })}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  value={searchParams.source}
                  placeholder="Chọn nguồn"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      source: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                />
                <FormSelect
                  label="Trạng thái nhận"
                  selections={Object.keys(ImportUserStatus).map((key) => {
                    return {
                      value: key,
                      name: ImportUserStatus[key].name,
                      icon: "dot",
                      iconColor: ImportUserStatus[key].color,
                    };
                  })}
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
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={userImportData}
            itemRenderer={ImportUserItem}
            itemProps={{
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
                    50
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

export const ImportUserItem = (props: { item: any }) => {
  const { item } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="justify-between items-center">
            <HStack className="items-center">
              <SvgIcon
                width={20}
                height={20}
                name={"user"}
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">{item.name}</Text>
            </HStack>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
            <Text className="w-fit text-sm">{item.phone}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
            <Text style={{backgroundColor: UserRoles[item.role].color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
              {UserRoles[item.role].name}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className="w-fit text-sm">{item.createdAt}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nguồn</Text>
            <Text className="w-fit text-sm">{UserSources[item.source].name}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
            <Text className="w-fit text-sm font-medium" style={{color: ImportUserStatus[item.status].color}}>{ImportUserStatus[item.status].name}</Text>
          </HStack>
          {item.status === 'daNhan' && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <HStack>
              <Text className="w-fit text-sm">trangvm</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
          </HStack>}
          {item.status === 'chuaNhan' && <Button action="secondary" style={{
            boxShadow: "0px 2px 8px 0px #00597F4D"
          }}>
            <ButtonText>Nhận quản lý</ButtonText>
          </Button>}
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
      to: "/(private)/detail-user",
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
