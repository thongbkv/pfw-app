import {
  oppData,
  staffs,
  users
} from "@/api/sampleData";
import UserNavigate from "@/components/commons/UserNavigate";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import MenuSheet from "@/components/MenuSheet";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import {
  lostReasonMap,
  opportunityLevels,
  opportunityLevelsMap,
  opportunityPriceStatus,
  opportunityPriceStatusMap,
} from "@/constants/opportunity";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles } from "@/constants/user";
import { currencyFormat } from "@/utils";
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
        onPress={() => router.navigate("/(private)/new-edit-opportunity")}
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

  const userRoles = item.User?.Roles?.map((r: any) => {
    const roleCode = UserRoleIdMap[r]
    if (roleCode) {
      return {
        name: UserRoles[roleCode].name,
        color: UserRoles[roleCode].color,
      };
    } else {
      return {
        name: AllRoleIdMapNames[r] || r,
        color: "#96969E",
      };
    }
  });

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
                {item.Id}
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
              style={{ color: opportunityLevelsMap[item.StageId]?.color }}
            >
              {opportunityLevelsMap[item.StageId]?.name}
            </Text>
          </HStack>
          {opportunityLevelsMap[item.StageId]?.code === "thanhCong" ? (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Phòng</Text>
                <Text className="flex-1 text-sm">{item.ApartmentName}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Trạng thái tiền thu
                </Text>
                <Text
                  className="flex-1 text-sm font-medium"
                  style={{
                    color: opportunityPriceStatusMap[item.StatusId]?.color,
                  }}
                >
                  {opportunityPriceStatusMap[item.StatusId]?.name}
                </Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Mã tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.BankNoteId}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị tiền thu
                </Text>
                <Text className="flex-1 text-sm">{currencyFormat(item.Amount)}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền thực tế
                </Text>
                <Text className="flex-1 text-sm">{item.PaymentDateStr}</Text>
              </HStack>
            </>
          ) : (
            <>
              {item.levelOpportunity === "thatBai" && (
                <HStack className="items-center gap-3">
                  <Text className="w-1/3 text-text-extra text-sm">
                    Lý do thất bại
                  </Text>
                  <Text className="flex-1 text-sm">{item.ReasonName}</Text>
                </HStack>
              )}
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị phòng
                </Text>
                <Text className="flex-1 text-sm">{currencyFormat(item.ApartmentPrice)}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền dự kiến
                </Text>
                <Text className="flex-1 text-sm">{item.EstimatedPaymentDateStr}</Text>
              </HStack>
            </>
          )}
          {!disabledUser && item.User && (
            <HStack className="gap-3">
              <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
              <VStack className="flex-1 gap-1">
                <UserNavigate
                  item={{ name: `${item.User.FullName} - ${item.User.PhoneNumber}`, value: item.User.UserName }}
                />
                <HStack>
                  <Text className="py-1 px-2 rounded-lg bg-secondary-0 text-sm text-white">
                    {userRoles.map((role: any) => role.name).join(', ')}
                  </Text>
                </HStack>
              </VStack>
            </HStack>
          )}

          {!disabledStaff && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" item={{ name: item.SaleUserName, value: item.SaleUserName }} />
          </HStack>}
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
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
      to: "/(private)/new-edit-opportunity",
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
