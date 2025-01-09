import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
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
              type="password"
              inputContainerClassName="bg-white"
              allowShowTextPassword
              label="Mật khẩu mới"
              bgColor="white"
            />
            <FormInput
              isRequired
              type="password"
              allowShowTextPassword
              label="Nhập lại mật khẩu"
              bgColor="white"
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
            <HStack className="gap-2">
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
