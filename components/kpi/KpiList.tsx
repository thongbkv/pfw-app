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
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { StaffRoles, StaffStatuses } from "@/constants/staff";
import {
  groupOptions,
  kpiStatus,
  monthFilter,
  officesOptions,
  yearFilter,
} from "@/constants/kpi";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                className="flex-1"
                onPress={() => router.navigate("/(private)/new-kpi")}
              >
                <ButtonText>Đặt KPI</ButtonText>
                <SvgIcon
                  name="kpiBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormSelect
                  label="Năm"
                  selections={yearFilter}
                  clearable
                  value={searchParams.year}
                  placeholder="Chọn năm"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      year: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Tháng"
                  selections={monthFilter}
                  clearable
                  value={searchParams.month}
                  placeholder="Chọn tháng"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      month: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Văn phòng"
                  selections={officesOptions}
                  value={searchParams.office}
                  placeholder="Chọn văn phòng"
                  clearable
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      office: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Nhóm"
                  selections={groupOptions}
                  value={searchParams.group}
                  clearable
                  placeholder="Chọn nhóm"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      group: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  selections={staffs.map((user) => ({
                    name: `${user.FullName} - ${user.UserName}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.staff}
                  placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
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
                  label="KPI"
                  selections={Object.keys(kpiStatus).map(key => ({
                    name: kpiStatus[key].name,
                    value: key,
                    iconColor: kpiStatus[key].color,
                    icon: 'dot',
                  }))}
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
            emptyMessage="Không có kết quả nào!"
            data={[
              { status: "hoatDong" },
              { status: "daKhoa" },
              { status: "daKhoa" },
              { status: "daKhoa" },
              { status: "hoatDong" },
              { status: "daKhoa" },
            ]}
            itemRenderer={Item}
            itemProps={{
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="kpiFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    10
                  </Text>{" "}
                  nhân viên{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    8
                  </Text>{" "}
                  chỉ tiêu
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const Item = (props: { item: any }) => {
  const { item } = props;
  const navigateToDetail = () => router.navigate("/(private)/new-kpi");

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={navigateToDetail}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"kpiBold"}
                color={Colors.default.primary}
              />
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity>
            <SvgIcon name="edit" onPress={navigateToDetail} color={Colors.default.primary} />
          </TouchableOpacity>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Nhân viên</Text>
          <HStack className="gap-1">
            <Text className="text-sm">trangvm</Text>
            <SvgIcon name="logout" color={Colors.default.primary} />
          </HStack>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Nhóm</Text>
          <Text className="text-sm">Ngân Hà / Bình Thạnh</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Vai trò</Text>
          <Text className="text-sm text-secondary-0 font-medium">
            Digman, Salesman
          </Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">KPI Digman (phòng)</Text>
          <Text className="text-sm">1.000</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">KPI Salesman (đồng)</Text>
          <Text className="text-sm">25.000.000</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Tháng</Text>
          <Text className="text-sm">08/2024</Text>
        </HStack>
      </VStack>
    </Box>
  );
};