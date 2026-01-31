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
import { useCallback, useEffect, useMemo, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";
import { BuildingFilterStatusOptions } from "@/constants/building";
import {
  areaOptions,
  chinhSachOptions,
  chinhSachOptionsMap,
  priceRange,
  priceRangeMap,
  RoomStatus,
  roomTypeOptions,
  roomTypeOptionsMap,
} from "@/constants/room";
import AdvancedFilter from "../commons/AdvancedFilter";
import FormCheckbox from "../FormCheckbox";
import FormInput from "../FormInput";
import FormRadio from "../FormRadio";
import { useAddress } from "@/hooks/useAddress";
import {
  currencyFormat,
  formatDate,
  handleLoadBuildingsSelections,
  handleLoadStaffSelections,
  handleLoadStreetsSelections,
  handleLoadUserSelections,
  handleLoadWardsSelections,
  isPresent,
  openLink,
} from "@/utils";
import UserNavigate from "../commons/UserNavigate";
import useListData from "@/hooks/useListData";
import { getBuildings } from "@/api/main/building";
import { useProperties } from "@/hooks/useProperties";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import { ShareMenu } from "./BuildingDetail";
import { useAddressV2 } from "@/hooks/useAddressV2";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [searchParamTags, setSearchParamTags] = useState<any>({});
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

  const processSearchParams = (params: any) => {
    if (params.TypeIds) {
      params.TypeIds = params.TypeIds.map((item: number) => item.toString());
    }
    return params;
  };

  const handleSubmitAdvancedFilter = (params: any) => {
    setSearchParams(params);
    load({ params: params });
  };

  const searchParamsTagList = useMemo(
    () => buildListFilterNames(searchParamTags),
    [searchParamTags]
  );

  const handleClearTag = (tag: any) => {
    if (Array.isArray(tag.field)) {
      tag.field.forEach((f: any) => {
        delete searchParams[f];
      });
      (Array.isArray(tag.listField) ? tag.listField : [tag.listField]).forEach(
        (f: any) => {
          delete searchParamTags[f];
        }
      );
    } else {
      (Array.isArray(tag.listField) ? tag.listField : [tag.listField]).forEach(
        (f: any) => {
          delete searchParamTags[f];
        }
      );
      searchParams[tag.field] = searchParams[tag.field].filter(
        (id: string) => id.toString() !== tag.value.toString()
      );
    }
    setSearchParamTags({ ...searchParamTags });
    setSearchParams({ ...searchParams });
    load({ params: serializeSearchParams(searchParams) });
  };

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer
        refreshing={reloading}
        onRefresh={reload}
        stickyHeaderIndices={[1]}
        className="pt-0"
      >
        <Container className="pt-6">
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
              value={searchParams.EmployeeName ? {
                name: searchParams.EmployeeLabel || searchParams.EmployeeName,
                value: searchParams.EmployeeName,
              } : null}
              placeholder="Tìm theo họ tên, tên đăng nhập"
              clearable
              onChange={(selected) => {
                searchParams.EmployeeLabel = selected?.name;
                handleSearchChange("EmployeeName", selected?.value)
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
          </VStack>
        </Container>
        <Container className="pt-0 bg-[#F4F4F4] py-4">
          <TouchableOpacity onPress={() => setShowAdvancedFilter(true)}>
            <HStack className="gap-1">
              <SvgIcon name="advanceFilter" color={Colors.default.primary} />
              <Text className="underline text-primary-0 font-medium">
                Mở rộng điều kiện lọc
              </Text>
            </HStack>
          </TouchableOpacity>
        </Container>
        <Container className="pt-0 mb-6">
          <VStack className="gap-3">
            <VStack className="gap-2">
              <HStack className="flex-wrap gap-2">
                {searchParamsTagList.map((tag, index) => (
                  <Box
                    key={index}
                    className="flex-row items-center gap-1 border rounded-lg border-primary-0 p-2"
                  >
                    <Text className="text-primary">{tag.label}</Text>
                    <TouchableOpacity onPress={() => handleClearTag(tag)}>
                      <SvgIcon
                        name="close"
                        width={20}
                        height={20}
                        color={Colors.default.primary}
                      />
                    </TouchableOpacity>
                  </Box>
                ))}
              </HStack>
            </VStack>
          </VStack>
        </Container>
        <BuildingAdvancedFilter
          isOpen={showAdvancedFilter}
          onClose={() => setShowAdvancedFilter(false)}
          searchParams={searchParams}
          searchParamTags={searchParamTags}
          submitSearchParams={(
            newSearchParams: any,
            newSearchParamTags: any
          ) => {
            setSearchParams(newSearchParams);
            setSearchParamTags(newSearchParamTags);
            load({ params: serializeSearchParams(newSearchParams) });
          }}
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
      </ContentContainer>
    </SafeContainer>
  );
}

const BuildingAdvancedFilter = (props: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: any;
  submitSearchParams: any;
  searchParamTags: any;
}) => {
  const {
    isOpen,
    onClose,
    searchParams: givenSearchParams,
    submitSearchParams,
    searchParamTags: givenSearchParamTags,
  } = props;

  const [searchParams, setSearchParams] = useState<any>(givenSearchParams);
  const [commonAmenityOptions, setCommonAmenityOptions] = useState<any>([]);
  const { group: groupedProperties, map: idToProperty } = useProperties();
  const [searchParamTags, setSearchParamTags] =
    useState<any>(givenSearchParamTags);

  const {
    cities,
    districts,
    fetchDistricts,
  } = useAddressV2();

  useEffect(() => {
    if (searchParams.CityId) {
      fetchDistricts(searchParams.CityId);
    }
  }, [searchParams.CityId]);


  const loadWardsSelections = useCallback((keyword?: string) => {
    if (!searchParams.CityId) {
      return Promise.resolve([]);
    }
    return handleLoadWardsSelections(keyword, searchParams.CityId, searchParams.DistrictId);
  }, [searchParams.CityId, searchParams.DistrictId])

  const loadStreetsSelections = useCallback((keyword?: string) => {
    if (!searchParams.CityId) {
      return Promise.resolve([]);
    }
    return handleLoadStreetsSelections(keyword, searchParams.CityId, searchParams.DistrictId);
  }, [searchParams.CityId, searchParams.DistrictId])


  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

  const handleSearchParams = () => {
    submitSearchParams({ ...searchParams }, searchParamTags);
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
  }, [groupedProperties]);

  const handleSearchChange = (
    field: string,
    value: any,
    name?: string | null
  ) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };

    setSearchParams(newItem);
  };

  const handleSearchTagChange = (field: string, label: string | null) => {
    searchParamTags[field] = label;
    setSearchParamTags({ ...searchParamTags });
  };

  return (
    <AdvancedFilter
      onSubmit={handleSearchParams}
      onReset={() => {
        setSearchParams({});
        setSearchParamTags({});
      }}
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
            value={searchParams.EmployeeName ? {
              name: searchParams.EmployeeLabel || searchParams.EmployeeName,
              value: searchParams.EmployeeName,
            } : null}
            placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
            clearable
            onChange={(selected) => {
              const newSearchParams = {
                ...searchParams,
                EmployeeName: selected?.value,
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
              searchParams.DistrictId = null;
              searchParams.WardId = null;
              searchParams.StreetId = null;
              searchParamTags.DistrictId = null;
              searchParamTags.WardId = null;
              searchParamTags.StreetId = null;
              handleSearchTagChange("CityId", selected?.name);
              handleSearchChange("CityId", selected?.value, selected?.name);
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
            selections={districts.map(
              (district: any) => ({
                name: district.Name,
                value: district.Id,
              })
            )}
            onChange={(selected) => {
              searchParams.WardId = null;
              searchParams.StreetId = null;
              searchParamTags.WardId = null;
              searchParamTags.StreetId = null;
              handleSearchTagChange("DistrictId", selected?.name);

              handleSearchChange("DistrictId", selected?.value, selected?.name);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Phường/Xã"
            placeholder="Chọn phường/xã"
            value={searchParams.WardId ? {
              name: searchParams.WardName,
              value: searchParams.WardId,
            } : null}
            loadSelections={loadWardsSelections}
            onChange={(selected) => {
              searchParams.StreetId = null;
              searchParams.WardName = selected?.name;
              searchParamTags.StreetId = null;
              handleSearchTagChange("WardId", selected?.name);
              handleSearchChange("WardId", selected?.value, selected?.name);
            }}
            clearable
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Đường/Phố"
            value={searchParams.StreetId ? {
              name: searchParams.StreetName,
              value: searchParams.StreetId,
            } : null}
            loadSelections={loadStreetsSelections}
            clearable
            placeholder="Chọn đường/phố"
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
            onChange={(selected) => {
              handleSearchTagChange("StreetId", selected?.name);
              searchParams.StreetName = selected?.name;
              handleSearchChange("StreetId", selected?.value, selected?.name);
            }}
          />
          <FormInput
            label="ID toà nhà"
            placeholder="Tìm theo số ID"
            bgColor="white"
            clearable
            value={searchParams.Keyword}
            onChange={(value) => {
              handleSearchTagChange(
                "Keyword",
                isPresent(value) ? `ID: ${value}` : null
              );

              handleSearchChange(
                "Keyword",
                value,
                isPresent(value) ? `ID: ${value}` : null
              );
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
              handleSearchTagChange("Price", null);
            } else {
              if (value.pricePreset === "custom") {
                handleSearchTagChange(
                  "Price",
                  `${currencyFormat(searchParams.PriceMin)} - ${currencyFormat(
                    searchParams.PriceMax
                  )}`
                );
              } else {
                handleSearchTagChange(
                  "Price",
                  priceRangeMap[value.pricePreset].name
                );
              }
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
            handleSearchTagChange("Acreage", selected?.name);

            searchParams["AcreageMax"] = AcreageMax;
            handleSearchChange("AcreageMin", AcreageMin);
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
            roomTypeOptions.forEach((item) => {
              delete searchParamTags[`TypeIds_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`TypeIds_${item}`] = roomTypeOptionsMap[item].name;
            });
            handleSearchTagChange(
              `TypeIds_${value[0]}`,
              roomTypeOptionsMap[value[0]]?.name
            );

            handleSearchChange("TypeIds", value);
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
            chinhSachOptions.forEach((item) => {
              delete searchParamTags[`Policies_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`Policies_${item}`] =
                chinhSachOptionsMap[item].name;
            });
            handleSearchTagChange(
              `Policies_${value[0]}`,
              chinhSachOptionsMap[value[0]]?.name
            );
            handleSearchChange("Policies", value);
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
            commonAmenityOptions.forEach((item: any) => {
              delete searchParamTags[`CommonAmenities_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`CommonAmenities_${item}`] =
                idToProperty[item.toString()].Name;
            });
            handleSearchTagChange(
              `CommonAmenities_${value[0]}`,
              idToProperty[value[0]]?.Name
            );
            handleSearchChange("CommonAmenities", value);
          }}
        />
      </VStack>
    </AdvancedFilter>
  );
};

export const PriceFilter = (props: {
  onChange?: (value?: { from: number, to: number, pricePreset: string } | null) => void,
  value?: { from: number, to: number, pricePreset: string } | null
}) => {
  const { value, onChange } = props;
  const [data, setData] = useState<any>({
    pricePreset: "all",
  });

  useEffect(() => {
    setData({ pricePreset: value?.pricePreset || 'all', to: value?.to, from: value?.from })
  }, [value?.to, value?.from, value?.pricePreset])

  const handleRangeSliderChange = (from: number, to: number) => {
    setData({
      pricePreset: "custom",
      from,
      to,
    });

    onChange?.({ from: from, to: to, pricePreset: 'custom' })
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

    onChange?.(newSearchParams.pricePreset === 'all' ? null : { from: newSearchParams.from, to: newSearchParams.to, pricePreset: newSearchParams.pricePreset })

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
      <Text className="font-semibold text-lg text-primary">{props.number}</Text>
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
          <Text className="font-semibold" style={{ color: props.color }}>{props.number}</Text>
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
    router.navigate({ pathname: "/(private)/building-map", params: { id: item.Id, ...params } });
  };
  const [openShare, setOpenShare] = useState(false);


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
            <TouchableOpacity className="flex-1" onPress={navigateToBuildingDetail}>
              <Text className="flex-1 text-sm font-medium text-primary-0">
                {item.Name}
              </Text>
            </TouchableOpacity>
            <Text className="flex-1 text-sm">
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
          <TouchableOpacity onPress={() => setOpenShare(true)}>
            <SvgIcon name="threeDot" />
          </TouchableOpacity>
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
                <UserNavigate key={user.UserName} item={{ name: user.FullName, value: user.UserName }} />
              ))}

            </HStack>
          </HStack>
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/4 text-text-extra">Nhân viên</Text>
            {item.Employee && <UserNavigate type="staff" className="flex-1" item={{ name: item.Employee.UserName, value: item.Employee.UserName }} />}
          </HStack>

          <Button action="disabled" onPress={() => navigateToBuildingDetail()}>
            <ButtonText className="text-primary-0 text-sm font-medium">
              Xem chi tiết
            </ButtonText>
            <SvgIcon name={"next"} color={Colors.default.primary} />
          </Button>
        </VStack>
      </VStack>
      <ShareMenu isOpen={openShare} onClose={() => setOpenShare(false)} building={{ websiteUrl: item.Url, name: item.Name, floorUrl: item.FloorUrl }} />
    </Box>
  );
};

const fields = [
  "BuildingId",
  "LeaseStatusId",
  "CityId",
  "DistrictId",
  "WardId",
  "StreetId",
  "UserName",
  "EmployeeName",
  "Keyword",
  "PriceMin",
  "PriceMax",
  "AcreageMin",
  "AcreageMax",
  "TypeIds",
  "Policies",
  "CommonAmenities",
  "PageIndex",
  "PageSize",
];

const fieldsSet = new Set(fields);

const serializeSearchParams = (params: { [key: string]: any }) => {
  const result: any = {};
  Object.keys(params).forEach((key) => {
    if (fieldsSet.has(key) && (params[key] === 0 || params[key])) {
      let value = params[key];
      if (key === "ToDate" || key === "FromDate") {
        value = formatDate(params[key], {
          valueFormat: DATE_FORMAT,
          outputFormat: UPDATE_DATE_FORMAT,
        });
      }
      result[key] = value;
    }
  });

  return result;
};

const filterOrdered = [
  "CityId",
  "DistrictId",
  "WardId",
  "StreetId",
  "Keyword",
  "Price",
  "Acreage",
  "TypeIds_1_2_3_4_5",
  "Policies_1_2_3_4",
  "CommonAmenities",
];

const buildListFilterNames = (paramsData: any) => {
  const result: any[] = [];
  filterOrdered.forEach((field) => {
    if (field === "Date") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["FromDate", "ToDate"],
        });
      }
    } else if (field === "Price") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["PriceMin", "PriceMax"],
        });
      }
    } else if (field === "Acreage") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: ["AcreageMin", "AcreageMax"],
        });
      }
    } else if (field === "TypeIds_1_2_3_4_5") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`TypeIds_${id}`]) {
          result.push({
            listField: `TypeIds_${id}`,

            label: paramsData[`TypeIds_${id}`],
            field: "TypeIds",
            value: id,
          });
        }
      });
    } else if (field === "Policies_1_2_3_4") {
      const [fname, ...ids] = field.split("_");
      ids.forEach((id) => {
        if (paramsData[`${fname}_${id}`]) {
          result.push({
            listField: `${fname}_${id}`,

            label: paramsData[`${fname}_${id}`],
            field: fname,
            value: id,
          });
        }
      });
    } else if (field === "CityId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["CityId", "DistrictId", "WardId", "StreetId"],
          label: paramsData[field],
          field: ["CityId", "DistrictId", "WardId", "StreetId"],
        });
      }
    } else if (field === "DistrictId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["DistrictId", "WardId", "StreetId"],
          label: paramsData[field],
          field: ["DistrictId", "WardId", "StreetId"],
        });
      }
    } else if (field === "WardId") {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: ["WardId", "StreetId"],
          label: paramsData[field],
          field: ["WardId", "StreetId"],
        });
      }
    } else if (["CommonAmenities"].includes(field)) {
      const commonAmenityFields = Object.keys(paramsData).filter((f) => f.match(`${field}_`))

      commonAmenityFields.forEach((sfield) => {
        const id = sfield.split('_')[1];
        if (paramsData[`${field}_${id}`]) {
          result.push({
            listField: `${field}_${id}`,

            label: paramsData[`${field}_${id}`],
            field: field,
            value: id,
          });
        }
      });
    } else {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: [field],
        });
      }
    }
  });

  return result;
};