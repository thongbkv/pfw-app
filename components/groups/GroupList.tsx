import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { groups, offices, staffs, users } from "@/api/sampleData";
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
import { StaffRoles, StaffStatuses } from "@/constants/staff";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                className="flex-1"
                onPress={() => router.navigate("/(private)/new-group")}
              >
                <ButtonText>Thêm nhóm</ButtonText>
                <SvgIcon
                  name="groupBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào!"
            data={[
              { status: "hoatDong" },
              { status: "daKhoa" },
              { status: "daKhoa" },
              { status: "daKhoa" },
              { status: "hoatDong" },
              { status: "daKhoa" },
            ]}
            itemRenderer={GroupItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="staff"
                  width={24}
                  variant="filled"
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Tổng{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    10
                  </Text>{" "}
                  nhóm
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const GroupItem = (props: { item: any }) => {
  const { item } = props;
  const navigateToDetail = () => router.navigate("/(private)/new-group");

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={navigateToDetail}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"groupBold"}
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">Ngân Hà</Text>
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity>
            <SvgIcon
              name="edit"
              color={Colors.default.primary}
              onPress={navigateToDetail}
            />
          </TouchableOpacity>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">
            Thuộc nhóm cha (văn phòng)
          </Text>
          <Text className="text-sm">Bình Thạnh</Text>
        </HStack>
      </VStack>
    </Box>
  );
};

const UserMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  user?: any;
}) => {
  const { user } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Thông tin",
      icon: "infoCircleOutline",
    },
    {
      name: "Xem KPI",
      icon: "kpiBold",
    },
    {
      name: "Xem chấm công",
      icon: "menuCheckin",
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
    },
    {
      name: "Tạo mật khẩu mới",
      icon: "key",
      to: "/(private)/new-password",
    },
    {
      name: "Khoá",
      icon: "unlock",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1 items-center">
          <SvgIcon name="staff" variant="bold" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{user?.FullName}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
