import { View, Text as ReactText, TouchableOpacity } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Slider,
  SliderFilledTrack,
  SliderThumb,
  SliderTrack,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import { buildings, revData, users } from "@/api/sampleData";
import { useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";
import { BuildingFilterRoomStatus, BuildingFilterStatusOptions } from "@/constants/building";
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
import AdvancedFilter from "../commons/AdvancedFilter";
import FormCheckbox from "../FormCheckbox";
import FormInput from "../FormInput";
import FormRadio from "../FormRadio";
import FormDateRange from "../FormDateRange";
import { useAddress } from "@/hooks/useAddress";
import {
  currencyFormat,
  handleLoadBuildingIdsSelections,
  handleLoadBuildingsSelections,
  handleLoadStaffSelections,
  handleLoadUserSelections,
  isPresent,
  openLink,
} from "@/utils";
import UserNavigate from "../commons/UserNavigate";
import useListData from "@/hooks/useListData";
import { getBuildings } from "@/api/main/building";
import { useProperties } from "@/hooks/useProperties";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const {
    data,
    load,
    currentPage,
    canLoadMore,
    loading,
    metaData,
    loadMore,
    reload,
    reloading,
    loadingMore,
  } = useListData(getBuildings, "Buildings");

  useEffect(() => {
    load({});
  }, []);

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: newItem });
    setSearchParams(newItem);
  };

  const handleSubmitAdvancedFilter = (params: any) => {
    setSearchParams(params);
    load({ params: params });
  };

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <VStack className="gap-2">
                <FormSearchableSelect
                  label={"Toà nhà"}
                  loadSelections={handleLoadBuildingsSelections}
                  clearable
                  placeholder="Tìm theo tên tòa nhà, địa chỉ"
                  onChange={(selected) => {
                    searchParams.BuildingName = selected?.name;
                    handleSearchChange("BuildingId", selected?.value)
                  }}
                  value={searchParams.BuildingId ? {
                    name: searchParams.BuildingName,
                    value: searchParams.BuildingId,
                  } : null}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Toà nhà có"
                  clearable
                  selections={BuildingFilterStatusOptions}
                  value={searchParams.LeaseStatusId}
                  placeholder="Chọn trạng thái toà nhà"
                  onChange={(selected) => {
                    handleSearchChange("LeaseStatusId", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Người dùng"
                  loadSelections={handleLoadUserSelections}
                  defaultLoadSelection
                  value={searchParams.UserName ? {
                    name: searchParams.UserNameLabel || searchParams.UserName,
                    value: searchParams.UserName,
                  } : null}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.UserNameLabel = selected?.name;
                    handleSearchChange("UserName", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  loadSelections={handleLoadStaffSelections}
                  defaultLoadSelection
                  value={searchParams.Employee ? {
                    name: searchParams.EmployeeLabel || searchParams.Employee,
                    value: searchParams.Employee,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.EmployeeLabel = selected?.name;
                    handleSearchChange("Employee", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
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
            </VStack>
          </Container>
          <BuildingAdvancedFilter
            isOpen={showAdvancedFilter}
            onClose={() => setShowAdvancedFilter(false)}
            searchParams={searchParams}
            submitSearchParams={handleSubmitAdvancedFilter}
          />
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            contentHeader={<BuildingSummary data={metaData} />}
            data={data}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemRenderer={Item}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="buildingFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalRecords}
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

const BuildingAdvancedFilter = (props: {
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
  const [commonAmenityOptions, setCommonAmenityOptions] = useState<any>([]);
  const { group: groupedProperties, map: idToProperty } = useProperties();


  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

  const handleSearchParams = () => {
    submitSearchParams({ ...searchParams });
    onClose();
  };

  useEffect(() => {
    setCommonAmenityOptions(
      (groupedProperties[2] || []).map((item: any) => {
        const option = {
          name: item.Name,
          value: item.Id.toString(),
        };
        return option;
      })
    );
  }, []);

  return (
    <AdvancedFilter
      onSubmit={handleSearchParams}
      onReset={() => setSearchParams({})}
      isOpen={isOpen}
      onClose={onClose}
      title="Bộ lọc toà nhà"
    >
      <VStack className="gap-6">
        <VStack className="gap-3">
          <FormSearchableSelect
            label={"Toà nhà"}
            loadSelections={handleLoadBuildingsSelections}
            clearable
            placeholder="Tìm theo tên tòa nhà, địa chỉ"
            onChange={(selected) => {
              const newSearchParams = {
                ...searchParams,
                BuildingId: selected?.value,
                BuildingName: selected?.name,
              };

              setSearchParams(newSearchParams);
            }}
            value={searchParams.BuildingId ? {
              name: searchParams.BuildingName,
              value: searchParams.BuildingId,
            } : null}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSelect
            label="Toà nhà có"
            clearable
            selections={BuildingFilterStatusOptions}
            value={searchParams.LeaseStatusId}
            placeholder="Chọn trạng thái toà nhà"
            onChange={(selected) => {
              const newItem = {
                ...searchParams,
                LeaseStatusId: selected?.value,
              };
              setSearchParams(newItem);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Người dùng"
            value={searchParams.UserName ? {
              name: searchParams.UserNameLabel || searchParams.UserName,
              value: searchParams.UserName,
            } : null}
            placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
            clearable
            loadSelections={handleLoadUserSelections}
            onChange={(selected) => {
              const newSearchParams = {
                ...searchParams,
                UserName: selected?.value,
                UserNameLabel: selected?.name,
              };
              setSearchParams(newSearchParams);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Nhân viên"
            loadSelections={handleLoadStaffSelections}
            value={searchParams.Employee ? {
              name: searchParams.EmployeeLabel || searchParams.Employee,
              value: searchParams.Employee,
            } : null}
            placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
            clearable
            onChange={(selected) => {
              const newSearchParams = {
                ...searchParams,
                Employee: selected?.value,
                EmployeeLabel: selected?.name,
              };
              setSearchParams(newSearchParams);
            }}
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
              searchParams.StreetId = null;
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
              searchParams.StreetId = null;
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
            value={searchParams.StreetId}
            selections={idToDistrict[searchParams.DistrictId]?.streets?.map(
              (ward: any) => ({ name: ward.Name, value: ward.Id })
            )}
            clearable
            placeholder="Chọn đường/phố"
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
            onChange={(selected) => {
              setSearchParams({ ...searchParams, StreetId: selected?.value });
            }}
          />
          <FormInput
            label="ID toà nhà"
            placeholder="Tìm theo số ID"
            bgColor="white"
            clearable
            value={searchParams.Keyword}
            onChange={(value) => {
              const newSearchParams = {
                ...searchParams,
                Keyword: value,
              };
              setSearchParams(newSearchParams);
            }}
          />
        </VStack>
        <PriceFilter
          onChange={(value) => {
            searchParams.PriceMin = value?.from;
            searchParams.PriceMax = value?.to;
            searchParams.pricePreset = value?.pricePreset;
            setSearchParams({ ...searchParams });
            if (!value || value.pricePreset === "all") {
              // handleSearchTagChange("Price", null);
            } else {
              // if (value.pricePreset === "custom") {
              //   handleSearchTagChange(
              //     "Price",
              //     `${currencyFormat(searchParams.PriceMin)} - ${currencyFormat(
              //       searchParams.PriceMax
              //     )}`
              //   );
              // } else {
              //   handleSearchTagChange(
              //     "Price",
              //     priceRangeMap[value.pricePreset].name
              //   );
              // }
            }
          }}
          value={{
            pricePreset: searchParams.pricePreset,
            to: searchParams.PriceMax,
            from: searchParams.PriceMin,
          }}
        />
        <FormSelect
          label="Diện tích"
          selections={areaOptions}
          clearable
          value={
            isPresent(searchParams.AcreageMax) ||
            isPresent(searchParams.AcreageMin)
              ? [searchParams.AcreageMin, searchParams.AcreageMax].join("-")
              : null
          }
          placeholder="Chọn khoảng diện tích"
          onChange={(selected) => {
            const [AcreageMin, AcreageMax] = selected?.value?.split("-") || [];

            const newItem = {
              ...searchParams,
              AcreageMin: AcreageMin,
              AcreageMax: AcreageMax,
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
          value={searchParams.TypeIds}
          onChange={(value) => {
            const newItem = {
              ...searchParams,
              TypeIds: value,
            };
            setSearchParams(newItem);
          }}
          selections={roomTypeOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Chính sách"
          selections={chinhSachOptions}
          value={searchParams.Policies}
          onChange={(value) => {
            const newItem = {
              ...searchParams,
              Policies: value,
            };
            setSearchParams(newItem);
          }}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Tiện ích chung"
          maxShow={4}
          selections={commonAmenityOptions}
          value={searchParams.CommonAmenities}
          onChange={(value) => {
            const newItem = {
              ...searchParams,
              CommonAmenities: value,
            };
            setSearchParams(newItem);
          }}
        />
      </VStack>
    </AdvancedFilter>
  );
};

export const PriceFilter = (props: {
  onChange?: (value?: {from: number, to: number, pricePreset: string} | null) => void,
  value?: {from: number, to: number, pricePreset: string} | null
}) => {
  const { value, onChange } = props;
  const [data, setData] = useState<any>({
    pricePreset: "all",
  });

  useEffect(() => {
    setData({pricePreset: value?.pricePreset || 'all', to: value?.to, from: value?.from})
  }, [value?.to, value?.from, value?.pricePreset])

  const handleRangeSliderChange = (from: number, to: number) => {
    setData({
      pricePreset: "custom",
      from,
      to,
    });

    onChange?.({from: from, to: to, pricePreset: 'custom'})
  };

  const handleChangePreset = (value: string) => {
    const newSearchParams = {
      ...data,
      pricePreset: value,
    };
    if (value === "all") {
      newSearchParams.from = null;
      newSearchParams.to = null;
    } else if (value === "custom") {
      if (!newSearchParams.from) newSearchParams.from = 0;
      if (!newSearchParams.to) newSearchParams.to = 20000000;
    } else {
      const [from, to] = value.split("-");
      newSearchParams.from = parseInt(from);
      newSearchParams.to = parseInt(to);
    }

    onChange?.(newSearchParams.pricePreset === 'all' ? null : {from: newSearchParams.from, to: newSearchParams.to, pricePreset: newSearchParams.pricePreset})

    setData(newSearchParams);
  };

  return (
    <VStack className="gap-3">
      <FormRadio
        containerItemStyle={{ marginTop: 12 }}
        multiline
        uninline
        label="Giá phòng"
        value={data.pricePreset}
        selections={priceRange}
        onChange={handleChangePreset}
      />
      {data.pricePreset !== 'all' && <><HStack className="gap-3">
        <FormInput
          value={currencyFormat(data.from)}
          className="flex-1"
          bgColor="white"
          leftSlot={<Text className="text-sm">Từ</Text>}
        />
        <FormInput
          value={currencyFormat(data.to)}
          className="flex-1"
          bgColor="white"
          leftSlot={<Text className="text-sm">Đến</Text>}
        />
      </HStack>
      <SliderRange
        min={0}
        max={20000000}
        from={data.from}
        to={data.to}
        onChange={handleRangeSliderChange}
      /></>}
    </VStack>
  );
};

export const SliderRange = (props: {
  min?: number;
  max?: number;
  from: number;
  to: number;
  onChange: (from: number, to: number) => void;
}) => {
  const { min = 0, max = 100, onChange, from, to } = props;
  const [range, setRange] = useState([0, 100]);
  useEffect(() => {
    if ((from === 0 || from) && (to === 0 || to))
      setRange([Math.round((from * 100) / max), Math.round((to * 100) / max)]);
  }, [from, to]);

  const handleChange = (index: number, value: number) => {
    if (
      (index === 0 && range[1] <= value) ||
      (index === 1 && range[0] >= value)
    )
      return;
    const newRange = [...range];
    newRange[index] = value;
    setRange(newRange);
    onChange?.(
      Math.round((max * newRange[0]) / 100),
      Math.round((max * newRange[1]) / 100)
    );
  };
  return (
    <HStack className="mt-3 relative w-full">
      <Box className="absolute w-full h-1 rounded-full bg-[#96969E]" />
      <Box
        style={{
          left: `${range[0]}%`,
          right: `${100 - range[1]}%`,
        }}
        className="absolute h-1 bg-[#2AC6C5] rounded-full"
      />
      <Slider
        defaultValue={30}
        size="md"
        className=" absolute flex-1"
        value={range[0]}
        step={2.5}
        orientation="horizontal"
        isDisabled={false}
        onChange={(value) => handleChange(0, value)}
        isReversed={false}
        style={{
          top: 0,
        }}
      >
        <SliderTrack className="opacity-0">
          <SliderFilledTrack />
        </SliderTrack>
        <SliderThumb
          style={{
            top: -6,
            backgroundColor: "#2AC6C5",
            zIndex: 50,
          }}
        />
      </Slider>
      <Slider
        defaultValue={30}
        step={2.5}
        size="md"
        orientation="horizontal"
        value={range[1]}
        className="absolute flex-1"
        onChange={(value) => handleChange(1, value)}
        isDisabled={false}
        style={{
          top: 0,
        }}
      >
        <SliderTrack className="opacity-0">
          <SliderFilledTrack />
        </SliderTrack>
        <SliderThumb
          style={{
            backgroundColor: "#2AC6C5",
            top: -6,
          }}
        />
      </Slider>
    </HStack>
  );
};

const formatNumber = (value: number | string | undefined) =>
  !value ? "0" : value.toString().padStart(2, "0");
const getPercent = (value: number, total: number) =>
  Math.round((value * 100) / total);

export function BuildingSummary(props: any) {
  const data = props.data || {};
  const apartmentSummaryPercent: any = {
    vacant: data.ApartmentTotal
      ? getPercent(data.VacantTotal, data.ApartmentTotal)
      : 0,
    pendingVacancy: data.ApartmentTotal
      ? getPercent(data.PendingVacancyTotal, data.ApartmentTotal)
      : 0,
    hold: data.ApartmentTotal
      ? getPercent(data.HoldTotal, data.ApartmentTotal)
      : 0,
  };

  apartmentSummaryPercent.occupied = data.ApartmentTotal
    ? 100 -
      apartmentSummaryPercent.vacant -
      apartmentSummaryPercent.hold -
      apartmentSummaryPercent.pendingVacancy
    : 0;

  return (
    <VStack className="bg-bg-1 rounded-xl p-3 gap-3 w-full mb-6">
      <HStack className="justify-between">
        <BuildingSummaryFirstItem number={data.ApartmentTotal} title="Phòng" />
        <BuildingSummaryFirstItem number={data.UserTotal} title="Người dùng" />
        <BuildingSummaryFirstItem number={data.EmployeeTotal} title="Nhân viên" />
      </HStack>

      <HStack className="justify-between pr-3">
        <BuildingSummarySecondItem
          percent={`~${apartmentSummaryPercent.vacant}%`}
          number={data.VacantTotal}
          title="P. Đang trống"
          color={RoomStatus.trong.color}
        />

        <BuildingSummarySecondItem
          percent={`~${apartmentSummaryPercent.pendingVacancy}%`}
          number={data.PendingVacancyTotal}
          title="P. Sắp trống"
          color={RoomStatus.sapTrong.color}
        />

        <BuildingSummarySecondItem
          percent={`~${apartmentSummaryPercent.hold}%`}
          number={data.HoldTotal}
          title="P. Đang cọc"
          color={RoomStatus.dangCoc.color}
        />

        <BuildingSummarySecondItem
          percent={`~${apartmentSummaryPercent.occupied}%`}
          number={data.OccupiedTotal}
          title="P. Đang ở"
          color={RoomStatus.dangO.color}
        />
      </HStack>
    </VStack>
  );
}

function BuildingSummaryFirstItem(props: { title: string; number: string }) {
  return (
    <VStack className="items-center flex-1">
      <Text className="font-mon-bold text-lg text-primary">{props.number}</Text>
      <Text className="text-xs">{props.title}</Text>
    </VStack>
  );
}

function BuildingSummarySecondItem(props: {
  title: string;
  number: string;
  color: string;
  percent: string;
}) {
  return (
    <VStack className="items-center gap-1">
      <HStack className="relative ">
        <HStack className="font-medium items-center gap-1">
          <Text style={{ color: props.color }}>{props.number}</Text>
          <View>
            <View
              className="flex items-center  p-0 rounded relative"
              style={{ padding: 1, backgroundColor: "#E7EDEF" }}
            >
              <View className="absolute left-0 -ml-1 top-1 w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-[#E7EDEF]"></View>
                <Text className="text-primary text-[12px] m-0 p-0 leading-0 ">
                  {props.percent}
                </Text>
              </View>
          </View>
        </HStack>
        
      </HStack>
      <Text className="text-xs text-wrap">{props.title}</Text>
    </VStack>
  );
}
export const Item = (props: { item: any }) => {
  const item = props.item;
  const navigateToBuildingDetail = (params?: any) => {
    router.navigate({ pathname: "/(private)/(tabs)/more/building-map" });
  };

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-4 w-full">
        <HStack className="flex-1 justify-center gap-2">
          <TouchableOpacity className="w-1/4 " onPress={navigateToBuildingDetail}>
            <VStack className=" gap-2 rounded w-full h-full items-center justify-center bg-[#F8F5F1]">
              <SvgIcon name="building" />
              <Text className="text-xs">ID: {item.Id}</Text>
            </VStack>
          </TouchableOpacity>
          <VStack className="flex-1 gap-2">
          <TouchableOpacity onPress={navigateToBuildingDetail}>
              <Text className="text-sm font-medium text-primary-0">
                {item.Name}
              </Text>
            </TouchableOpacity>
            <Text className="text-sm">
              {item.Address}
            </Text>
            <HStack className="justify-between">
              <TouchableOpacity onPress={() => openLink(item.Url)}>
                <HStack className="items-center gap-1">
                  <SvgIcon
                    name="browser"
                    width={16}
                    height={16}
                    color={Colors.default.secondary}
                  />
                  <Text className="text-secondary-0  text-sm font-medium underline">
                    Xem trên web
                  </Text>
                </HStack>
              </TouchableOpacity>
              {/* <HStack className="items-center gap-1">
                <SvgIcon name="map" color={Colors.default.primary} />
                <Text className="text-primary text-sm font-medium underline">
                  Xem sơ đồ
                </Text>
              </HStack> */}
            </HStack>
          </VStack>
        </HStack>
        <XDivider />
        <VStack className="gap-3 flex-1 w-full">
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/4 text-text-extra">Giá thuê</Text>
            <Text className="flex-1 text-sm">{currencyFormat(item.PriceMin)} - {currencyFormat(item.PriceMax)}</Text>
          </HStack>
          <VStack className="gap-1">
            <HStack className="gap-3 items-center justify-between">
              <Text className="text-sm w-1/4 text-text-extra">Số phòng</Text>
              <Text className="flex-1 text-sm">{item.ApartmentTotal} phòng</Text>
            </HStack>
          </VStack>
          <VStack className="gap-1">
            <HStack className="gap-3 justify-between">
              <Text className="text-sm w-1/4 text-text-extra">Chi tiết</Text>
              <Text className="flex-1 text-sm">
                <ReactText
                  onPress={() =>
                    navigateToBuildingDetail({ roomStatus: "trong" })
                  }
                  className="font-medium"
                  style={{
                    color: RoomStatus.trong.color,
                  }}
                >
                  {formatNumber(item.VacantTotal)} phòng <ReactText>Đang trống</ReactText>
                </ReactText>
                ,{" "}
                <ReactText
                  onPress={() =>
                    navigateToBuildingDetail({ roomStatus: "sapTrong" })
                  }
                  className="font-medium"
                  style={{
                    color: RoomStatus.sapTrong.color,
                  }}
                >
                  {formatNumber(item.PendingVacancyTotal)} phòng <ReactText>Sắp trống</ReactText>
                </ReactText>
                ,{" "}
                <ReactText
                  onPress={() =>
                    navigateToBuildingDetail({ roomStatus: "dangCoc" })
                  }
                  className="font-medium"
                  style={{
                    color: RoomStatus.dangCoc.color,
                  }}
                >
                  {formatNumber(item.HoldTotal)} phòng <ReactText>Đang cọc</ReactText>
                </ReactText>
                ,{" "}
                <ReactText
                  onPress={() =>
                    navigateToBuildingDetail({ roomStatus: "dangO" })
                  }
                  className="font-medium"
                  style={{
                    color: RoomStatus.dangO.color,
                  }}
                >
                  {formatNumber(item.OccupiedTotal)} phòng <ReactText>Đang ở</ReactText>
                </ReactText>
              </Text>
            </HStack>
          </VStack>
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/4 text-text-extra">Người dùng</Text>
            <HStack className="gap-2 flex-1">
              {item.Managers?.map((user: any) => (
                <UserNavigate key={user.UserName} item={{name: user.FullName, value: user.UserName}}/>
              ))}

            </HStack>
          </HStack>
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/4 text-text-extra">Nhân viên</Text>
            <UserNavigate type="staff" className="flex-1" item={{name: item.Employee.UserName, value: item.Employee.UserName}}/>
          </HStack>

          <Button action="disabled" onPress={() => navigateToBuildingDetail()}>
            <ButtonText className="text-primary-0 text-sm font-medium">
              Xem chi tiết
            </ButtonText>
            <SvgIcon name={"next"} color={Colors.default.primary} />
          </Button>
        </VStack>
      </VStack>
    </Box>
  );
};

const RevMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  item?: any;
}) => {
  const { item } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Tạo cơ hội",
      icon: "starAdd",
      to: "/(private)/new-opportunity",
    },
    {
      name: "Sửa",
      icon: "edit",
      to: "/(private)/new-revenue",
    },

    {
      name: "Xoá",
      icon: "trashOutline",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1 items-center">
          <SvgIcon name="star" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{item?.code}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
