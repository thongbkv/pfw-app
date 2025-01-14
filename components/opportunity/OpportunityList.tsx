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
import { oppData, users } from "@/api/sampleData";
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
                    pathname: "/(private)/new-reminder",
                    params: { hideStaff: 1 },
                  })
                }
              >
                <ButtonText>Tạo cơ hội</ButtonText>
                <SvgIcon name="starAdd" color={"white"} />
              </Button>
              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Mã cơ hội"
                  selections={["CH000102", "CH000103", "CH000104"].map(
                    (ch) => ({
                      name: ch,
                      value: ch,
                    })
                  )}
                  value={searchParams.ch}
                  placeholder="Tìm theo mã cơ hội"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      ch: selected?.value,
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
                  label="Giai đoạn cơ hội"
                  selections={Object.keys(opportunityLevels).map((key) => {
                    return {
                      value: key,
                      name: opportunityLevels[key].name,
                      icon: 'dot',
                      iconColor: opportunityLevels[key].color,
                    };
                  })}
                  value={searchParams.levelOpp}
                  placeholder="Chọn giai đoạn"
                  onChange={(selected) => {
                    const newItem = {
                      ...searchParams,
                      levelOpp: selected?.value,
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
            data={oppData[0].data}
            itemRenderer={Item}
            itemProps={{
              showUser: true,
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="starFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    100
                  </Text>{" "}
                  cơ hội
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
        <SummaryItem name="Cơ hội thành công" value="80" icon="oppBig" color="#356DF1" bgColor="#EBF5FF"/>
        <SummaryItem name="Tỉ lệ thành công" value="80%" icon="successBig" color="#3CC081" bgColor="#E8F8F4"/>
      </HStack>
      <HStack className="gap-2">
        <SummaryItem name="Tiền thu dự kiến" value="120.000.000đ" icon="estRevenueBig" color="#00597F" bgColor="#CCD6DA4D"/>
        <SummaryItem name="Tiền thu thực tế" value="80.000.000đ" icon="revenueBig" color="#356DF1" bgColor="#EBF5FF"/>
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
