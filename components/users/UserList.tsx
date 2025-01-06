import { View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import { Button, ButtonText, HStack, SvgIcon, Text, VStack } from "../ui";
import SearchableSelect from "../commons/SearchableSelect";
import { users } from "@/api/sampleData";
import CommonSelect from "../commons/CommonSelect";
import {
  UserLevels,
  UserRoles,
  UserSources,
  UserStatuses,
} from "@/constants/user";
import { useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import PresetModal from "../ui/date-range-input/PresetModal";
import DateRangeInput from "../ui/date-range-input";
import FormDateRange from "../FormDateRange";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Button action="secondary">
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
      </ContentContainer>
    </SafeContainer>
  );
}
