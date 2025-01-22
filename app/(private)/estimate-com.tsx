import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCheckbox from "@/components/FormCheckbox";
import FormDate from "@/components/FormDate";
import FormImage from "@/components/FormImage";
import FormInput from "@/components/FormInput";
import FormPhone from "@/components/FormPhone";
import FormRadio from "@/components/FormRadio";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import FormTagInput from "@/components/FormTagInput";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  FormControl,
  FormControlLabel,
  HStack,
  VStack,
  Text,
  ButtonGroup,
  Button,
  ButtonText,
  SvgIcon,
  Avatar,
  AvatarImage,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { UserSources } from "@/constants/user";
import { useAddress } from "@/hooks/useAddress";
import { useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { headerOptions } from "./_layout";
import { useLocalSearchParams, useNavigation } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { buildings, users } from "@/api/sampleData";
import { JobTypes } from "@/constants/job";
import { ReminderStatuses } from "@/constants/reminder";
import { XDivider } from "@/components/Divider";

export default function NewReminder() {
  const [item, setItem] = useState<any>({});
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();
  const navigation = useNavigation();
  const params: any = useLocalSearchParams();

  const { show: showToast } = useToast();

  return (
    <SafeContainer className="bg-white">
      <ContentContainer className="">
        <Container className="flex-1">
          <VStack className="gap-6">
            <HStack className="justify-between gap-2 flex-1">
              <SvgIcon name="wallet" width={20} height={20} />
              <VStack className="flex-1">
                <Text className="text-lg font-semibold text-primary-0">
                  Tổng thu nhập tạm tính
                </Text>
                <Text className="text-sm text-text-extra">
                  Từ 01/01 tới 18/01/2025
                </Text>
              </VStack>
              <Text className="w-2/5 text-right text-lg font-semibold text-primary-0">
                20.849.000đ
              </Text>
            </HStack>
            <XDivider />
            <VStack className="gap-6">
              <Item
                type="checkin"
                title={"Lương trách nghiệm"}
                value={"2.400.000đ"}
                extra1Name={"Ngày công tính lương"}
                extra1Value={"20"}
                extra2Name={"Lương trách nhiệm cơ bản"}
                extra2Value={"3.000.000đ/25 ngày"}
              />
              <Item
                type="bonus"
                title={"Hoa hồng cá nhân theo doanh thu"}
                value={"6.270.000đ"}
                extra1Name={"Doanh thu"}
                extra1Value={"19.000.000đ"}
                extra2Name={"% Hoa hồng"}
                extra2Value={"33%"}
              />
              <Item
                type="bonus"
                title={"Hoa hồng cá nhân theo doanh thu"}
                value={"6.270.000đ"}
                extra1Name={"Doanh thu"}
                extra1Value={"19.000.000đ"}
                extra2Name={"% Hoa hồng"}
                extra2Value={"33%"}
              />
              <Item
                type="bonus"
                title={"Hoa hồng cá nhân theo doanh thu"}
                value={"6.270.000đ"}
                extra1Name={"Doanh thu"}
                extra1Value={"19.000.000đ"}
                extra2Name={"% Hoa hồng"}
                extra2Value={"33%"}
              />
              <Item
                type="bonus"
                title={"Hoa hồng cá nhân theo doanh thu"}
                value={"6.270.000đ"}
                extra1Name={"Doanh thu"}
                extra1Value={"19.000.000đ"}
                extra2Name={"% Hoa hồng"}
                extra2Value={"33%"}
              />
              <Item
                type="extra"
                title={"Phụ cấp hỗ trợ (phòng)"}
                value={"6.270.000đ"}
                extra1Name={"Phòng xuất bản"}
                extra1Value={"460"}
                extra2Name={"Đơn vị tính"}
                extra2Value={"9.000đ/phòng"}
              />
              <Item
                type="extra"
                title={"Phụ cấp hỗ trợ (tòa nhà)"}
                value={"6.270.000đ"}
                extra1Name={"Toà nhà xuất bản"}
                extra1Value={"460"}
                extra2Name={"Đơn vị tính"}
                extra2Value={"15.000đ/toà nhà"}
              />
              <Item
                type="extra"
                title={"Phụ cấp gửi xe"}
                value={"104.000đ"}
                extra1Name={"Ngày công tại công ty"}
                extra1Value={"13"}
                extra2Name={"Đơn vị tính"}
                extra2Value={"15.000đ/toà nhà"}
              />
            </VStack>
          </VStack>
        </Container>
      </ContentContainer>
    </SafeContainer>
  );
}

const Item = (props: {
  type: string;
  title: string;
  value: string;
  extra1Name: string;
  extra1Value: string;
  extra2Name: string;
  extra2Value: string;
}) => {
  const {
    type,
    title,
    value,
    extra1Name,
    extra1Value,
    extra2Name,
    extra2Value,
  } = props;
  let icon: string = "";
  if (type === "checkin") {
    icon = "checkinBold";
  } else if (type === "bonus") {
    icon = "bonus";
  } else if (type === "extra") {
    icon = "extraSalary";
  }

  return (
    <HStack className="gap-2">
      <SvgIcon name={icon} width={20} height={20} />
      <VStack className="gap-1 flex-1">
        <HStack>
          <Text className="font-medium  w-3/5">{title}</Text>
          <Text className="font-medium text-right flex-1">{value}</Text>
        </HStack>
        <HStack>
          <Text className="text-sm w-3/5 text-text-extra">{extra1Name}</Text>
          <Text className="text-sm flex-1 text-right  text-text-extra">
            {extra1Value}
          </Text>
        </HStack>
        <HStack>
          <Text className="text-sm  w-3/5 text-text-extra">{extra2Name}</Text>
          <Text className="text-sm flex-1 text-right  text-text-extra">
            {extra2Value}
          </Text>
        </HStack>
      </VStack>
    </HStack>
  );
};
