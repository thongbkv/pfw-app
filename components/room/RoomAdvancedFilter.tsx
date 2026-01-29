import {
  VStack,
  // Image
} from "../ui";
import { users } from "@/api/sampleData";
import { useCallback, useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { useAddress } from "@/hooks/useAddress";
import {
  areaOptions,
  chinhSachOptions,
  chinhSachOptionsMap,
  huongNhinOption,
  huongNhinOptionMap,
  levelOptions,
  levelOptionsMap,
  noiThatOptions,
  priceRangeMap,
  roomOrderOptions,
  RoomStatus,
  roomTypeOptions,
  roomTypeOptionsMap,
  soNguoiOToiDaOptions,
  soNguoiOToiDaOptionsMap,
  soPhongTamOptions,
  soPhongTamOptionsMap,
  tienIchChungOptions,
  tienNghiOptions,
} from "@/constants/room";
import AdvancedFilter from "../commons/AdvancedFilter";
import FormInput from "../FormInput";
import FormCheckbox from "../FormCheckbox";
import { PriceFilter } from "../building/BuildingList";
import {
  currencyFormat,
  handleLoadBuildingsSelections,
  handleLoadStaffSelections,
  handleLoadStreetsSelections,
  handleLoadUserSelections,
  handleLoadWardsSelections,
  isPresent,
} from "@/utils";
import { getProperties } from "@/api/main/room";
import useToast from "@/hooks/useToast";
import { useProperties } from "@/hooks/useProperties";
import { useAddressV2 } from "@/hooks/useAddressV2";

export const RoomAdvancedFilter = (props: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: any;
  searchParamTags: any;
  submitSearchParams: any;
}) => {
  const {
    isOpen,
    onClose,
    searchParams: givenSearchParams,
    submitSearchParams,
    searchParamTags: givenSearchParamTags,
  } = props;

  const { show: showToast } = useToast();
  const [searchParams, setSearchParams] = useState<any>(givenSearchParams);
  const [searchParamTags, setSearchParamTags] =
    useState<any>(givenSearchParamTags);
  const [commonAmenityOptions, setCommonAmenityOptions] = useState<any>([]);
  const [furnitureOptions, setFurnitureOptions] = useState<any>([]);
  const [convenienceOptions, setConvenienceOptions] = useState<any>([]);
  const { group: groupedProperties, map: idToProperty } = useProperties();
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
    setCommonAmenityOptions(
      (groupedProperties[2] || []).map((item: any) => {
        const option = {
          name: item.Name,
          value: item.Id.toString(),
        };
        return option;
      })
    );
    setFurnitureOptions(
      (groupedProperties[4] || []).map((item: any) => {
        const option = {
          name: item.Name,
          value: item.Id.toString(),
        };
        return option;
      })
    );
    setConvenienceOptions(
      (groupedProperties[5] || []).map((item: any) => {
        const option = {
          name: item.Name,
          value: item.Id.toString(),
        };
        return option;
      })
    );
  }, [groupedProperties]);

  useEffect(() => {
    setSearchParamTags(givenSearchParamTags);
  }, [givenSearchParamTags]);

  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

  const handleSearchParams = () => {
    submitSearchParams({ ...searchParams }, searchParamTags);
    onClose();
  };

  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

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
      title="Bộ lọc phòng"
    >
      <VStack className="gap-6">
        <VStack className="gap-3">
          <FormSearchableSelect
            label={"Toà nhà"}
            loadSelections={handleLoadBuildingsSelections}
            clearable
            placeholder="Tìm theo tên tòa nhà, địa chỉ"
            onChange={(selected) => {
              searchParams.BuildingName = selected?.name;
              handleSearchTagChange("BuildingId", selected?.name);
              handleSearchChange("BuildingId", selected?.value, selected?.name);
            }}
            value={
              searchParams.BuildingId
                ? {
                  value: searchParams.BuildingId,
                  name: searchParams.BuildingName,
                }
                : null
            }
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
              searchParams.StreetName = selected?.name;
              handleSearchTagChange("StreetId", selected?.name);

              handleSearchChange("StreetId", selected?.value, selected?.name);
            }}
          />

          <FormSelect
            label="Trạng thái"
            selections={Object.keys(RoomStatus).map((key) => {
              return {
                value: RoomStatus[key].code,
                name: RoomStatus[key].name,
                icon: RoomStatus[key].icon ?? "dot",
                iconColor: RoomStatus[key].color,
              };
            })}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
            value={searchParams.LeaseStatusId}
            placeholder="Chọn trạng thái thuê"
            clearable
            onChange={(selected) => {
              handleSearchTagChange("LeaseStatusId", selected?.name);

              handleSearchChange(
                "LeaseStatusId",
                selected?.value,
                selected?.name
              );
            }}
          />

          <FormDateRange
            onChange={(value) => {
              if (value) {
                const [from, to] = value.split(" - ");
                searchParams.FromDate = from;

                // searchParams.FromDate = formatDate(from, {valueFormat: DATE_FORMAT, outputFormat: UPDATE_DATE_FORMAT})
                handleSearchChange("ToDate", to);
              } else {
                searchParams.FromDate = null;
                handleSearchChange("ToDate", null);
              }
              handleSearchTagChange("Date", value);
            }}
            value={
              searchParams.FromDate && searchParams.ToDate
                ? [searchParams.FromDate, searchParams.ToDate].join(" - ")
                : null
            }
            label="Ngày tác động"
            placeholder="Chọn khoảng ngày"
            clearable
          />
          <FormInput
            label="ID phòng"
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
          <FormSelect
            label="Sắp xếp theo"
            selections={roomOrderOptions}
            value={searchParams.OrderId}
            placeholder="Chọn cách sắp xếp"
            clearable
            onChange={(selected) => {
              handleSearchTagChange("OrderId", selected?.name);

              handleSearchChange("OrderId", selected?.value, selected?.name);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Người dùng"
            loadSelections={handleLoadUserSelections}
            defaultLoadSelection
            value={searchParams.UserName}
            placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
            clearable
            onChange={(selected) => {
              handleSearchTagChange("UserName", selected?.name);
              handleSearchChange("UserName", selected?.value, selected?.name);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
          />
          <FormSearchableSelect
            label="Nhân viên"
            loadSelections={handleLoadStaffSelections}
            defaultLoadSelection
            value={searchParams.WorkerName}
            placeholder="Tìm theo họ tên, tên đăng nhập"
            clearable
            onChange={(selected) => {
              handleSearchTagChange("WorkerName", selected?.name);
              handleSearchChange("WorkerName", selected?.value, selected?.name);
            }}
            selectedBackgroundColor="white"
            inputBackgroundColor="white"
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
          value={
            isPresent(searchParams.AcreageMax) ||
              isPresent(searchParams.AcreageMin)
              ? [searchParams.AcreageMin, searchParams.AcreageMax].join("-")
              : null
          }
          clearable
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
          value={searchParams.TypeId}
          onChange={(value) => {
            roomTypeOptions.forEach((item) => {
              delete searchParamTags[`TypeId_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`TypeId_${item}`] = roomTypeOptionsMap[item].name;
            });
            handleSearchTagChange(
              `TypeId_${value[0]}`,
              roomTypeOptionsMap[value[0]]?.name
            );

            handleSearchChange("TypeId", value);
          }}
          selections={roomTypeOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số tầng"
          value={searchParams.FloorId}
          onChange={(value) => {
            levelOptions.forEach((item) => {
              delete searchParamTags[`FloorId_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`FloorId_${item}`] = levelOptionsMap[item].name;
            });
            handleSearchTagChange(
              `FloorId_${value[0]}`,
              levelOptionsMap[value[0]]?.name
            );

            handleSearchChange("FloorId", value);
          }}
          selections={levelOptions}
          colspan={3}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Hướng nhìn"
          value={searchParams.DirectionId}
          onChange={(value) => {
            huongNhinOption.forEach((item) => {
              delete searchParamTags[`DirectionId_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`DirectionId_${item}`] =
                huongNhinOptionMap[item].name;
            });
            handleSearchTagChange(
              `DirectionId_${value[0]}`,
              huongNhinOptionMap[value[0]]?.name
            );
            handleSearchChange("DirectionId", value);
          }}
          selections={huongNhinOption}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số phòng tắm"
          value={searchParams.BathRoomNumber}
          onChange={(value) => {
            soPhongTamOptions.forEach((item) => {
              delete searchParamTags[`BathRoomNumber_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`BathRoomNumber_${item}`] =
                soPhongTamOptionsMap[item].name;
            });
            handleSearchTagChange(
              `BathRoomNumber_${value[0]}`,
              soPhongTamOptionsMap[value[0]]?.name
            );
            handleSearchChange("BathRoomNumber", value);
          }}
          selections={soPhongTamOptions}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Số người ở tối đa"
          selections={soNguoiOToiDaOptions}
          value={searchParams.OccupancyMax}
          onChange={(value) => {
            soNguoiOToiDaOptions.forEach((item) => {
              delete searchParamTags[`OccupancyMax_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`OccupancyMax_${item}`] =
                soNguoiOToiDaOptionsMap[item].name;
            });
            handleSearchTagChange(
              `OccupancyMax_${value[0]}`,
              soNguoiOToiDaOptionsMap[value[0]]?.name
            );
            handleSearchChange("OccupancyMax", value);
          }}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Chính sách"
          selections={chinhSachOptions}
          value={searchParams.Policy}
          onChange={(value) => {
            chinhSachOptions.forEach((item) => {
              delete searchParamTags[`Policy_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`Policy_${item}`] =
                chinhSachOptionsMap[item].name;
            });
            handleSearchTagChange(
              `Policy_${value[0]}`,
              chinhSachOptionsMap[value[0]]?.name
            );
            handleSearchChange("Policy", value);
          }}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          label="Tiện ích chung"
          maxShow={4}
          selections={commonAmenityOptions}
          value={searchParams.CommonAmenity}
          onChange={(value) => {
            commonAmenityOptions.forEach((item: any) => {
              delete searchParamTags[`CommonAmenity_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`CommonAmenity_${item}`] =
                idToProperty[item.toString()].Name;
            });
            handleSearchTagChange(
              `CommonAmenity_${value[0]}`,
              idToProperty[value[0]]?.Name
            );
            handleSearchChange("CommonAmenity", value);
          }}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          maxShow={4}
          label="Nội thất"
          selections={furnitureOptions}
          value={searchParams.Furniture}
          onChange={(value) => {
            furnitureOptions.forEach((item: any) => {
              delete searchParamTags[`Furniture_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`Furniture_${item}`] =
                idToProperty[item.toString()].Name;
            });
            handleSearchTagChange(
              `Furniture_${value[0]}`,
              idToProperty[value[0]]?.Name
            );
            handleSearchChange("Furniture", value);
          }}
        />
        <FormCheckbox
          uninline
          containerItemStyle={{ marginTop: 12 }}
          maxShow={4}
          label="Tiện nghi"
          selections={convenienceOptions}
          value={searchParams.Convenience}
          onChange={(value) => {
            convenienceOptions.forEach((item: any) => {
              delete searchParamTags[`Convenience_${item.value}`];
            });
            value.forEach((item) => {
              searchParamTags[`Convenience_${item}`] =
                idToProperty[item.toString()].Name;
            });
            handleSearchTagChange(
              `Convenience_${value[0]}`,
              idToProperty[value[0]]?.Name
            );
            handleSearchChange("Convenience", value);
          }}
        />
      </VStack>
    </AdvancedFilter>
  );
};
