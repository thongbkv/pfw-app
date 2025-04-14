import { TouchableOpacity } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Badge,
  Box,
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckIcon,
  HStack,
  SvgIcon,
  Text,
  VStack,
  // Image
} from "../ui";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";
import { useAddress } from "@/hooks/useAddress";
import { RoomStatus, RoomStatusMap } from "@/constants/room";
import FormCustom from "../FormCustom";

import { Image } from "expo-image";
import { currencyFormat, handleLoadBuildingsSelections } from "@/utils";
import UserNavigate from "../commons/UserNavigate";
import useListData from "@/hooks/useListData";
import { getRoom, getRooms } from "@/api/main/room";
import { useDataSync } from "@/hooks/useDataSync";
import { buildListFilterNames, serializeSearchParams } from "./utils";
import { RoomAdvancedFilter } from "./RoomAdvancedFilter";
import useToast from "@/hooks/useToast";
import LoadingScreen from "../commons/LoadingScreen";
import { ShareMenu } from "./RoomDetail";
import FormCheckbox from "../FormCheckbox";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({
    LeaseStatusId: 5
  });
  const [searchParamTags, setSearchParamTags] = useState<any>({
    LeaseStatusId: RoomStatus.dangTrongSapTrong.name
  });
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();
  const router = useRouter();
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
  } = useListData(getRooms, "Apartments");
  const { outdatedData, markUpdated } = useDataSync();

  useEffect(() => {
    load({params: serializeSearchParams(searchParams)});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`rooms-list`]) {
        reload();
        markUpdated(`rooms-list`);
      }
    }, [outdatedData[`rooms-list`]])
  );

  const handleSearchChange = (
    field: string,
    value: any,
    name?: string | null
  ) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };

    load({ params: serializeSearchParams(newItem) });
    setSearchParams(newItem);
  };

  const handleSearchTagChange = (field: string, label: string | null) => {
    searchParamTags[field] = label;
    setSearchParamTags({ ...searchParamTags });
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
                    handleSearchTagChange("BuildingId", selected?.name);
                    handleSearchChange(
                      "BuildingId",
                      selected?.value,
                      selected?.name
                    );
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
                    handleSearchChange(
                      "CityId",
                      selected?.value,
                      selected?.name
                    );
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
                    searchParams.WardId = null;
                    searchParams.StreetId = null;
                    searchParamTags.WardId = null;
                    searchParamTags.StreetId = null;
                    handleSearchTagChange("DistrictId", selected?.name);
                    handleSearchChange(
                      "DistrictId",
                      selected?.value,
                      selected?.name
                    );
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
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
                <FormCheckbox
                  label="Gửi khách thuê"
                  value={searchParams.customerView ? ['1'] : []}
                    selections={[{name: '', value: "1"}]}
                    onChange={values => {
                      const newSearchParams = {
                        ...searchParams,
                        customerView: !!values[0],
                      };
                      setSearchParams(newSearchParams);
                    }}
                  />
                {/* <FormCustom label="Gửi khách thuê">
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
                </FormCustom> */}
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
            </VStack>
          </Container>
          <RoomAdvancedFilter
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
            data={data}
            itemRenderer={Item}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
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
                    {metaData.TotalRecords}
                  </Text>{" "}
                  phòng{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.BuildingTotal}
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
  const { item } = props;
  const { commission } = props.item;
  const medias = useMemo(
    () => JSON.parse(item.MediaJson || "[]"),
    [item.MediaJson]
  );
  const [loading, setLoading] = useState(false);
  const [isOpenShare, setIsOpenShare] = useState(false);
  const [data, setData] = useState<any>({});
  const { show: showToast } = useToast();
  const apartment = data.Apartment || {};
  const promotion = data.Promotion || {};
  const building = data.Building || {};
  
  const levelText = useMemo(() => {
    if (item.FloorNumber === -1) {
      return 'Hầm';
    } else if (item.FloorNumber === 0) {
      return 'Trệt';
    } else {
      return item.FloorNumber;
    }
  }, [item.FloorNumber])

  const onShare = () => {
    setLoading(true);
    getRoom(item.Id)
      .then((res: any) => {
        setData(res.Data);
        setIsOpenShare(true);
      })
      .catch((err) => {
        showToast({ message: err.message });
      })
      .finally(() => setLoading(false));

  }

  const navigateToDetail = () => router.navigate({pathname: "/detail-room", params: {id: item.Id}});

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <LoadingScreen show={loading} mode="dark" />
      <ShareMenu medias={medias} building={building} promotion={promotion} room={apartment} isOpen={isOpenShare} onClose={() => setIsOpenShare(false)}/>
      <VStack className="gap-3">
        <HStack className="items-center gap-3">
          <TouchableOpacity
            className="w-1/4"
            onPress={navigateToDetail}
          >
            <VStack className=" bg-[#F8F5F1] gap-1 rounded p-2 justify-center items-center">
              <Text className="text-primary text-xl font-semibold">
                {item.Name}
              </Text>
              <Text className="text-xs">ID: {item.Id}</Text>
            </VStack>
          </TouchableOpacity>
          <VStack className="flex-1 gap-1">
            <TouchableOpacity onPress={navigateToDetail}>
              <Text className="text-sm font-medium text-primary">
                {item.BuildingName}
              </Text>
            </TouchableOpacity>
            <Text className="text-sm text-text-extra">
              {item.BuildingAddress}
            </Text>
          </VStack>
          <VStack className="h-full">
          <TouchableOpacity
            onPress={onShare}
          >
            <SvgIcon name="threeDot"/>
          </TouchableOpacity>
          </VStack>
        </HStack>
        <XDivider />
        <HStack className="gap-2">
          <TouchableOpacity
            className="w-1/4"
            onPress={navigateToDetail}
          >
            <VStack className="gap-2">
              <Box className="w-full aspect-square relative">
                <Image
                  alt="image"
                  className="w-full aspect-square rounded"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 12,
                  }}
                  source={medias?.[0]?.MediaUrl}
                />
                {!!item.VideoUrls.length && <TouchableOpacity
                  className="rounded-lg absolute bottom-[-12px] right-[-12px] z-50 transform -translate-x-1/2 -translate-y-1/2 p-1"
                >
                  <SvgIcon
                    name="pausedVideo"
                    width={24}
                    height={24}
                    color={Colors.default.secondary}
                  />
                </TouchableOpacity>}
              </Box>
              {!!((medias?.length || 1) - 1) && <Text>+{medias?.length - 1}</Text>}
            </VStack>
          </TouchableOpacity>
          <VStack className="flex-1 gap-2">

            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
              <Text
                style={{
                  color: RoomStatus[RoomStatusMap[item.LeaseStatusId]]?.color,
                }}
                className="flex-1 font-medium text-sm"
              >
                {item.LeaseStatusName}
              </Text>
            </HStack>

            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Loại hình</Text>
              <Text className="flex-1 text-sm">{item.TypeStr}</Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Tầng</Text>
              <Text className="flex-1 text-sm">{levelText}</Text>
            </HStack>
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Giá</Text>
              <Text className="flex-1">
                <Text className="text-sm">
                  {currencyFormat(item.Promotion?.PromotionPrice || item.Price)}
                </Text>{" "}
                {!!item.Promotion?.PromotionPrice && <Text className="text-sm ml-2 decoration-error-0 line-through">
                  {currencyFormat(item.Price)}
                </Text>}
              </Text>
            </HStack>
            {!props.customerView && (
              <HStack className="gap-2">
                <Text className="w-1/3 text-text-extra text-sm">Hoa hồng</Text>
                <Text className="flex-1 text-sm text-primary-0 font-medium">
                  {currencyFormat(item.CommissionPrice)}
                </Text>
              </HStack>
            )}
            {!props.customerView && (
              <HStack className="items-center gap-2">
                <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
                <UserNavigate
                  className="flex-1"
                  type="staff"
                  item={{ value: item.DigmanUserName}}
                />
              </HStack>
            )}
            <HStack className="gap-2">
              <Text className="w-1/3 text-text-extra text-sm">Tác động</Text>
              <Text className="flex-1 text-sm">{item.UpdatedDateStr}</Text>
            </HStack>
          </VStack>
        </HStack>
      </VStack>
      {item.Promotion?.Bonus && !props.customerView && (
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
          <Text className="text-white ml-1 font-medium">{currencyFormat(item.Promotion?.Bonus)}</Text>
        </Badge>
      )}
    </Box>
  );
};
