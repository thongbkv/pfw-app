import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import {
  HStack,
  VStack,
  Text,
  Button,
  ButtonText,
  SvgIcon,

} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useAddress } from "@/hooks/useAddress";
import { useState } from "react";
import { View } from "react-native";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import useToast from "@/hooks/useToast";
import { apartments, buildings, users } from "@/api/sampleData";
import { ConfirmDeleteButton } from "@/utils";

export default function MatchCodePrice() {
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
    <FormContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <CommonAccordion title={"Thông tin cơ hội & mã tiền thu"}>
            <Container className="pt-3 pb-6">
              <VStack className="gap-6">
                <FormInput label="Mã cơ hội" isDisabled value={"CH000102"} />
                <FormInput label="Mã tiền thu" value={"TT000016"} />
                <FormInput
                  isRequired
                  label="Giá trị tiền thu"
                  value={3800000}
                  className="flex-1"
                  isDisabled
                  type="number"
                  rightSlot={
                    <SvgIcon name="vnd" color={Colors.default.disableText} />
                  }
                />
                <FormDate
                  label="Ngày thu tiền thực tế"
                  isRequired
                  isDisabled
                  value={"18/11/2024 10:10"}
                />
                <FormSearchableSelect
                  isRequired
                  label={"Toà nhà"}
                  selections={buildings.map((item: any) => ({
                    name: item.Name,
                    value: item.Id,
                  }))}
                  clearable
                  onChange={(selected) => {
                    setItem({ ...item, buildingId: selected?.value });
                  }}
                  value={item.buildingId}
                />
                <FormSearchableSelect
                  isRequired
                  label={"Tên phòng"}
                  selections={apartments.map((item: any) => ({
                    name: item.Name,
                    value: item.Id,
                  }))}
                  clearable
                  onChange={(selected) => {
                    setItem({ ...item, buildingId: selected?.value });
                  }}
                  value={item.buildingId}
                />
                <FormInput
                  label="Người dùng"
                  isDisabled
                  value={"Thùy Linh - 0981234555"}
                />
                <FormInput label="Nhân viên" value={"trangvm"} isDisabled />
              </VStack>
            </Container>
          </CommonAccordion>
        </VStack>
      </ContentContainer>
      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container>
            <VStack className="gap-2">
              <HStack className="w-full gap-2">
                <Button className="flex-1 py-3">
                  <ButtonText className="font-medium">Khớp mã</ButtonText>
                </Button>
                <Button variant="outline" className="flex-1 py-3" onPress={() => router.back()}>
                  <ButtonText className="font-medium">Huỷ</ButtonText>
                </Button>
              </HStack>
              <HStack className="justify-center">
                <ConfirmDeleteButton
                  // onConfirm={onDelete}
                  message="Bạn có chắc chắn muốn xóa công việc này?"
                />
              </HStack>
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
