import { updatePassword } from "@/api/main/user";
import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
import { Button, ButtonText, HStack, VStack } from "@/components/ui";
import useAutoHideComponent from "@/hooks/useSuccess";
import useToast from "@/hooks/useToast";
import { router, useLocalSearchParams } from "expo-router";

import { useState } from "react";
import { View } from "react-native";

export default function NewPassword() {
  const params: any = useLocalSearchParams();
  const [item, setItem] = useState<any>({password: '', confirmPassword: ''});
  const { show: showToast } = useToast();
  const { show: showSuccess } = useAutoHideComponent();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    updatePassword({
      UserName: params.userName || '96was8',
      Password: item.password,
      ConfirmPassword: item.confirmPassword,
    })
      .then((response) => {
        showSuccess({message: 'Cập nhật mật khẩu thành công!', onAutoClose: () => {
          router.back()
        }})
        setLoading(false);

      })
      .catch((error) => {
        showToast({message: error.message});
        setLoading(false);

      });
  };

  const passwordValid = item.password.length >= 6;

  const passwordMatched =
    passwordValid && item.password === item.confirmPassword;

  return (
    <FormContainer loading={loading}>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormInput
              isRequired
              type="password"
              inputContainerClassName="bg-white"
              allowShowTextPassword
              onChange={(value) => setItem({ ...item, password: value })}
              label="Mật khẩu mới"
              bgColor="white"
            />
            <FormInput
              isRequired
              type="password"
              allowShowTextPassword
              label="Nhập lại mật khẩu"
              onChange={(value) => setItem({ ...item, confirmPassword: value })}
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
          <Container>
            <HStack className="gap-2">
              <Button
                className="flex-1 py-3"
                disabled={!passwordMatched}
                onPress={handleSubmit}
                action={passwordMatched ? "primary" : "disabled"}
              >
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
