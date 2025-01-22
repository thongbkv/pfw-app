import { View, Text as ReactText } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import { Box, Button, ButtonText, HStack, SvgIcon, Text, VStack } from "../ui";
import { buildings, revData, users } from "@/api/sampleData";
import { useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";
import { BuildingFilterRoomStatus } from "@/constants/building";
import { RoomStatus } from "@/constants/room";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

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
                <FormSelect
                  label="Toà nhà có"
                  clearable
                  selections={Object.keys(BuildingFilterRoomStatus).map(
                    (key) => {
                      return {
                        value: key,
                        name: BuildingFilterRoomStatus[key].name,
                      };
                    }
                  )}
                  value={searchParams.roomStatus}
                  placeholder="Chọn trạng thái toà nhà"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      roomStatus: selected?.value,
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
              <HStack className="gap-1">
                <SvgIcon name="advanceFilter" color={Colors.default.primary} />
                <Text className="underline text-primary-0 font-medium">
                  Mở rộng điều kiện lọc
                </Text>
              </HStack>
            </VStack>
          </Container>

          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            contentHeader={<BuildingSummary />}
            data={revData}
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
                    10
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

const formatNumber = (value: number | string | undefined) =>
  !value ? "0" : value.toString().padStart(2, "0");
const getPercent = (value: number, total: number) =>
  Math.round((value * 100) / total);

function BuildingSummary(props: any) {
  const data = props.data || {};
  const apartmentSummaryPercent: any = {
    trong: data.apartmentTotal
      ? getPercent(data.trongTotal, data.apartmentTotal)
      : 0,
    sapTrong: data.apartmentTotal
      ? getPercent(data.sapTrongTotal, data.apartmentTotal)
      : 0,
    dangCoc: data.apartmentTotal
      ? getPercent(data.dangCocTotal, data.apartmentTotal)
      : 0,
  };

  apartmentSummaryPercent.dangO = data.apartmentTotal
    ? 100 -
      apartmentSummaryPercent.trong -
      apartmentSummaryPercent.dangCoc -
      apartmentSummaryPercent.sapTrong
    : 0;

  return (
    <VStack className="bg-bg-1 rounded-xl p-3 gap-3 w-full mb-6">
      <HStack className="justify-between">
        <BuildingSummaryFirstItem number={"100"} title="Phòng" />
        <BuildingSummaryFirstItem number={"6"} title="Người dùng" />
        <BuildingSummaryFirstItem number={"8"} title="Nhân viên" />
      </HStack>

      <HStack className="justify-between pr-3">
        <BuildingSummarySecondItem
          percent={`~20%`}
          number={"20"}
          title="P. Đang trống"
          color={RoomStatus.trong.color}
        />

        <BuildingSummarySecondItem
          percent={`~10%`}
          number={"10"}
          title="P. Sắp trống"
          color={RoomStatus.sapTrong.color}
        />

        <BuildingSummarySecondItem
          percent={`~10%`}
          number={"10"}
          title="P. Đang cọc"
          color={RoomStatus.dangCoc.color}
        />

        <BuildingSummarySecondItem
          percent={`~60%`}
          number={"60"}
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
        <Text className="font-medium" style={{ color: props.color }}>
          {props.number}
        </Text>
        <View className="absolute" style={{ top: 2, left: 23 }}>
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
      <Text className="text-xs text-wrap">{props.title}</Text>
    </VStack>
  );
}
const Item = (props: { item: any }) => {
  const item = props.item;
  const navigateToBuildingDetail = (params?: any) => {
    router.navigate({ pathname: "/(private)/(tabs)/more/building-map" });
  };

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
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
                  width={16}
                  height={16}
                  color={Colors.default.secondary}
                />
                <Text className="text-secondary-0  text-sm font-medium underline">
                  Xem trên web
                </Text>
              </HStack>
              <HStack className="items-center gap-1">
                <SvgIcon name="map" color={Colors.default.primary} />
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
            <Text className="text-sm w-1/3 text-text-extra">Giá thuê</Text>
            <Text className="flex-1 text-sm">5.000.000đ - 8.000.000đ</Text>
          </HStack>
          <VStack className="gap-1">
            <HStack className="gap-3 items-center justify-between">
              <Text className="text-sm w-1/3 text-text-extra">Số phòng</Text>
              <Text className="flex-1 text-sm">16 phòng</Text>
            </HStack>
          </VStack>
          <VStack className="gap-1">
            <HStack className="gap-3 justify-between">
              <Text className="text-sm w-1/3 text-text-extra">Chi tiết</Text>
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
                  {formatNumber(5)} phòng <ReactText>Đang trống</ReactText>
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
                  {formatNumber(5)} phòng <ReactText>Sắp trống</ReactText>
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
                  {formatNumber(5)} phòng <ReactText>Đang cọc</ReactText>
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
                  {formatNumber(5)} phòng <ReactText>Đang ở</ReactText>
                </ReactText>
              </Text>
            </HStack>
          </VStack>
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/3 text-text-extra">Người dùng</Text>
            <HStack className="gap-1 flex-1">
              <Text className="text-sm">Tuấn Anh, Hà My, Anh Tú</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
          </HStack>
          <HStack className="gap-3 items-center justify-between">
            <Text className="text-sm w-1/3 text-text-extra">Nhân viên</Text>
            <HStack className="gap-1 flex-1">
              <Text className="text-sm">trangvm</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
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
