import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Input,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { oppData, revData, users } from "@/api/sampleData";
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
import { opportunityLevels } from "@/constants/opportunity";
import { Item } from "../users/components/OpportunityTab";
import { revMethods, revRange, revStatus } from "@/constants/rev";
import { copyToClipboard, currencyFormat } from "@/utils";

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
              <Button
                action="secondary"
                onPress={() =>
                  router.navigate({
                    pathname: "/(private)/new-revenue",
                  })
                }
              >
                <ButtonText>Tạo tiền thu</ButtonText>
                <SvgIcon
                  name="revenueBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Mã tiền thu"
                  selections={["TT000102", "TT000103", "TT000104"].map(
                    (tt) => ({
                      name: tt,
                      value: tt,
                    })
                  )}
                  value={searchParams.tt}
                  placeholder="Tìm theo mã tiền thu"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      tt: selected?.value,
                    };
                    setSearchParams(newSearchParams);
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
                <FormSelect
                  label="Trạng thái tiền thu"
                  clearable
                  selections={Object.keys(revStatus).map((key) => {
                    return {
                      value: key,
                      name: revStatus[key].name,
                      icon: "dot",
                      iconColor: revStatus[key].color,
                    };
                  })}
                  value={searchParams.revStatus}
                  placeholder="Chọn trạng thái"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      revStatus: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Giá trị tiền thu"
                  clearable
                  selections={revRange}
                  value={searchParams.revRange}
                  placeholder="Chọn khoảng giá"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      revRange: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  onChange={(value) => {
                    const newSearchParams = {
                      ...searchParams,
                      dateRev: value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  value={searchParams.dateRev}
                  label="Ngày thu tiền thực tế"
                  placeholder="Chọn khoảng thời gian"
                />
                <FormSelect
                  label="Hình thức thanh toán"
                  selections={revMethods}
                  value={searchParams.revMethod}
                  clearable
                  placeholder="Chọn hình thức thanh toán"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      revMethod: selected?.value,
                    };
                    setSearchParams(newItem);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            contentHeader={<Summary />}
            data={revData}
            itemRenderer={RevItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="revenueFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    80
                  </Text>{" "}
                  tiền thu
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const Summary = () => {
  return (
    <VStack className="gap-2 mb-6">
      <HStack className="gap-2">
        <SummaryItem
          name="Tiền thu thực tế"
          value="80.000.000đ"
          icon="revenueBig"
          color="#356DF1"
          bgColor="#EBF5FF"
        />
      </HStack>
    </VStack>
  );
};

const SummaryItem = (props: {
  name: string;
  value: string;
  color: string;
  bgColor: string;
  icon: string;
}) => {
  const { name, value, color, bgColor, icon } = props;
  return (
    <View
      className="rounded-lg flex-1"
      style={{
        paddingTop: 14,
        paddingBottom: 14,
        backgroundColor: bgColor,
      }}
    >
      <HStack
        className="px-3 justify-between items-center"
        style={{ borderLeftWidth: 2, borderLeftColor: color }}
      >
        <VStack className="gap-1">
          <Text className="text-xs">{name}</Text>
          <Text className="text-sm font-medium" style={{ color: color }}>
            {value}
          </Text>
        </VStack>
        <SvgIcon name={icon} />
      </HStack>
    </View>
  );
};

const RevItem = (props: { item: any }) => {
  const item = props.item;
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <SvgIcon
              name={"revenueBold"}
              width={20}
              height={20}
              color={Colors.default.primary}
            />
            <Text className="text-primary-0 font-medium flex-1">
              {item.code}
            </Text>
            <HStack className="gap-6">
              <TouchableOpacity onPress={() => copyToClipboard(item.code)}>
                <SvgIcon
                  name="copy"
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
              </TouchableOpacity>
              {item.status === "chuaKhop" && (
                <>
                  <TouchableOpacity>
                    <SvgIcon
                      name="threeDot"
                      width={20}
                      height={20}
                      color={Colors.default.primary}
                      onPress={() => setOpenMenu(true)}
                    />
                  </TouchableOpacity>
                  <RevMenu
                    item={item}
                    isOpen={openMenu}
                    onClose={() => setOpenMenu(false)}
                  />
                </>
              )}
            </HStack>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Hình thức thanh toán
            </Text>
            <Text className="flex-1 text-sm">{item.paymentMethodName}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Ghi chú tiền thu
            </Text>
            <Text className="flex-1 text-sm">{item.note}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Giá trị tiền thu
            </Text>
            <Text className="flex-1 text-sm">{currencyFormat(item.value)}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày thu tiền</Text>
            <Text className="flex-1 text-sm">{item.revDate}</Text>
          </HStack>

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Trạng thái tiền thu
            </Text>
            <Text
              className="flex-1 text-sm font-medium"
              style={{
                color: revStatus[item.status].color,
              }}
            >
              {revStatus[item.status].name}
            </Text>
          </HStack>
          {item.status === "daKhop" && (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Mã cơ hội</Text>
                <Text className="flex-1 text-sm">{item.oppCode}</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Người dùng
                </Text>
                <VStack className="flex-1 gap-1">
                  <HStack className="gap-1">
                    <Text className="w-fit text-sm">{`${item.user.fullname} - ${item.user.phone}`}</Text>
                    <SvgIcon name="logout" color={Colors.default.primary} />
                  </HStack>
                  <HStack>
                    <Text className="py-1 px-2 rounded-lg bg-secondary-0 text-sm text-white">
                      {item.user.role}
                    </Text>
                  </HStack>
                </VStack>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
                <HStack className="gap-1 flex-1">
                  <Text className="w-fit text-sm">{item.staff}</Text>
                  <SvgIcon name="logout" color={Colors.default.primary} />
                </HStack>
              </HStack>
            </>
          )}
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
      to: "/(private)/match-code-price",
    },
    {
      name: "Sửa",
      icon: "edit",
      to: "/(private)/new-opportunity",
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
