import { SectionList, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import Container from "../commons/Container";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  Image,
  VStack,
  Center,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { useEffect, useMemo, useState } from "react";
import { XDivider, YDivider } from "../Divider";
import { router, useLocalSearchParams, useRouter } from "expo-router";
import MenuSheet from "../MenuSheet";
import Carousel from "../gallery/Carousel";
import { mediaData, mediaData2 } from "@/api/sampleData";
import UserNavigate from "../commons/UserNavigate";
import { currencyFormat, formatDate, openLink } from "@/utils";
import { getRoom } from "@/api/main/room";
import useToast from "@/hooks/useToast";
import { Image as ExpoImage } from "expo-image";

const Gallery = (props: {
  data: {
    type: "video" | "image";
    uri: string;
  }[]
}) => {
  const [openCarousel, setOpenCarousel] = useState<number | null>();
  const [openShareMenu, setOpenShareMenu] = useState<any>();
  const { data } = props;
  const processedMediaData = processMediaData(data);

  return (
    <VStack className="gap-1">
      <TouchableOpacity onPress={() => setOpenCarousel(0)}>
        <Image
          alt="image"
          className="w-full h-[260px]"
          resizeMode="cover"
          style={{
            width: "100%",
          }}
          source={require("assets/images/room-1.png")}
        />
      </TouchableOpacity>
      <HStack className="gap-1">
        {processedMediaData
          .filter((image, index) => index > 0 && index < 4)
          .map((image, index) => (
            <TouchableOpacity
              key={index}
              className="w-1/3 aspect-square"
              onPress={() => setOpenCarousel(index + 1)}
            >
              <Image
                className="w-full h-full"
                alt="image"
                source={image.uri}
              />
              {index === 2 && processedMediaData.length > 4 && <Center
                className="absolute transform w-full h-full"
                style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
              >
                <Text className="text-base text-white">
                  +{processedMediaData.length - 4}
                </Text>
              </Center>}
            </TouchableOpacity>
          ))}
      </HStack>
      <Carousel
        open={(typeof openCarousel === 'number')}
        rightActionIcon={"share"}
        onRightActionPress={(image) => setOpenShareMenu(image)}
        onClose={() => setOpenCarousel(null)}
        data={mediaData2}
        activeMediaIndex={openCarousel}
      />
      <CarouselShareMenu isOpen={!!openShareMenu} onClose={() => setOpenShareMenu(null)}/>
    </VStack>
  );
};

const processMediaData = (data: any[]) => {
  return data
    .sort((a, b) => a.DisplayOrder - b.DisplayOrder)
    .map((item) => ({
      type: item.MediaUrl.match(/mp4$/) ? "video" : "image",
      uri: item.MediaUrl,
    }));
};

export default function () {
  const params: any = useLocalSearchParams();
  const [showMore, setShowMore] = useState(false);
  const [openShare, setOpenShare] = useState(false);
  const router = useRouter()
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>({});
  const { show: showToast} = useToast();
  const apartment = data.Apartment || {};
  const promotion = data.Promotion || {};

  useEffect(() => {
    getRoom(params.id).then((res: any) => {
      setData(res.Data)
    }).catch(err => {
      showToast({message: err.message})
    }).finally(() => setLoading(false));
  }, [params.id])

  const medias = useMemo(() => {
    return JSON.parse(apartment.MediaJson || "[]")
  }, [apartment.MediaJson])

  const furnitureMap = useMemo(() => {
    const result:any = {};
    apartment.Furnitures?.forEach((furniture: any) => {
      result[furniture.Id] = furniture;
    });

    return result;
  }, [apartment.Furnitures])

  const convenienceMap = useMemo(() => {
    const result:any = {};
    apartment.Conveniences?.forEach((item: any) => {
      result[item.Id] = item;
    });

    return result;
  }, [apartment.Conveniences])

  return (
    <SafeContainer loading={loading} className="bg-white">
      <ContentContainer className="pt-0 bg-white" stickyHeaderIndices={[1]}>
      <View className="mb-2"><Gallery data={medias} /></View>
      <Container className="flex-1 py-4 bg-white" style={{
        boxShadow: "0px 2px 4px 0px rgba(0, 0, 0, 0.03)"

      }}>
        <HStack className="justify-between">
          <Text className="text-primary-0 font-semibold text-lg">
            {apartment.FullName}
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
                  <TouchableOpacity className="w-1/4" onPress={() => router.navigate('/more/building-map')}>
                  <VStack className="gap-2 rounded justify-center w-full h-full items-center bg-[#F8F5F1]">
                    <SvgIcon name="building" />
                    <Text className="text-xs">ID: {apartment.Id}</Text>
                  </VStack>
                  </TouchableOpacity>
                  <VStack className="flex-1 gap-2">
                    <TouchableOpacity onPress={() => router.navigate('/more/building-map')}>
                      <Text className="text-sm font-medium text-primary-0">
                        {apartment.BuildingName}
                      </Text>
                    </TouchableOpacity>
                    <Text className="text-sm">
                      {apartment.BuildingAddress}
                    </Text>
                    <HStack className="justify-between">
                      <TouchableOpacity onPress={() => openLink(apartment.Url)}>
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
                      <TouchableOpacity onPress={() => router.navigate({pathname: '/more/building-map', params: {id: apartment.BuildingId}})}>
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
                      Giá gốc
                    </Text>
                    <Text className="flex-1 text-sm">{currencyFormat(apartment.Price)}</Text>
                  </HStack>
                  <VStack className="gap-1">
                    <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-text-extra">
                        Giá ưu đãi
                      </Text>
                      <Text className="flex-1 text-sm">{currencyFormat(promotion.PromotionPrice)}</Text>
                    </HStack>
                    {!!promotion.StartDate && !!promotion.EndDate && <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-[#EF6A85]">*</Text>
                      <Text className="flex-1 text-sm text-[#EF6A85]">
                        Áp dụng từ {formatDate(promotion.StartDate)} tới {formatDate(promotion.EndDate)}
                      </Text>
                    </HStack>}
                  </VStack>
                  {showMore && (
                    <>
                      <VStack className="gap-1">
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-text-extra">
                            Hoa hồng
                          </Text>
                          <Text className="flex-1 text-sm">5.000.000đ <Text className="text-sm text-[#356DF1]">~ 80%</Text></Text>
                        </HStack>
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-[#EF6A85]">
                            *
                          </Text>
                          <Text className="flex-1 text-sm text-[#EF6A85]">
                            ({"> 6 tháng và ≤ 12 tháng"})
                          </Text>
                        </HStack>
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-text-extra">
                          </Text>
                          <Text className="flex-1 text-sm">2.000.000đ <Text className="text-sm text-[#356DF1]">~ 50%</Text></Text>
                        </HStack>
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-[#EF6A85]">
                            *
                          </Text>
                          <Text className="flex-1 text-sm text-[#EF6A85]">
                            ({"> 3 tháng và ≤ 6 tháng"})
                          </Text>
                        </HStack>
                      </VStack>
                      <VStack className="gap-1">
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-text-extra">
                            Thưởng nóng
                          </Text>
                          <Text className="flex-1 text-sm">{currencyFormat(promotion.Bonus)}</Text>
                        </HStack>
                        {!!promotion.BonusDate && <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-[#EF6A85]">
                            *
                          </Text>
                          <Text className="flex-1 text-sm text-[#EF6A85]">
                            Trước {formatDate(promotion.BonusDate)}
                          </Text>
                        </HStack>}
                      </VStack>
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Nhân viên
                        </Text>
                        <UserNavigate className="flex-1" type="staff" item={{name: 'trangvm'}}/>
                      </HStack>
                    </>
                  )}

                  <Button
                    action="disabled"
                    onPress={() => setShowMore(!showMore)}
                  >
                    <ButtonText className="text-primary-0 text-sm font-medium">
                      Xem thêm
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
                <Text>{apartment.BathRoomNumbers?.find((opt: any) => opt.Id === apartment.BathRoomNumber)?.Name}</Text>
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
              {apartment.Furniture?.split(',')?.filter((id: string) => !!furnitureMap[id])?.map((furnitureId: any, index: number) => <HStack key={index} className="gap-2">
                {!!furnitureMap[parseInt(furnitureId)].IconUrl?.length && (
                  <ExpoImage
                    style={{
                      width: 20,
                      height: 20,
                    }}
                    alt="icon"
                    source={{ uri: furnitureMap[parseInt(furnitureId)].IconUrl }}
                  />
                )}
                <Text>{furnitureMap[parseInt(furnitureId)].Name}</Text>
              </HStack>)}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Tiện nghi
              </Text>
              {apartment.Convenience?.split(',')?.filter((id: string) => !!convenienceMap[parseInt(id)])?.map((convenienceId: any, index: number) => <HStack key={index} className="gap-2">
                {!!convenienceMap[parseInt(convenienceId)].IconUrl?.length && (
                  <ExpoImage
                    style={{
                      width: 20,
                      height: 20,
                    }}
                    alt="icon"
                    source={{ uri: convenienceMap[parseInt(convenienceId)].IconUrl }}
                  />
                )}
                <Text>{convenienceMap[parseInt(convenienceId)].Name}</Text>
              </HStack>)}
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Chính sách
              </Text>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Thời gian thuê tối thiểu</Text>
                <Text className="text-secondary-0">06 tháng</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Đặt cọc</Text>
                <Text className="text-secondary-0">01 tháng</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Thanh toán</Text>
                <Text className="text-secondary-0">01 tháng/lần</Text>
              </HStack>

              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Nuôi thú cưng</Text>
                <SvgIcon name={"checked"} />
              </HStack>

              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Giờ giấc</Text>
                <Text className="text-secondary-0">Tự do</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Chủ nhà không ở cùng</Text>
                <SvgIcon name={"no"} />
              </HStack>
            </VStack>
            <VStack>
              <Text className="text-primary-0 font-semibold gap-2">
                Phí dịch vụ
              </Text>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Điện</Text>
                <Text className="text-secondary-0">4.000 đ/kWh</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Nước</Text>
                <Text className="text-secondary-0">30.000 đ/m3</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Gửi xe máy</Text>
                <Text className="text-secondary-0">Miễn phí</Text>
              </HStack>

              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Internet</Text>
                <Text className="text-secondary-0">100.000 đ/phòng</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Vệ sinh</Text>
                <Text className="text-secondary-0">50.000 đ/người</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Giặt sấy</Text>
                <Text className="text-secondary-0">50.000 đ/người</Text>
              </HStack>
              <HStack className="gap-2">
                <SvgIcon name="maxUser" />
                <Text>Dịch vụ khác</Text>
                <Text className="text-secondary-0">250.000đ/phòng</Text>
              </HStack>
            </VStack>
          </VStack>
        </Container>
      </ContentContainer>
      <ShareMenu isOpen={openShare} onClose={() => setOpenShare(false)} />
    </SafeContainer>
  );
}

const ShareMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  room?: any;
}) => {
  const { room } = props;

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Copy link phòng",
      icon: "copy",
    },
    {
      name: "Xem trên web",
      icon: "browser",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1">
          <Text className="font-medium text-primary-0">
            Căn Studio hướng nhìn phố
          </Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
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
          <Text className="font-medium text-primary-0">
            ẢNH PHÒNG
          </Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};

