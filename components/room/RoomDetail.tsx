import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import Container from "../commons/Container";
import {
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  Image,
  VStack,
  Center,
  Checkbox,
  CheckboxIndicator,
  CheckboxIcon,
  CheckboxLabel,
  CheckIcon,
  CheckboxGroup,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { useEffect, useMemo, useState } from "react";
import { XDivider } from "../Divider";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import MenuSheet from "../MenuSheet";
import Carousel, { SaveMediaPermissionRequest, VideoThumbnail, VideoView } from "../gallery/Carousel";
import UserNavigate from "../commons/UserNavigate";
import {
  copyToClipboard,
  currencyFormat,
  formatDate,
  numberFormat,
  openLink,
  share,
} from "@/utils";
import { getRoom } from "@/api/main/room";
import useToast from "@/hooks/useToast";
import { Image as ExpoImage } from "expo-image";
import { RoomStatus, RoomStatusMap, specialOptionsMap } from "@/constants/room";
import { useProperties } from "@/hooks/useProperties";
import { saveImages } from "../gallery";
import { shareMediaList } from "@/utils/share";
import CommonSheet from "../CommonSheet";
import LoadingScreen from "../commons/LoadingScreen";
import { useAppContext } from "@/lib/app/Provider";
import { JobTypes } from "@/constants/job";

const Gallery = (props: {
  data: {
    type: "video" | "image";
    uri: string;
  }[];
  building: any;
  room: any;
  promotion: any;
}) => {
  const [openCarousel, setOpenCarousel] = useState<number | null>();
  const [openShareMenu, setOpenShareMenu] = useState<any>();
  const { data, building, room, promotion } = props;
  const processedMediaData = processMediaData(data);

  return (
    <VStack className="gap-1">
      {processedMediaData[0] && <TouchableOpacity className="relative" onPress={() => setOpenCarousel(0)}>
        {processedMediaData[0].type === 'video' && <View className="h-[260px]"><VideoThumbnail iconHeight={60} iconWidth={60} source={processedMediaData[0]} /></View>}
        {processedMediaData[0].type === 'image' && <Image
          alt="image"
          className="w-full h-[260px]"
          resizeMode="cover"
          style={{
            width: "100%",
          }}
          source={processedMediaData[0]}
        />}
      </TouchableOpacity>}
      <HStack className="gap-1">
        {processedMediaData
          .filter((image, index) => index > 0 && index < 4)
          .map((media, index) => (
            <TouchableOpacity
              key={index}
              className="w-1/3 aspect-square"
              onPress={() => setOpenCarousel(index + 1)}
            >
              {media.type === 'image' && <Image className="w-full h-full" alt="image" source={media.uri} />}
              {media.type === 'video' && <VideoThumbnail iconHeight={40} iconWidth={40} source={media} />}
              {index === 2 && processedMediaData.length > 4 && (
                <Center
                  className="absolute transform w-full h-full"
                  style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
                >
                  <Text className="text-base text-white">
                    +{processedMediaData.length - 4}
                  </Text>
                </Center>
              )}
            </TouchableOpacity>
          ))}
      </HStack>
      <Carousel
        open={typeof openCarousel === "number"}
        rightActionIcon={"share"}
        onRightActionPress={(image) => setOpenShareMenu(image)}
        onClose={() => setOpenCarousel(null)}
        data={processedMediaData}
        activeMediaIndex={openCarousel}
      />
      <ShareMenu
        isOpen={!!openShareMenu}
        medias={data}
        building={building}
        room={room}
        promotion={promotion}
        onClose={() => setOpenShareMenu(false)}
      />
    </VStack>
  );
};

const processMediaData = (data: any[]): { type: 'video' | 'image', uri: string }[] => {
  return data
    // .sort((a, b) => a.DisplayOrder - b.DisplayOrder)
    .map((item) => ({
      type: item.type || 'image',
      uri: item.MediaUrl,
    }));
};

export default function () {
  const params: any = useLocalSearchParams();
  const [showMore, setShowMore] = useState(false);
  const [openShare, setOpenShare] = useState(false);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>({});
  const { show: showToast } = useToast();
  const apartment = data.Apartment || {};
  const promotion = data.Promotion || {};
  const building = data.Building || {};
  const { map: propertiesMap } = useProperties();

  useEffect(() => {
    setLoading(true);
    getRoom(params.id)
      .then((res: any) => {
        setData(res.Data);
      })
      .catch((err) => {
        showToast({ message: err.message });
      })
      .finally(() => setLoading(false));
  }, [params.id]);

  const medias = useMemo(() => {
    const videos = (apartment.VideoUrls || []).map((video: string) => ({
      MediaUrl: video,
      // DisplayOrder: 99999,
      type: 'video',
    }));

    return [
      ...JSON.parse(apartment.MediaJson || "[]"),
      ...videos,
    ];
  }, [apartment.MediaJson, apartment.VideoUrls]);

  const furnitureMap = useMemo(() => {
    const result: any = {};
    apartment.Furnitures?.forEach((furniture: any) => {
      result[furniture.Id] = furniture;
    });

    return result;
  }, [apartment.Furnitures]);

  const convenienceMap = useMemo(() => {
    const result: any = {};
    apartment.Conveniences?.forEach((item: any) => {
      result[item.Id] = item;
    });

    return result;
  }, [apartment.Conveniences]);

  const commissions: any[] = useMemo(() => {
    return Object.values(building.CommissionPolicyModel || {}).filter(Boolean);
  }, [building.CommissionPolicyModel]);

  return (
    <SafeContainer loading={loading} className="bg-white">
      <ContentContainer className="pt-0 bg-white" stickyHeaderIndices={[1]}>
        <View className="mb-2">
          <Gallery
            promotion={promotion}
            building={building}
            room={apartment}
            data={medias}
          />
        </View>
        <Container
          className="flex-1 py-4 bg-white"
          style={{
            boxShadow: "0px 2px 4px 0px rgba(0, 0, 0, 0.03)",
          }}
        >
          <HStack className="justify-between items-center flex-1">
            <Text className="text-primary-0 flex-1 text-lg">
              <Text className="font-semibold text-primary-0 text-lg">
                {apartment.Id} - {apartment.FullName}
              </Text>{" "}
              ({apartment.Name})
            </Text>
            <TouchableOpacity onPress={() => setOpenShare(true)}>
              <SvgIcon name="share" color={Colors.default.primary} />
            </TouchableOpacity>
          </HStack>
        </Container>
        <Container className="flex-1 mt-2">
          <VStack className="gap-6">
            <View className="p-2 bg-white border-[1.5px] rounded-xl w-full">
              <VStack className="gap-4 w-full">
                <HStack className="flex-1 justify-center gap-2">
                  <TouchableOpacity
                    className="w-1/4"
                    onPress={() => router.navigate({ pathname: "/(private)/building-map", params: { id: apartment.BuildingId } })}
                  >
                    <VStack className="gap-2 rounded justify-center w-full h-full items-center bg-[#F8F5F1]">
                      <SvgIcon name="building" />
                      <Text className="text-xs">ID: {building.Id}</Text>
                    </VStack>
                  </TouchableOpacity>
                  <VStack className="flex-1 gap-2">
                    <TouchableOpacity
                      onPress={() => router.navigate({ pathname: "/(private)/building-map", params: { id: apartment.BuildingId } })}
                    >
                      <Text className="text-sm font-medium text-primary-0">
                        {building.Name}
                      </Text>
                    </TouchableOpacity>
                    <Text className="text-sm">{building.Address}</Text>
                    <HStack className="justify-between">
                      <TouchableOpacity onPress={() => openLink(building.Url)}>
                        <HStack className="items-center gap-1">
                          <SvgIcon
                            name="browser"
                            color={Colors.default.secondary}
                          />
                          <Text className="text-secondary-0  text-sm font-medium underline">
                            Xem trên web
                          </Text>
                        </HStack>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() =>
                          router.navigate({
                            pathname: "/(private)/building-map",
                            params: { id: apartment.BuildingId },
                          })
                        }
                      >
                        <HStack className="items-center gap-1">
                          <SvgIcon name="map" color={Colors.default.primary} />
                          <Text className="text-primary text-sm font-medium underline">
                            Xem sơ đồ
                          </Text>
                        </HStack>
                      </TouchableOpacity>
                    </HStack>
                  </VStack>
                </HStack>
                <XDivider />
                <VStack className="gap-3 flex-1 w-full">
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm w-1/3 text-text-extra">
                      Trạng thái
                    </Text>
                    <Text
                      style={{
                        color: RoomStatus[RoomStatusMap[apartment.LeaseStatusId]]?.color,
                      }}
                      className="flex-1 font-medium text-sm"
                    >
                      {apartment.LeaseStatusName}
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm w-1/3 text-text-extra">
                      Giá gốc
                    </Text>
                    <Text
                      style={{
                        textDecorationLine:
                          promotion.CashbackBonus || promotion.PromotionPrice
                            ? "line-through"
                            : "none",
                      }}
                      className="flex-1 text-sm"
                    >
                      {currencyFormat(apartment.Price)}
                    </Text>
                  </HStack>
                  <VStack className="gap-1">
                    <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-text-extra">
                        Giá ưu đãi
                      </Text>
                      <HStack className="flex-1 gap-1">
                        <Text
                          style={{
                            textDecorationLine: promotion.CashbackBonus
                              ? "line-through"
                              : "none",
                          }}
                          className="text-sm"
                        >
                          {currencyFormat(promotion.PromotionPrice)}
                        </Text>
                        {!!promotion.PromotionPrice && (
                          <View
                            className="flex items-center  p-0 rounded relative"
                            style={{
                              padding: 1,
                              paddingHorizontal: 4,
                              backgroundColor: Colors.default.pinkExtra,
                            }}
                          >
                            <View className="absolute left-0 -ml-1 top-1 w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-[#EF6A85]"></View>
                            <Text className="text-white text-[12px] m-0 p-0 leading-0 ">
                              -{promotion.PromotionPercent}%
                            </Text>
                          </View>
                        )}
                        <View></View>
                      </HStack>
                    </HStack>
                    {!!promotion.StartDate && !!promotion.EndDate && (
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-[#EF6A85]">*</Text>
                        <Text className="flex-1 text-sm text-[#EF6A85]">
                          Áp dụng từ {formatDate(promotion.StartDate)} tới{" "}
                          {formatDate(promotion.EndDate)}
                        </Text>
                      </HStack>
                    )}
                  </VStack>
                  <VStack className="gap-1">
                    <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-text-extra">
                        Hoàn tiền mặt
                      </Text>
                      <Text className="flex-1 text-sm">
                        {currencyFormat(promotion.CashbackBonus)}
                      </Text>
                    </HStack>
                    {!!promotion.CashbackStartDate &&
                      !!promotion.CashbackEndDate && (
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-[#EF6A85]">
                            *
                          </Text>
                          <Text className="flex-1 text-sm text-[#EF6A85]">
                            Áp dụng từ {formatDate(promotion.CashbackStartDate)}{" "}
                            tới {formatDate(promotion.CashbackEndDate)}
                          </Text>
                        </HStack>
                      )}
                  </VStack>
                  {!!promotion.CashbackBonus && (
                    <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-text-extra">
                        Chỉ còn
                      </Text>
                      <Text className="flex-1 text-sm">
                        {currencyFormat(promotion.FinalPrice)}
                      </Text>
                    </HStack>
                  )}
                  {showMore && (
                    <>
                      <VStack className="gap-1">
                        <VStack>
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-text-extra">
                              Hoa hồng
                            </Text>
                            {!!commissions[0] && (
                              <Text className="flex-1 text-sm">
                                {currencyFormat(commissions[0].Amount)}{" "}
                                <Text className="text-sm text-[#356DF1]">
                                  ~ {commissions[0].Percent}%
                                </Text>
                              </Text>
                            )}
                          </HStack>
                          {!!commissions[0] && (
                            <HStack className="gap-3 items-center justify-between">
                              <Text className="text-sm w-1/3 text-[#EF6A85]">
                                *
                              </Text>
                              <Text className="flex-1 text-sm text-[#EF6A85]">
                                ({commissions[0].Name})
                              </Text>
                            </HStack>
                          )}
                        </VStack>
                        {commissions
                          .filter((com, index) => index > 0)
                          .map((com, index) => (
                            <VStack key={index}>
                              <HStack className="gap-3 items-center justify-between">
                                <Text className="text-sm w-1/3 text-text-extra"></Text>
                                <Text className="flex-1 text-sm">
                                  {currencyFormat(com.Amount)}{" "}
                                  <Text className="text-sm text-[#356DF1]">
                                    ~ {com.Percent}%
                                  </Text>
                                </Text>
                              </HStack>
                              <HStack className="gap-3 items-center justify-between">
                                <Text className="text-sm w-1/3 text-[#EF6A85]">
                                  *
                                </Text>
                                <Text className="flex-1 text-sm text-[#EF6A85]">
                                  ({com.Name})
                                </Text>
                              </HStack>
                            </VStack>
                          ))}
                      </VStack>
                      <VStack className="gap-1">
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-text-extra">
                            Thưởng nóng
                          </Text>
                          <Text className="flex-1 text-sm">
                            {currencyFormat(promotion.Bonus)}
                          </Text>
                        </HStack>
                        {!!promotion.BonusDate && (
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-[#EF6A85]">
                              *
                            </Text>
                            <Text className="flex-1 text-sm text-[#EF6A85]">
                              Trước {formatDate(promotion.BonusDate)}
                            </Text>
                          </HStack>
                        )}
                      </VStack>
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Nhân viên
                        </Text>
                        <UserNavigate
                          className="flex-1"
                          type="staff"
                          item={{ name: apartment.DigmanUserName, value: apartment.DigmanUserName }}
                        />
                      </HStack>
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Tác động
                        </Text>
                        <Text className="flex-1 text-sm">{apartment.UpdatedDateStr}</Text>
                      </HStack>
                      <HStack className="gap-3 justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Link bảng hàng
                        </Text>
                        <TouchableOpacity className="flex-1" onPress={() => openLink(building.SalesInventoryUrl)}>
                          <Text className="text-sm text-primary-0 underline">{building.SalesInventoryUrl}</Text>
                        </TouchableOpacity>
                      </HStack>
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Người dùng
                        </Text>
                        <UserNavigate
                          className="flex-1"
                          type="user"
                          item={{ name: building.User ? `${building.User.FullName} - ${building.User.PhoneNumber}` : building.UserName, value: building.UserName }}
                        />
                      </HStack>
                    </>
                  )}

                  <Button
                    action="disabled"
                    onPress={() => setShowMore(!showMore)}
                  >
                    <ButtonText className="text-primary-0 text-sm font-medium">
                      {showMore ? "Thu gọn" : "Xem thêm"}
                    </ButtonText>
                    <SvgIcon
                      name={showMore ? "up" : "dropdown"}
                      color={Colors.default.primary}
                    />
                  </Button>
                </VStack>
              </VStack>
            </View>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Thông tin phòng
              </Text>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>{apartment.OccupancyMax} người</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="moto" />
                <Text>{apartment.MotorcycleMax} xe máy</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="bathtub" />
                <Text>
                  {
                    apartment.BathRoomNumbers?.find(
                      (opt: any) => opt.Id === apartment.BathRoomNumber
                    )?.Name
                  }
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="acreage" />
                <Text>{apartment.Acreage} m2</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="floor" />
                <Text>Tầng {apartment.FloorNumber}</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="direction" />
                <Text>{apartment.DirectionStr}</Text>
              </HStack>
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Nội thất
              </Text>
              {apartment.Furniture?.split(",")
                ?.filter((id: string) => !!furnitureMap[id])
                ?.map((furnitureId: any, index: number) => (
                  <HStack key={index} className="gap-2">
                    {!!furnitureMap[parseInt(furnitureId)].IconUrl?.length && (
                      <ExpoImage
                        style={{
                          width: 20,
                          height: 20,
                        }}
                        alt="icon"
                        source={{
                          uri: furnitureMap[parseInt(furnitureId)].IconUrl,
                        }}
                      />
                    )}
                    <Text>{furnitureMap[parseInt(furnitureId)].Name}</Text>
                  </HStack>
                ))}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Tiện nghi
              </Text>
              {apartment.Convenience?.split(",")
                ?.filter((id: string) => !!convenienceMap[parseInt(id)])
                ?.map((convenienceId: any, index: number) => (
                  <HStack key={index} className="gap-2">
                    {!!convenienceMap[parseInt(convenienceId)].IconUrl
                      ?.length && (
                        <ExpoImage
                          style={{
                            width: 20,
                            height: 20,
                          }}
                          alt="icon"
                          source={{
                            uri: convenienceMap[parseInt(convenienceId)].IconUrl,
                          }}
                        />
                      )}
                    <Text>{convenienceMap[parseInt(convenienceId)].Name}</Text>
                  </HStack>
                ))}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Điểm nổi bật
              </Text>
              {(building.Highlight?.split(",") || [])
                .filter((id: string) => id.length)
                .map((id: string, index: number) => (
                  <HStack key={index} className="gap-2">
                    <SvgIcon name={specialOptionsMap[id].icon} />
                    <Text>{specialOptionsMap[id].name}</Text>
                  </HStack>
                ))}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Tiện ích chung
              </Text>
              {building.DrivewayParking && (
                <HStack className="gap-2">
                  <SvgIcon name="minRent" />
                  <Text>Ô tô đỗ cửa</Text>
                </HStack>
              )}
              {(building.GeneralSecurity?.split(",") || [])
                .filter((id: string) => propertiesMap[parseInt(id)])
                .map((id: string, index: number) => (
                  <HStack key={index} className="gap-2">
                    {!!propertiesMap[parseInt(id)].IconUrl?.length && (
                      <ExpoImage
                        style={{
                          width: 20,
                          height: 20,
                        }}
                        alt="icon"
                        source={{ uri: propertiesMap[parseInt(id)].IconUrl }}
                      />
                    )}
                    <Text>{propertiesMap[parseInt(id)].Name}</Text>
                  </HStack>
                ))}
              {(building.SharedFireProtection?.split(",") || [])
                .filter((id: string) => propertiesMap[parseInt(id)])
                .map((id: string, index: number) => (
                  <HStack key={index} className="gap-2">
                    {!!propertiesMap[parseInt(id)].IconUrl?.length && (
                      <ExpoImage
                        style={{
                          width: 20,
                          height: 20,
                        }}
                        alt="icon"
                        source={{ uri: propertiesMap[parseInt(id)].IconUrl }}
                      />
                    )}
                    <Text>{propertiesMap[parseInt(id)].Name}</Text>
                  </HStack>
                ))}
              {(building.OtherAmenities?.split(",") || [])
                .filter((id: string) => propertiesMap[parseInt(id)])
                .map((id: string, index: number) => (
                  <HStack key={index} className="gap-2">
                    {!!propertiesMap[parseInt(id)].IconUrl?.length && (
                      <ExpoImage
                        style={{
                          width: 20,
                          height: 20,
                        }}
                        alt="icon"
                        source={{ uri: propertiesMap[parseInt(id)].IconUrl }}
                      />
                    )}
                    <Text>{propertiesMap[parseInt(id)].Name}</Text>
                  </HStack>
                ))}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Chính sách
              </Text>
              <HStack className="gap-2">
                <SvgIcon name="minRent" />
                <Text>Thời gian thuê tối thiểu</Text>
                <Text className="text-secondary-0">
                  {building.MinRentalPeriod} tháng
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="deposit" />
                <Text>Đặt cọc</Text>
                <Text className="text-secondary-0">
                  {building.SecurityDeposit} tháng
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="payment" />
                <Text>Thanh toán</Text>
                <Text className="text-secondary-0">
                  {building.Payment} tháng/lần
                </Text>
              </HStack>

              <HStack className="gap-2">
                <SvgIcon name="pet" />
                <Text>Nuôi thú cưng</Text>
                <SvgIcon name={building.IsKeepPets ? "checked" : "no"} />
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="time" />
                <Text>Để xe điện</Text>
                <SvgIcon name={building.IsEVParking ? "checked" : "no"} />
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="time" />
                <Text>Giờ giấc</Text>
                <Text className="text-secondary-0">
                  {building.HomeTime ? "Thời gian về trước" : "Tự do"}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="host" />
                <Text>Chủ nhà không ở cùng</Text>
                <SvgIcon
                  name={building.IsResidentLandlord ? "checked" : "no"}
                />
              </HStack>
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Phí dịch vụ
              </Text>
              <HStack className="gap-2">
                <SvgIcon name="electric" />
                <Text>Điện</Text>
                <Text className="text-secondary-0">
                  {!building.ElectricityBill?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.ElectricityBill?.Value)} ${building.ElectricityBill?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="water" />
                <Text>Nước</Text>
                <Text className="text-secondary-0">
                  {!building.WaterBill?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.WaterBill?.Value)} ${building.WaterBill?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="parking" />
                <Text>Gửi xe máy</Text>
                <Text className="text-secondary-0">
                  {!building.ParkingFee?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.ParkingFee?.Value)} ${building.ParkingFee?.UnitTypeStr
                    }`}{" "}
                </Text>
              </HStack>

              <HStack className="gap-2">
                <SvgIcon name="internet" />
                <Text>Internet</Text>
                <Text className="text-secondary-0">
                  {!building.InternetFee?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.InternetFee?.Value)} ${building.InternetFee?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="clean" />
                <Text>Vệ sinh</Text>
                <Text className="text-secondary-0">
                  {!building.CleaningFee?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.CleaningFee?.Value)} ${building.CleaningFee?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="washing" />
                <Text>Giặt sấy</Text>
                <Text className="text-secondary-0">
                  {!building.CommunalLaundryFee?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.CommunalLaundryFee?.Value)} ${building.CommunalLaundryFee?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="other" />
                <Text>Dịch vụ khác</Text>
                <Text className="text-secondary-0">
                  {!building.OtherServiceFee?.Value
                    ? "Miễn phí"
                    : `${numberFormat(building.OtherServiceFee?.Value)} ${building.OtherServiceFee?.UnitTypeStr
                    }`}
                </Text>
              </HStack>
            </VStack>
          </VStack>
        </Container>
      </ContentContainer>
      <ShareMenu
        isOpen={openShare}
        medias={medias}
        building={building}
        room={apartment}
        promotion={promotion}
        onClose={() => setOpenShare(false)}
      />
    </SafeContainer>
  );
}

export const ShareMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  room?: any;
  medias: any[];
  building: any;
  promotion: any;
}) => {
  const { room, building, promotion } = props;
  const [loading, setLoading] = useState(false);
  const processedMediaData = processMediaData(props.medias);
  const { show: showToast } = useToast();
  const [openShareInfoSheet, setOpenShareInfoSheet] = useState(false);
  const [showSaveMediaPermissionRequest, setShowSaveMediaPermissionRequest] = useState(false);
  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
    if (item.action) item.action();
  };

  const handleSaveImage = async () => {
    setLoading(true);
    const result = await saveImages(processedMediaData.map((media) => media.uri));
    setLoading(false);

    if (!result.success && result.code === 'permission_denied') {
      setShowSaveMediaPermissionRequest(true);
    }
  };

  const handleOpenWebView = () => {
    openLink(room.Url || building.Url);
  };

  const handleCopyUrl = () => {
    copyToClipboard(room.Url || building.Url).then((_) =>
      showToast({ message: "Đã copy", action: "success" })
    );
  };

  const handleShare = () => {
    setLoading(true);
    shareMediaList(
      processedMediaData.map((item) => item.uri),
      {
        onDownloadDone: () => {
          setLoading(false);
        },
      }
    );
  };

  const items = [
    {
      name: "Gửi thông tin",
      icon: "info",
      iconVariant: "circleOutline",
      action: () => setOpenShareInfoSheet(true),
    },
    {
      name: "Gửi ảnh/video",
      icon: "share",
      action: handleShare,
    },
    {
      name: "Tạo công việc xem phòng",
      icon: "jobAdd",
      action: () => {
        router.navigate({
          pathname: "/(private)/new-edit-job",
          params: {
            typeId: JobTypes.danKhachXemPhong.id,
            roomId: room.Id,
            roomName: room.Name,
            buildingId: building.Id,
            buildingName: building.Name,
          },
        });
      },
    },
    {
      name: "Tạo nhắc lịch xem phòng",
      icon: "newReminder",
      action: () => {
        router.navigate({
          pathname: "/(private)/new-edit-reminder",
          params: {
            typeId: JobTypes.danKhachXemPhong.id,
            roomId: room.Id,
            roomName: room.Name,
            buildingId: building.Id,
            buildingName: building.Name,
          },
        });
      },
    },
    {
      name: "Copy link phòng",
      icon: "copy",
      action: handleCopyUrl,
    },
    {
      name: "Tải ảnh về",
      icon: "download",
      action: handleSaveImage,
    },
    {
      name: "Xem trên web",
      icon: "browser",
      action: handleOpenWebView,
    },
  ];

  return (
    <>
      <MenuSheet
        {...props}
        loading={loading}
        title={
          <HStack className="gap-1">
            <Text className="font-medium text-primary-0">{room.Id} - {room.FullName}</Text>
          </HStack>
        }
        items={items}
        onPress={handlePress}
      />
      {!!room.Id && (
        <ShareInfoSheet
          building={building}
          room={room}
          promotion={promotion}
          isOpen={openShareInfoSheet}
          onClose={() => setOpenShareInfoSheet(false)}
          medias={processedMediaData}
        />
      )}
      <SaveMediaPermissionRequest
        show={showSaveMediaPermissionRequest}
        onClose={() => setShowSaveMediaPermissionRequest(false)}
      />
    </>
  );
};

export const ShareInfoSheet = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  room?: any;
  building?: any;
  promotion?: any;
  medias: any[];
}) => {
  const { isOpen, onClose, room, building, promotion } = props;
  const { map: propertiesMap } = useProperties();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const { profileData } = useAppContext();

  const data = useMemo(() => {
    if (room.Id) {
      return generateData(room, building, promotion, propertiesMap, profileData);
    } else {
      return {};
    }
  }, [room]);
  const [selected, setSelected] = useState<string[]>(Object.keys(data).filter(key => key !== "fullAddress"));

  const handleShareMedias = () => {
    if (!props.medias?.length) return;
    setLoading(true);
    shareMediaList(
      props.medias.map((item) => item.uri),
      {
        onDownloadDone: () => {
          setLoading(false);
        },
      }
    );
  };

  const handleShareInfo = () => {
    const content = Object.keys(data)
      .filter((key) => {
        if (key === "halfAddress") {
          return selected.includes(key) && !selected.includes("fullAddress");
        } else {
          return selected.includes(key);
        }
      })
      .map((key) => data[key])
      .join("\n\n");
    share({
      content: {
        message: content,
      },
    });
  };

  const handleCopyInfo = () => {
    const content = Object.keys(data)
      .filter((key) => {
        if (key === "halfAddress") {
          return selected.includes(key) && !selected.includes("fullAddress");
        } else {
          return selected.includes(key);
        }
      })
      .map((key) => data[key])
      .join("\n\n");
    copyToClipboard(content).then(() => {
      showToast({ message: "Đã copy", action: "success" });
    });
  };

  return (
    <CommonSheet isOpen={isOpen} onClose={onClose}>
      <LoadingScreen show={loading} mode="dark" />
      <VStack className="px-8 gap-3 w-full">
        <HStack className="justify-between items-center">
          <HStack className="gap-1">
            <SvgIcon
              name="info"
              variant="circleOutline"
              color={Colors.default.primary}
            />
            <Text className="font-medium text-primary-0">
              Gửi thông tin cho khách thuê
            </Text>
          </HStack>
          <TouchableOpacity onPress={() => onClose?.()}>
            <SvgIcon
              name={"close"}
              width={28}
              height={28}
              color={Colors.default.base}
            />
          </TouchableOpacity>
        </HStack>

        <ScrollView className="h-[70vh] p-0">
          <CheckboxGroup
            value={selected}
            onChange={(checked) => setSelected(checked)}
          >
            <VStack>
              <Checkbox value={"fullAddress"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1 text-base">
                  <CheckboxLabel className="font-bold text-base">
                    🏠 Địa chỉ:{" "}
                  </CheckboxLabel>
                  {building.FullAddress}
                </CheckboxLabel>
              </Checkbox>
              <Checkbox value={"halfAddress"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1 text-base">
                  <CheckboxLabel className="font-bold text-base">
                    🏠 Địa chỉ:{" "}
                  </CheckboxLabel>
                  {building.Address}
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"id"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1 text-base">
                  <CheckboxLabel className="font-bold text-base">
                    🚩 ID: {" "}
                  </CheckboxLabel>
                  {room.Id}
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"name"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1 text-base">
                  <CheckboxLabel className="font-bold text-base">
                    🌟 {room.FullName?.toUpperCase()} 🌟{" "}
                  </CheckboxLabel>
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"generalInfo"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1 text-base">
                  <VStack className="">
                    <CheckboxLabel className="text-base font-bold">
                      💫 Thông tin phòng:
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Số người ở tối đa: {room.OccupancyMax}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Số xe máy gửi tối đa: {room.MotorcycleMax}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Số phòng tắm: {room.BathRoomNumber}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Diện tích: {room.Acreage} m2
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Tầng: {room.FloorNumber}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + {room.DirectionStr}
                    </CheckboxLabel>
                  </VStack>
                </CheckboxLabel>
              </Checkbox>
              <Checkbox value={"price"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className=" text-base flex-1">
                  <VStack className="">
                    <CheckboxLabel className=" text-base">
                      💰 Giá gốc:
                      <CheckboxLabel
                        style={{
                          textDecorationLine:
                            promotion.CashbackBonus || promotion.PromotionPrice
                              ? "line-through"
                              : "none",
                        }}
                        className="font-bold text-base"
                      >
                        {currencyFormat(room.Price)}
                      </CheckboxLabel>
                    </CheckboxLabel>
                    {!!promotion.PromotionPrice && (
                      <CheckboxLabel className=" text-base">
                        + Giảm còn:{" "}
                        <CheckboxLabel
                          style={{
                            textDecorationLine: promotion.CashbackBonus
                              ? "line-through"
                              : "none",
                          }}
                          className="font-bold text-base"
                        >
                          {currencyFormat(promotion.PromotionPrice)}
                        </CheckboxLabel>{" "}
                        ~ giảm 15%{" "}
                        {!!promotion.StartDate && !!promotion.EndDate && (
                          <CheckboxLabel className="italic  text-base">
                            (Áp dụng từ {formatDate(promotion.StartDate)} tới{" "}
                            {formatDate(promotion.EndDate)})
                          </CheckboxLabel>
                        )}
                      </CheckboxLabel>
                    )}
                    {!!promotion.CashbackBonus && (
                      <>
                        <CheckboxLabel className=" text-base">
                          + Thưởng hoàn tiền mặt:{" "}
                          <CheckboxLabel className="font-bold text-base">
                            {currencyFormat(promotion.CashbackBonus)}
                          </CheckboxLabel>{" "}
                          {!!promotion.CashbackStartDate &&
                            !!promotion.CashbackEndDate && (
                              <CheckboxLabel className="italic  text-base">
                                (Áp dụng từ{" "}
                                {formatDate(promotion.CashbackStartDate)} tới{" "}
                                {formatDate(promotion.CashbackEndDate)})
                              </CheckboxLabel>
                            )}
                        </CheckboxLabel>
                        <CheckboxLabel className=" text-base">
                          👉 Chỉ còn: {currencyFormat(promotion.FinalPrice)}
                        </CheckboxLabel>
                      </>
                    )}
                  </VStack>
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"furniture"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="flex-1  text-base">
                  <CheckboxLabel className="text-base font-bold">
                    🛋 Nội thất:{" "}
                  </CheckboxLabel>
                  {getPropertyNames(
                    room.Furniture?.split(","),
                    propertiesMap
                  ).join(", ")}
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"convention"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <CheckboxLabel className="text-base font-bold">
                    🚀 Tiện nghi: {" "}
                  </CheckboxLabel>
                  {getPropertyNames(
                    room.Convenience?.split(","),
                    propertiesMap
                  ).join(", ")}
                </CheckboxLabel>
              </Checkbox>
              <Checkbox value={"commonConvention"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <CheckboxLabel className="text-base font-bold">
                    ✳ Tiện ích chung: {" "}
                  </CheckboxLabel>
                  {getCommonConvention(building, propertiesMap).join(", ")}
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"special"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <CheckboxLabel className="text-base font-bold">
                    💎 Điểm nổi bật: {" "}
                  </CheckboxLabel>
                  {building.Highlight?.split(",")
                    .map((id: string) => specialOptionsMap[id]?.name)
                    .filter(Boolean)
                    .join(", ")}
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"policy"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <VStack className="">
                    <CheckboxLabel className="text-base font-bold">
                      📜 Chính sách:
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Thời gian thuê tối thiểu: {building.MinRentalPeriod}{" "}
                      tháng
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Đặt cọc: {building.SecurityDeposit} tháng
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Thời gian thanh toán: {building.Payment} tháng/lần
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Nuôi thú cưng: {building.IsKeepPets ? "Có" : "Không"}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Để xe điện: {building.IsEVParking ? "Có" : "Không"}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Giờ giấc:{" "}
                      {building.HomeTime ? "Thời gian về trước" : "Tự do"}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Chủ nhà không ở cùng:{" "}
                      {building.IsResidentLandlord ? "Đúng" : "Không đúng"}
                    </CheckboxLabel>
                  </VStack>
                </CheckboxLabel>
              </Checkbox>

              <Checkbox value={"servicePrices"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <VStack className="">
                    <CheckboxLabel className="text-base font-bold">
                      💵 Phí dịch vụ:
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Điện:{" "}
                      {!building.ElectricityBill?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.ElectricityBill?.Value)} ${building.ElectricityBill?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Nước:{" "}
                      {!building.WaterBill?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.WaterBill?.Value)} ${building.WaterBill?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Gửi xe máy:{" "}
                      {!building.ParkingFee?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.ParkingFee?.Value)} ${building.ParkingFee?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Internet:{" "}
                      {!building.InternetFee?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.InternetFee?.Value)} ${building.InternetFee?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Vệ sinh:{" "}
                      {!building.CleaningFee?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.CleaningFee?.Value)} ${building.CleaningFee?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Giặt sấy:{" "}
                      {!building.CommunalLaundryFee?.Value
                        ? "Miễn phí"
                        : `${numberFormat(
                          building.CommunalLaundryFee?.Value
                        )} ${building.CommunalLaundryFee?.UnitTypeStr}`}
                    </CheckboxLabel>
                    <CheckboxLabel className="text-base">
                      + Dịch vụ khác:{" "}
                      {!building.OtherServiceFee?.Value
                        ? "Miễn phí"
                        : `${numberFormat(building.OtherServiceFee?.Value)} ${building.OtherServiceFee?.UnitTypeStr
                        }`}
                    </CheckboxLabel>
                  </VStack>
                </CheckboxLabel>
              </Checkbox>
              <Checkbox value={"contact"} className="items-start py-3">
                <CheckboxIndicator>
                  <CheckboxIcon as={CheckIcon} />
                </CheckboxIndicator>
                <CheckboxLabel className="text-base flex-1">
                  <CheckboxLabel className="text-base font-bold">
                    📞 Liên hệ:{" "}
                  </CheckboxLabel>
                  {profileData.FullName} - {profileData.PhoneNumber || ''}
                </CheckboxLabel>
              </Checkbox>
            </VStack>
          </CheckboxGroup>
        </ScrollView>
      </VStack>

      <Container
        className="pt-6"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <HStack className="gap-3">
          <Button variant="link" onPress={handleCopyInfo}>
            <SvgIcon
              name="copy"
              width={24}
              height={24}
              color={Colors.default.primary}
            />
            <ButtonText className="font-medium underline">Copy</ButtonText>
          </Button>
          <Button onPress={handleShareInfo} className="flex-1 px-0">
            <ButtonText>Gửi thông tin</ButtonText>
          </Button>
          <Button
            onPress={handleShareMedias}
            className="flex-1  px-0"
            variant="outline"
          >
            <ButtonText>Gửi ảnh/video</ButtonText>
          </Button>
        </HStack>
      </Container>
    </CommonSheet>
  );
};
const getPropertyNames = (ids: string[], propertiesMap: any) => {
  return (ids || []).map((id) => propertiesMap[id]?.Name).filter(Boolean);
};

const getCommonConvention = (building: any, propertiesMap: any) => {
  const result = [];

  if (building.DrivewayParking) {
    result.push("Ô tô đỗ cửa");
  }

  const generalSecurity = getPropertyNames(
    building.GeneralSecurity?.split(",") || [],
    propertiesMap
  );

  const sharedFireProtection = getPropertyNames(
    building.SharedFireProtection?.split(",") || [],
    propertiesMap
  );

  const otherAmenities = getPropertyNames(
    building.OtherAmenities?.split(",") || [],
    propertiesMap
  );

  result.push(...generalSecurity, ...sharedFireProtection, ...otherAmenities);

  return result;
};
const generateData = (
  room: any,
  building: any,
  promotion: any,
  propertiesMap: any,
  currentUser: any,
) => {
  let priceStr = `💰 Giá gốc: ${currencyFormat(room.Price)}`;
  if (!!promotion.PromotionPrice) {
    priceStr += `\n+ Giảm còn: ${currencyFormat(
      promotion.PromotionPrice
    )} ~ giảm ${promotion.PromotionPercent}%`;

    if (promotion.StartDate && promotion.EndDate) {
      priceStr += ` (Áp dụng từ ${formatDate(
        promotion.StartDate
      )} tới ${formatDate(promotion.EndDate)})`;
    }

    if (promotion.CashbackBonus) {
      priceStr += `\n+ Thưởng hoàn tiền mặt: ${currencyFormat(
        promotion.CashbackBonus
      )}`;

      if (promotion.CashbackStartDate && promotion.CashbackEndDate) {
        priceStr += ` (Áp dụng từ ${formatDate(
          promotion.CashbackStartDate
        )} tới ${formatDate(promotion.CashbackEndDate)})`;
      }
      priceStr += `\nChỉ còn: ${currencyFormat(promotion.FinalPrice)}`;
    }
  }
  const data: any = {
    fullAddress: `🏠 Địa chỉ: ${building.FullAddress}`,
    halfAddress: `🏠 Địa chỉ: ${building.Address}`,
    id: `🚩 ID: ${room.Id}`,
    name: `🌟 ${room.FullName?.toUpperCase()} 🌟 `,
    generalInfo: `💫 Thông tin phòng:
      + Số người ở tối đa: ${room.OccupancyMax}
      + Số xe máy gửi tối đa: ${room.MotorcycleMax}
      + Số phòng tắm: ${room.BathRoomNumber}
      + Diện tích: ${room.Acreage} m2
      + Tầng: ${room.FloorNumber}
      + ${room.DirectionStr}`,
    price: priceStr,
    furniture: `🛋 Nội thất: ${getPropertyNames(
      room.Furniture?.split(","),
      propertiesMap
    ).join(", ")}`,
    convention: `🚀 Tiện nghi: ${getPropertyNames(
      room.Convenience?.split(","),
      propertiesMap
    ).join(", ")}`,
    commonConvention: `✳ Tiện ích chung: ${getCommonConvention(
      building,
      propertiesMap
    ).join(", ")}`,
    special: `💎 Điểm nổi bật: ${(building.Highlight?.split(",") || [])
      .map((id: string) => specialOptionsMap[id]?.name)
      .filter(Boolean)
      .join(", ")}`,
    policy: `📜 Chính sách:
      + Thời gian thuê tối thiểu: ${building.MinRentalPeriod} tháng
      + Đặt cọc: ${building.SecurityDeposit} tháng
      + Thời gian thanh toán: ${building.Payment} tháng/lần
      + Nuôi thú cưng: ${building.IsKeepPets ? "Có" : "Không"}
      + Để xe điện: ${building.IsEVParking ? "Có" : "Không"}
      + Giờ giấc: ${building.HomeTime ? "Thời gian về trước" : "Tự do"}
      + Chủ nhà không ở cùng: ${building.IsResidentLandlord ? "Đúng" : "Không đúng"
      }`,
    servicePrices: ` 💵 Phí dịch vụ:
      + Điện: ${!building.ElectricityBill?.Value
        ? "Miễn phí"
        : `${numberFormat(building.ElectricityBill?.Value)} ${building.ElectricityBill?.UnitTypeStr
        }`
      }
      + Nước: ${!building.WaterBill?.Value
        ? "Miễn phí"
        : `${numberFormat(building.WaterBill?.Value)} ${building.WaterBill?.UnitTypeStr
        }`
      }
      + Gửi xe máy: ${!building.ParkingFee?.Value
        ? "Miễn phí"
        : `${numberFormat(building.ParkingFee?.Value)} ${building.ParkingFee?.UnitTypeStr
        }`
      }
      + Internet: ${!building.InternetFee?.Value
        ? "Miễn phí"
        : `${numberFormat(building.InternetFee?.Value)} ${building.InternetFee?.UnitTypeStr
        }`
      }
      + Vệ sinh: ${!building.CleaningFee?.Value
        ? "Miễn phí"
        : `${numberFormat(building.CleaningFee?.Value)} ${building.CleaningFee?.UnitTypeStr
        }`
      }
      + Giặt sấy: ${!building.CommunalLaundryFee?.Value
        ? "Miễn phí"
        : `${numberFormat(building.CommunalLaundryFee?.Value)} ${building.CommunalLaundryFee?.UnitTypeStr
        }`
      }
      + Dịch vụ khác: ${!building.OtherServiceFee?.Value
        ? "Miễn phí"
        : `${numberFormat(building.OtherServiceFee?.Value)} ${building.OtherServiceFee?.UnitTypeStr
        }`
      }`,
    contact: `📞 Liên hệ: ${currentUser.FullName} - ${currentUser.PhoneNumber || ''}`,
  };

  return data;
};

const CarouselShareMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  room?: any;
}) => {
  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Tải ảnh về",
      icon: "download",
    },
    {
      name: "Copy link phòng",
      icon: "copy",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1">
          <Text className="font-medium text-primary-0">ẢNH PHÒNG</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
