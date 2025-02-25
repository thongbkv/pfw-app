import {
  jobData,
  mediaData,
  oppData,
  reactData,
  staffs,
  users,
} from "@/api/sampleData";
import UserNavigate from "@/components/commons/UserNavigate";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import MenuSheet from "@/components/MenuSheet";
import { StatusSelect } from "@/components/reminders/ReminderList";
import {
  HStack,
  SvgIcon,
  VStack,
  Text,
  Box,
  Button,
  ButtonText,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import {
  opportunityLevels,
  opportunityPriceStatus,
} from "@/constants/opportunity";
import { UserStatuses } from "@/constants/user";
import { router, useRouter } from "expo-router";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";

export const OpportunityTab = (props: {type?: string}) => {
  const { type } = props;

  return (
    <VStack className="w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="starBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Cơ hội</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => router.navigate("/(private)/new-opportunity")}
      >
        <ButtonText>Tạo cơ hội</ButtonText>
        <SvgIcon name="starAdd" color={"white"} />
      </Button>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={(type === 'staff' ? users : staffs).map((user) => ({
            name: type === 'staff' ? user.FullName : `${user.UserName} - ${user.FullName}`,
            value: user.UserName,
          }))}
          className="flex-1"
          placeholder={type === 'staff' ? 'Người dùng' : "Nhân viên"}
        />
      </HStack>
      <SectionList
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `job-${item.id}-${index}`}
        scrollEnabled={false}
        sections={oppData}
        renderItem={({ section, item, index, separators }) => (
          <Item key={`opp-${index}`} disabledUser={type === 'user'} disabledStaff={type==='staff'} item={item} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
      />
    </VStack>
  );
};

export const Item = (props: { item: any; disabledUser?: boolean, disabledStaff?: boolean }) => {
  const { disabledStaff, disabledUser } = props;
  const item = props.item;
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <TouchableOpacity onPress={() => setOpenMenu(true)}>
            <HStack className="gap-1 items-center">
              <SvgIcon
                name={"starBold"}
                width={20}
                height={20}
                color={Colors.default.primary}
              />
              <Text className="text-primary-0 font-medium flex-1">
                {item.code}
              </Text>

              <SvgIcon name="threeDot" color={Colors.default.primary} />
            </HStack>
          </TouchableOpacity>

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Giai đoạn cơ hội
            </Text>
            <Text
              className="flex-1 text-sm font-medium"
              style={{ color: opportunityLevels[item.levelOpportunity].color }}
            >
              {opportunityLevels[item.levelOpportunity].name}
            </Text>
          </HStack>
          {item.levelOpportunity === "thanhCong" ? (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Phòng</Text>
                <Text className="flex-1 text-sm">{item.apartmentName}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Trạng thái tiền thu
                </Text>
                <Text
                  className="flex-1 text-sm font-medium"
                  style={{
                    color: opportunityPriceStatus[item.priceStatus].color,
                  }}
                >
                  {opportunityPriceStatus[item.priceStatus].name}
                </Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Mã tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.priceCode}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.valuePrice}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền thực tế
                </Text>
                <Text className="flex-1 text-sm">{item.dateGetPrice}</Text>
              </HStack>
            </>
          ) : (
            <>
              {item.levelOpportunity === "thatBai" && (
                <HStack className="items-center gap-3">
                  <Text className="w-1/3 text-text-extra text-sm">
                    Lý do thất bại
                  </Text>
                  <Text className="flex-1 text-sm">{item.reason}</Text>
                </HStack>
              )}
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị cơ hội
                </Text>
                <Text className="flex-1 text-sm">{item.valueOpportunity}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền dự kiến
                </Text>
                <Text className="flex-1 text-sm">{item.estimatedTimeStar}</Text>
              </HStack>
            </>
          )}
          {!disabledUser && (
            <HStack className="gap-3">
              <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
              <VStack className="flex-1 gap-1">
                <UserNavigate
                  item={{ name: `${item.user.fullname} - ${item.user.phone}` }}
                />
                <HStack>
                  <Text className="py-1 px-2 rounded-lg bg-secondary-0 text-sm text-white">
                    {item.user.role}
                  </Text>
                </HStack>
              </VStack>
            </HStack>
          )}

          {!disabledStaff && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" item={{ name: `trangvm` }} />
          </HStack>}
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">22/11/2024 08:00</Text>
          </HStack>
        </VStack>
      </VStack>
      <OpportunityMenu
        item={item}
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
      />
    </Box>
  );
};

const OpportunityMenu = (props: {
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
      name: "Khớp mã tiền thu",
      icon: "plug",
      to: "/(private)/match-code-price",
    },
    {
      name: "Sửa cơ hội",
      icon: "edit",
      to: "/(private)/new-opportunity",
    },
    {
      name: "Sửa mã tiền thu",
      icon: "edit",
      to: "/(private)/match-code-price",
    },
    {
      name: "Xem cơ hội",
      icon: "eye",
      to: "/(private)/detail-opportunity",
    },
    {
      name: "Duyệt",
      icon: "sign",
    },
    {
      name: "Xoá cơ hội",
      icon: "trash",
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
