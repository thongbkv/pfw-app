import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  Divider,
  HStack,
  Input,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
  // Image
} from "../ui";
import { buildings, roomData, users } from "@/api/sampleData";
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
import { XDivider } from "../Divider";
import { useAddress } from "@/hooks/useAddress";
import { RoomStatus } from "@/constants/room";
import FormCustom from "../FormCustom";

import { Image } from "expo-image";
const tags = [
  "Hồ Chí Minh",
  "Bình Thạnh",
  "Đang trống",
  "01/11/2024 - 01/11/2024",
  "5 - 7 triệu",
  "Studio",
  "2 phòng ngủ",
  "Tầng trệt",
  "Nuôi thú cưng",
  "Cửa sổ",
];

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <VStack className="gap-2">
                <FormSearchableSelect
                  label={"Toà nhà"}
                  selections={buildings.map((item: any) => ({
                    name: item.Name,
                    value: item.Id,
                  }))}
                  clearable
                  placeholder="Tìm theo tên tòa nhà, địa chỉ"
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      building: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  value={searchParams.building}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Tỉnh/TP"
                  selections={cities.map((city: any) => ({
                    name: city.Name,
                    value: city.Id,
                  }))}
                  clearable
                  placeholder="Chọn tỉnh/TP"
                  onChange={(selected) => {
                    searchParams.CityId = selected?.value;
                    searchParams.DistrictId = null;
                    setSearchParams({ ...searchParams });
                  }}
                  value={searchParams.CityId}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Quận/Huyện"
                  placeholder="Chọn quận/huyện"
                  value={searchParams.DistrictId}
                  clearable
                  selections={idToCity[searchParams.CityId]?.districts?.map(
                    (district: any) => ({
                      name: district.Name,
                      value: district.Id,
                    })
                  )}
                  onChange={(selected) => {
                    searchParams.DistrictId = selected?.value;
                    setSearchParams({ ...searchParams });
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />

                <FormSelect
                  label="Trạng thái"
                  selections={Object.keys(RoomStatus).map((key) => {
                    return {
                      value: key,
                      name: RoomStatus[key].name,
                      icon: RoomStatus[key].icon ?? "dot",
                      iconColor: RoomStatus[key].color,
                    };
                  })}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  value={searchParams.status}
                  placeholder="Chọn trạng thái thuê"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      status: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                />
                <FormCustom label="Gửi khách thuê">
                  <Checkbox
                    value={searchParams.customerView}
                    onChange={(checked) => {
                      const newSearchParams = {
                        ...searchParams,
                        customerView: checked,
                      };
                      setSearchParams(newSearchParams);
                    }}
                  >
                    <CheckboxIndicator>
                      <CheckboxIcon as={CheckIcon} />
                    </CheckboxIndicator>
                  </Checkbox>
                </FormCustom>
              </VStack>
              <VStack className="gap-3">
                <HStack className="gap-1">
                  <SvgIcon
                    name="advanceFilter"
                    color={Colors.default.primary}
                  />
                  <Text className="underline text-primary-0 font-medium">
                    Mở rộng điều kiện lọc
                  </Text>
                </HStack>
                <VStack className="gap-2">
                  <HStack className="flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <Box key={index} className="flex-row items-center gap-1 border rounded-lg border-primary-0 p-2">
                        <Text className="text-primary">{tag}</Text>
                        <SvgIcon
                          name="close"
                          width={20}
                          height={20}
                          color={Colors.default.primary}
                        />
                      </Box>
                    ))}
                  </HStack>
                </VStack>
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={roomData}
            itemRenderer={Item}
            itemProps={{
              customerView: searchParams. customerView
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="roomFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    100
                  </Text>{" "}
                  phòng{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    15
                  </Text>{" "}
                  toà nhà
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const Item = (props: any) => {
  const { statusCode, statusStr, commission } = props.item;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="items-center gap-3">
          <VStack className="w-1/4 bg-[#F8F5F1] gap-1 rouned p-2 justify-center items-center">
            <Text className="text-primary text-xl font-semibold">P102</Text>
            <Text className="text-xs">ID: 2212</Text>
          </VStack>
          <VStack className="flex-1 gap-1">
            <TouchableOpacity onPress={() => router.navigate('/detail-room')}>
            <Text className="text-sm font-medium text-primary">
              AT Cozy House Bình Thạnh
            </Text>
            </TouchableOpacity>
            <Text className="text-sm text-text-extra">
              Lê Quang Đạo, phường 14, quận Bình Thạnh, Hồ Chí Minh
            </Text>
          </VStack>
        </HStack>
        <XDivider />
        <HStack className="gap-2">
          <VStack className="w-1/4 gap-2">
            <Box className="w-full aspect-square">
              <Image
                alt="image"
                className="w-full aspect-square rounded"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 12,
                }}
                source={require("assets/images/room-1.png")}
              />
            </Box>
            <Text>+8</Text>
          </VStack>
          <VStack className="flex-1 gap-2">
            <HStack className="items-center gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
              <HStack className="gap-1 flex-1">
                <Text className="w-fit text-sm">trangvm</Text>
                <SvgIcon name="logout" color={Colors.default.primary} />
              </HStack>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
              <Text
                style={{ color: RoomStatus[statusCode].color }}
                className="flex-1 font-medium"
              >
                {statusStr}
              </Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Tác động</Text>
              <Text className="flex-1 text-sm">12/12/2024 10:10</Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Loại hình</Text>
              <Text className="flex-1 text-sm">
                Studio - 40 m2 - Hướng nhìn Phố
              </Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Tầng</Text>
              <Text className="flex-1 text-sm">2</Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Giá</Text>
              <Text className="flex-1">
                <Text className="text-sm">6.000.000đ</Text>{" "}
                <Text className="text-sm ml-2 decoration-error-0 line-through">
                  6.500.000đ
                </Text>
              </Text>
            </HStack>
            {!props.customerView && <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Hoa hồng</Text>
              <Text className="flex-1 text-sm text-primary-0 font-medium">
                5.500.000đ
              </Text>
            </HStack>}
          </VStack>
        </HStack>
      </VStack>
      {commission && !props.customerView && (
        <Badge
          className="self-end py-1 px-3 absolute bg-[#FF461B] rounded"
          variant="solid"
          style={{
            borderBottomLeftRadius: 0,
            left: -8,
            bottom: 8,
          }}
        >
          <SvgIcon name="commission" color={"white"} />
          <Text className="text-white ml-1 font-medium">300.000đ</Text>
        </Badge>
      )}
    </Box>
  );
};
