import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import { Button, ButtonText, HStack, VStack } from "@/components/ui";

import { useState } from "react";
import { View } from "react-native";

export default function NewPassword() {
  const [item, setItem] = useState<any>({});

  return (
    <FormContainer>
      <ContentContainer>
        <Container className="pt-0">
          <VStack className="gap-6">
            <FormInput
              isRequired
              inputContainerClassName="bg-white"
              label="Tên nhóm"
              bgColor="white"
            />
            <FormSelect
              label="Nhóm cha (văn phòng)"
              isRequired
              selections={[{ name: "Bình Thạnh", value: "bt" }]}
              value={item.parent}
              onChange={(selected) => {
                const newSearchParams = {
                  ...item,
                  parent: selected?.value,
                };
                setItem(newSearchParams);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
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
            <HStack className="w-full gap-2">
              <Button className="flex-1 py-3">
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button variant="outline" className="flex-1 py-3">
                <ButtonText className="font-medium">Huỷ</ButtonText>
              </Button>
            </HStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
