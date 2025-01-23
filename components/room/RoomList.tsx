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
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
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
import { useEffect, useState } from "react";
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
import {
  areaOptions,
  chinhSachOptions,
  huongNhinOption,
  levelOptions,
  noiThatOptions,
  priceRange,
  roomOrderOptions,
  RoomStatus,
  roomTypeOptions,
  soNguoiOToiDaOptions,
  soPhongTamOptions,
  tienIchChungOptions,
  tienNghiOptions,
} from "@/constants/room";
import FormCustom from "../FormCustom";

import { Image } from "expo-image";
import AdvancedFilter from "../commons/AdvancedFilter";
import { opportunityLevels, oppRange } from "@/constants/opportunity";
import { revStatus } from "@/constants/rev";
import FormRadio from "../FormRadio";
import FormInput from "../FormInput";
import FormCheckbox from "../FormCheckbox";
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
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(true);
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
                <TouchableOpacity onPress={() => setShowAdvancedFilter(true)}>
                  <HStack className="gap-1">
                    <SvgIcon
                      name="advanceFilter"
                      color={Colors.default.primary}
                    />
                    <Text className="underline text-primary-0 font-medium">
                      Mở rộng điều kiện lọc
                    </Text>
                  </HStack>
                </TouchableOpacity>
                <VStack className="gap-2">
                  <HStack className="flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <Box
                        key={index}
                        className="flex-row items-center gap-1 border rounded-lg border-primary-0 p-2"
                      >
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
          <RoomAdvancedFilter
            isOpen={showAdvancedFilter}
            onClose={() => setShowAdvancedFilter(false)}
            searchParams={searchParams}
            submitSearchParams={setSearchParams}
          />
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={roomData}
            itemRenderer={Item}
            itemProps={{
              customerView: searchParams.customerView,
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
            <TouchableOpacity onPress={() => router.navigate("/detail-room")}>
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
            {!props.customerView && (
              <HStack className="gap-2">
                <Text className="w-1/3 text-text-extra text-sm">Hoa hồng</Text>
                <Text className="flex-1 text-sm text-primary-0 font-medium">
                  5.500.000đ
                </Text>
              </HStack>
            )}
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

const RoomAdvancedFilter = (props: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: any;
  submitSearchParams: any;
}) => {
  const {
    isOpen,
    onClose,
    searchParams: givenSearchParams,
    submitSearchParams,
  } = props;
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();
  const [searchParams, setSearchParams] = useState<any>(givenSearchParams);
  const handleSearchParams = () => {
    submitSearchParams({ ...searchParams });
    onClose();
  };

  useEffect(() => {
    setSearchParams(givenSearchParams)
  }, [givenSearchParams])

  return (
    <AdvancedFilter
      onSubmit={handleSearchParams}
      onReset={() => setSearchParams({})}
      isOpen={isOpen}
      onClose={onClose}
      title="Bộ lọc phòng"
    >
      <VStack className="gap-6">
        <VStack className="gap-3">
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
              searchParams.WardId = null;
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
              searchParams.WardId = null;
              setSearchParams({ ...searchParams });
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Phường/Xã"
            placeholder="Chọn phường/xã"
            value={searchParams.WardId}
            selections={idToDistrict[searchParams.DistrictId]?.wards?.map(
              (ward: any) => ({ name: ward.Name, value: ward.Id })
            )}
            onChange={(selected) => {
              setSearchParams({ ...searchParams, WardId: selected?.value });
            }}
            clearable
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Đường/Phố"
            value={searchParams.WardId}
            selections={idToDistrict[searchParams.DistrictId]?.wards?.map(
              (ward: any) => ({ name: ward.Name, value: ward.Id })
            )}
            clearable
            placeholder="Chọn đường/phố"
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
            onChange={(selected) => {
              setSearchParams({ ...searchParams, WardId: selected?.value });
            }}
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
          <FormDateRange
            onChange={(value) => {
              const newSearchParams = {
                ...searchParams,
                revEst: value,
              };
              setSearchParams(newSearchParams);
            }}
            value={searchParams.revEst}
            label="Ngày tác động"
            placeholder="Chọn khoảng ngày"
          />
          <FormSearchableSelect
            label="ID phòng"
            selections={["2212", "2213", "2214"].map((ch) => ({
              name: ch,
              value: ch,
            }))}
            value={searchParams.ch}
            placeholder="Tìm theo số ID"
            clearable
            onChange={(selected) => {
              const newSearchParams = {
                ...searchParams,
                ch: selected?.value,
              };
              setSearchParams(newSearchParams);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSelect
            label="Sắp xếp theo"
            selections={roomOrderOptions}
            value={searchParams.order}
            placeholder="Chọn cách sắp xếp"
            onChange={(selected) => {
              const newItem = {
                ...searchParams,
                order: selected?.value,
              };
              setSearchParams(newItem);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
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
        </VStack>
        <VStack className="gap-3">
          <FormRadio
            containerItemStyle={{ marginTop: 12 }}
            multiline
            uninline
            label="Giá phòng"
            selections={priceRange}
          />
          <HStack className="gap-3">
            <FormInput
              value={"0đ"}
              className="flex-1"
              bgColor="white"
              leftSlot={<Text className="text-sm">Từ</Text>}
            />
            <FormInput
              value={"20.000.000đ"}
              className="flex-1"
              bgColor="white"
              leftSlot={<Text className="text-sm">Đến</Text>}
            />
          </HStack>
          <HStack className="mt-3">
            <Slider
              defaultValue={30}
              size="md"
              orientation="horizontal"
              isDisabled={false}
              // isReversed={false}
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
          </HStack>
        </VStack>
        <FormSelect
          label="Diện tích"
          selections={areaOptions}
          value={searchParams.order}
          placeholder="Chọn khoảng diện tích"
          onChange={(selected) => {
            const newItem = {
              ...searchParams,
              order: selected?.value,
            };
            setSearchParams(newItem);
          }}
          selectedBackgroundColor="white"
          inputBackgroundColor="white"
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Loại phòng"
          selections={roomTypeOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số tầng"
          selections={levelOptions}
          colspan={3}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Hướng nhìn"
          selections={huongNhinOption}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số phòng tắm"
          selections={soPhongTamOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số người ở tối đa"
          selections={soNguoiOToiDaOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Chính sách"
          selections={chinhSachOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Tiện ích chung"
          maxShow={4}
          selections={tienIchChungOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          maxShow={4}
          label="Nội thất"
          selections={noiThatOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          maxShow={4}
          label="Tiện nghi"
          selections={tienNghiOptions}
        />
      </VStack>
    </AdvancedFilter>
  );
};
