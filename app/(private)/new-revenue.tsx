import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import {
  HStack,
  VStack,
  Button,
  ButtonText,
  SvgIcon,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import useToast from "@/hooks/useToast";
import { revMethods } from "@/constants/rev";

export default function NewRevenue() {
  const [item, setItem] = useState<any>({});
  const navigation = useNavigation();
  const params: any = useLocalSearchParams();

  const { show: showToast } = useToast();

  return (
    <FormContainer>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormInput
              label="Mã tiền thu"
              isRequired
              isDisabled
              value={"TT000102"}
            />
            <FormSelect
              label="Hình thức thanh toán"
              selections={revMethods}
              value={item.revMethod}
              clearable
              placeholder="Chọn hình thức thanh toán"
              inputBackgroundColor="white"
              selectedBackgroundColor="white"
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  revMethod: selected?.value,
                };
                setItem(newItem);
              }}
            />
            <FormDate isRequired bgColor="white" label="Ngày thu tiền" />
            <FormInput
              isRequired
              label="Giá trị tiền thu"
              value={item.value}
              className="flex-1"
              type="number"
              bgColor="white"
              onChange={(value) => setItem({ ...item, value: value })}
              rightSlot={<SvgIcon name="vnd" color={Colors.default.primary} />}
            />
            <FormInput
              isRequired
              multiline
              label="Ghi chú tiền thu"
              bgColor="white"
              value={item.note}
              className="flex-1"
              onChange={(value) => setItem({ ...item, note: value })}
            />
          </VStack>
        </Container>
      </ContentContainer>

      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container className="py-0">
            <HStack className="gap-2 w-full">
              <Button className="flex-1 py-3">
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button variant="outline" className="flex-1 py-3">
                <ButtonText className="font-medium">Huỷ</ButtonText>
              </Button>
            </HStack>
            <Button action="negative" className="mt-4" variant="link">
              <ButtonText className="font-medium underline">Xoá</ButtonText>
            </Button>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
