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
} from "../ui";
import { Colors } from "@/constants/Colors";
import { useState } from "react";
import { XDivider, YDivider } from "../Divider";
import { router } from "expo-router";
import MenuSheet from "../MenuSheet";
import Carousel from "../gallery/Carousel";
import { mediaData, mediaData2 } from "@/api/sampleData";

const Gallery = () => {
  const [openCarousel, setOpenCarousel] = useState<number | null>();
  const [openShareMenu, setOpenShareMenu] = useState<any>();
  const images = mediaData2;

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
        {images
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
            </TouchableOpacity>
          ))}
      </HStack>
      <Carousel
        open={!!openCarousel}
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

export default function () {
  const [showMore, setShowMore] = useState(false);
  const [openShare, setOpenShare] = useState(false);

  return (
    <SafeContainer className="bg-white">
      <ContentContainer className="pt-0 bg-white">
        <VStack className="gap-6">
          <Gallery />

          <Container className="flex-1">
            <VStack className="gap-6">
              <HStack className="justify-between">
                <Text className="text-primary-0 font-semibold text-lg">
                  Căn Studio hướng nhìn phố
                </Text>
                <TouchableOpacity onPress={() => setOpenShare(true)}>
                  <SvgIcon name="share" color={Colors.default.primary} />
                </TouchableOpacity>
              </HStack>
              <View className="p-2 bg-white border-[1.5px] rounded-xl w-full">
                <VStack className="gap-4 w-full">
                  <HStack className="flex-1 justify-center gap-2">
                    <VStack className="w-1/4 gap-2 rounded justify-center items-center bg-[#F8F5F1]">
                      <SvgIcon name="building" />
                      <Text className="text-xs">ID: 2212</Text>
                    </VStack>
                    <VStack className="flex-1 gap-2">
                      <Text className="text-sm font-medium text-primary-0">
                        AT Cozy House Bình Thạnh
                      </Text>
                      <Text className="text-sm">
                        Lê Quang Đạo, phường 14, quận Bình Thạnh, Hồ Chí Minh
                      </Text>
                      <HStack className="justify-between">
                        <HStack className="items-center gap-1">
                          <SvgIcon
                            name="browser"
                            color={Colors.default.secondary}
                          />
                          <Text className="text-secondary-0  text-sm font-medium underline">
                            Xem trên web
                          </Text>
                        </HStack>
                        <HStack className="items-center gap-1">
                          <SvgIcon name="map" />
                          <Text className="text-primary text-sm font-medium underline">
                            Xem sơ đồ
                          </Text>
                        </HStack>
                      </HStack>
                    </VStack>
                  </HStack>
                  <XDivider />
                  <VStack className="gap-3 flex-1 w-full">
                    <HStack className="gap-3 items-center justify-between">
                      <Text className="text-sm w-1/3 text-text-extra">
                        Giá gốc
                      </Text>
                      <Text className="flex-1 text-sm">6.000.000đ</Text>
                    </HStack>
                    <VStack className="gap-1">
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-text-extra">
                          Giá ưu đãi
                        </Text>
                        <Text className="flex-1 text-sm">5.000.000đ</Text>
                      </HStack>
                      <HStack className="gap-3 items-center justify-between">
                        <Text className="text-sm w-1/3 text-[#EF6A85]">*</Text>
                        <Text className="flex-1 text-sm text-[#EF6A85]">
                          Áp dụng từ 15/12/2024 tới 30/12/2024
                        </Text>
                      </HStack>
                    </VStack>
                    {showMore && (
                      <>
                        <VStack className="gap-1">
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-text-extra">
                              Hoa hồng
                            </Text>
                            <Text className="flex-1 text-sm">5.000.000đ</Text>
                          </HStack>
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-[#EF6A85]">
                              *
                            </Text>
                            <Text className="flex-1 text-sm text-[#EF6A85]">
                              Trên 6 tháng và dưới 12 tháng
                            </Text>
                          </HStack>
                        </VStack>
                        <VStack className="gap-1">
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-text-extra">
                              Thưởng nóng
                            </Text>
                            <Text className="flex-1 text-sm">5.000.000đ</Text>
                          </HStack>
                          <HStack className="gap-3 items-center justify-between">
                            <Text className="text-sm w-1/3 text-[#EF6A85]">
                              *
                            </Text>
                            <Text className="flex-1 text-sm text-[#EF6A85]">
                              Trước 22/12/2024
                            </Text>
                          </HStack>
                        </VStack>
                        <HStack className="gap-3 items-center justify-between">
                          <Text className="text-sm w-1/3 text-text-extra">
                            Nhân viên
                          </Text>
                          <HStack className="gap-1 flex-1">
                            <Text className="text-sm">trangvm</Text>
                            <SvgIcon
                              name="logout"
                              color={Colors.default.primary}
                            />
                          </HStack>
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
                  <Text>2 người</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>2 xe máy</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>2 phòng tắm</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>100 m2</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Tầng 2</Text>
                </HStack>
              </VStack>
              <VStack>
                <Text className="text-primary-0 font-semibold gap-2">
                  Nội thất
                </Text>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Giường</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Bếp</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Tủ quần áo</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Tủ lạnh</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Bàn ghế</Text>
                </HStack>
              </VStack>
              <VStack>
                <Text className="text-primary-0 font-semibold gap-2">
                  Tiện nghi
                </Text>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Ban công</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Báo cháy phòng</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Cửa sổ</Text>
                </HStack>
                <HStack className="gap-2">
                  <SvgIcon name="maxUser" />
                  <Text>Cửa thoát hiểm</Text>
                </HStack>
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
        </VStack>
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

