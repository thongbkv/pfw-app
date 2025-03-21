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
import { groups, offices, staffs, users } from "@/api/sampleData";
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
import { useRouter } from "expo-router";
import Container from "../commons/Container";
import { StaffRoles, StaffStatuses } from "@/constants/staff";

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
                onPress={() => router.navigate("/(private)/new-edit-staff")}
              >
                <ButtonText>Tạo nhân viên</ButtonText>
                <SvgIcon
                  name="staff"
                  width={20}
                  variant="bold"
                  height={20}
                  color={"white"}
                />
              </Button>

              <VStack className="gap-2">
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
                  selections={Object.keys(StaffRoles).map((key) => {
                    return {
                      value: key,
                      name: StaffRoles[key].name,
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
                  label="Văn phòng"
                  selections={offices.map((office) => {
                    return {
                      value: office.id,
                      name: office.name,
                    };
                  })}
                  value={searchParams.office}
                  placeholder="Chọn văn phòng"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      office: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Nhóm"
                  selections={groups.map((group) => {
                    return {
                      value: group.id,
                      name: group.name,
                    };
                  })}
                  value={searchParams.group}
                  placeholder="Chọn nhóm"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      group: selected?.value,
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
                  label="Trạng thái hoạt động"
                  selections={Object.keys(StaffStatuses).map((key) => {
                    return {
                      value: key,
                      name: StaffStatuses[key].name,
                      icon: "dot",
                      iconColor: StaffStatuses[key].color,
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
                  label="Ngày hoạt động gần nhất"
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
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={[{status: 'hoatDong'}, {status: 'daKhoa'}, {status: 'daKhoa'}, {status: 'daKhoa'}, {status: 'hoatDong'}, {status: 'daKhoa'}]}
            itemRenderer={UserItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="staff"
                  width={24}
                  variant="filled"
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    20
                  </Text>{" "}
                  nhân viên{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    2
                  </Text>{" "}
                  nhóm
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

const UserItem = (props: {item: any, onOpenMenu: (item: any) => void }) => {
  const { onOpenMenu, item } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={() => onOpenMenu({ FullName: "trangvm - Vũ Minh Trang" })}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"staff"}
                variant="bold"
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">
                trangvm - Vũ Minh Trang
              </Text>
            </HStack>
          </TouchableOpacity>
          <SvgIconButton
            name="threeDot"
            onPress={() => onOpenMenu({ FullName: "trangvm - Vũ Minh Trang" })}
          />
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
          <Text className="w-fit text-sm">0901234568</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
          <Text className="w-fit text-sm font-medium text-secondary-0">
            Digman, Salesman
          </Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Nhóm</Text>
          <Text className="w-fit text-sm">Ngân Hà / Bình Thạnh</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
          <Text className="w-fit text-sm">22/11/2024 08:00</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">
            Trạng thái hoạt động
          </Text>
          <Text className="w-fit text-sm font-medium" style={{
            color: StaffStatuses[item.status].color
          }}>
            {StaffStatuses[item.status].name}
          </Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">
            Ngày hoạt động gần nhất
          </Text>
          <Text className="w-fit text-sm">22/11/2024 08:00</Text>
        </HStack>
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
      to: "/(private)/detail-staff",
    },
    {
      name: "Xem KPI",
      icon: "kpiBold",
    },
    {
      name: "Xem chấm công",
      icon: "menuCheckin",
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
      to: "/(private)/new-edit-staff",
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
        <HStack className="gap-1 items-center">
          <SvgIcon name="staff" variant="bold" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{user?.FullName}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
