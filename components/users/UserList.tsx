import { ScrollView, TouchableOpacity, View } from "react-native";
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
import { staffs, users } from "@/api/sampleData";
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
import { XDivider } from "../Divider";
import UserNavigate from "../commons/UserNavigate";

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
              <Button
                action="secondary"
                onPress={() => router.navigate("/(private)/new-edit-user")}
              >
                <ButtonText>Tạo người dùng</ButtonText>
                <SvgIcon name="addUser" color={"white"} />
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
                <FormSelect
                  label="Giai đoạn"
                  selections={Object.keys(UserLevels).map((key) => {
                    return {
                      value: key,
                      name: UserLevels[key].name,
                      icon: "dot",
                      iconColor: UserLevels[key].color,
                    };
                  })}
                  value={searchParams.level}
                  placeholder="Chọn giai đoạn"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      level: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Trạng thái"
                  selections={Object.keys(UserStatuses).map((key) => {
                    return {
                      value: key,
                      name: UserStatuses[key].name,
                      icon: "dot",
                      iconColor: UserStatuses[key].color,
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
                <FormDateRange
                  label="Ngày tác động gần nhất"
                  onChange={(value) => {
                    const newSearchParams = {
                      ...searchParams,
                      updatedRange: value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  placeholder="Chọn khoảng thời gian"
                  value={searchParams.updatedRange}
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
                  label="Ngày tạo tài khoản"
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
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={[{}, {}, {}, {}, {}, {}]}
            itemRenderer={UserItem}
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

const UserItem = (props: { onOpenMenu: (item: any) => void }) => {
  const { onOpenMenu } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="justify-between items-center">
            <TouchableOpacity onPress={() => onOpenMenu({ FullName: "Nguyễn Đức Anh" })}>
              <HStack className="items-center">
                <SvgIcon
                  width={20}
                  height={20}
                  name={"user"}
                  color={Colors.default.primary}
                />
                <Text className="text-primary font-medium">Nguyễn Đức Anh</Text>
              </HStack>
            </TouchableOpacity>
            <SvgIconButton
              name="threeDot"
              onPress={() => onOpenMenu({ FullName: "Nguyễn Đức Anh" })}
            />
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
            <Text className="w-fit text-sm px-2 py-1 bg-primary-0 rounded-lg text-white">
              Chủ nhà
            </Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate type="staff" item={{name: 'trangvm'}}/>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nguồn</Text>
            <Text className="w-fit text-sm">Tự tìm kiếm</Text>
          </HStack>
        </VStack>
        <XDivider/>
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
            <Text className="w-fit text-sm">0981234***</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Giai đoạn</Text>
            <Text
              className="w-fit text-sm font-medium"
              style={{ color: UserLevels.tiemNangSales.color }}
            >
              {UserLevels.tiemNangSales.name}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
            <Text className="w-fit text-sm font-medium text-primary-0" style={{color: UserStatuses.daGuiThongTin.color}}>
              {UserStatuses.daGuiThongTin.name}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Tác động gần nhất
            </Text>
            <Text className="w-fit text-sm">
              Gọi điện {"("}Tổng:{" "}
              <Text className="text-sm text-error-0">50</Text>
              {")"}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nội dung</Text>
            <Text className="w-fit text-sm">Tư vấn về quy trình hợp tác</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Ngày tác động gần nhất
            </Text>
            <Text className="w-fit text-sm">22/11/2024 08:00</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className="w-fit text-sm">22/11/2024 08:00</Text>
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
      to: "/(private)/detail-user",
    },
    {
      name: "Nhận quản lý",
      icon: "exporter",
    },
    {
      name: "Tạo công việc",
      icon: "jobAdd",
      to: "/(private)/new-job",
    },
    {
      name: "Tạo nhắc lịch",
      icon: "reminderAdd",
      to: "/(private)/new-reminder",
    },
    {
      name: "Tạo cơ hội",
      icon: "starAdd",
      to: "/(private)/new-opportunity",
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
      to: "/(private)/new-edit-user",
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
