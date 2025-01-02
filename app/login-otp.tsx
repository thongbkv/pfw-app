import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import React from "react";
import {
  VStack,
  Input,
  Text,
  Button,
  Box,
  InputField,
  InputSlot,
  Heading,
  ButtonText,
  SvgIcon,
  FormControl,
} from "@/components/ui";
import AuthContainer from "@/components/AuthContainer";
import { View } from "react-native";
import { validatePhone } from "@/utils";
import { commonErrorCodes, sendLoginOTP } from "@/api/auths";
import { useSession } from "@/lib/session/Provider";
import { Colors } from "@/constants/Colors";

export default function LoginScreen() {
  const [phone, setPhone] = useState("");
  const [focus, setFocus] = useState<string | null>();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>();
  const { signOut, session } = useSession();

  useEffect(() => {
    if (session) {
      signOut();
    }
  }, [])

  const submit = async () => {
    setLoading(true);
    sendLoginOTP(phone).then(response => {
      router.replace({pathname: "/confirm-otp", params: {phone, type: 'sign_in'}});
      setLoading(false);
    }).catch(error => {
      setError(error.message);
      setLoading(false);
    })
  };

  const phoneInputActive = focus === "phone" || phone.length;
  const isValidPhone = validatePhone(phone);


  return (
    <AuthContainer loading={loading}>
      <View>
        <Box className="gap-1 mb-6">
          <Heading
            size="2xl"
            className="color-primary text-center"
          >
            Đăng nhập
          </Heading>
          <Text className="text-center text-base-color">
            Đam mê - Sáng tạo - Chia sẻ -{"\n"}Đắc nhân tâm - Tư duy tích cực
          </Text>
        </Box>

        <VStack className="mx-auto gap-2">
          <FormControl className="w-full">
            <Input
              size="lg"
              isInvalid={!!phone?.length && !isValidPhone}
              className={`rounded-[12px] py-4 px-6 b h-fit w-full ${phoneInputActive ? (!!phone?.length && !isValidPhone ? "" : "border-primary-0") : " input-unfill"}`}
            >
              <InputSlot>
                <SvgIcon
                  name="phone"
                  color={Colors.default.primary}
                />
              </InputSlot>
              <InputField
                onFocus={() => setFocus("phone")}
                onBlur={() => setFocus(null)}
                type={"text"}
                value={phone}
                className="text-base-color"
                onChangeText={(text) => setPhone(text)}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                placeholderClassName="text-base"
              />
            </Input>
          </FormControl>

          <Button
            className="mt-1 py-4"
            disabled={!isValidPhone}
            onPress={submit}
            action={isValidPhone ? "primary" : "disabled"}
          >
            <ButtonText>Tiếp tục</ButtonText>
          </Button>
          {!!phone?.length && !isValidPhone && (
            <Text className="text-error-0" size="sm">
              * Số điện thoại không đúng định dạng
            </Text>
          )}
          {!!error && <Text className="text-error-0" size="sm">
              * {error}
          </Text>}

          <Text className="text-center mt-2 text-sm">hoặc</Text>

          <Button
            variant="outline"
            className="py-4 border-[1.5px]"
            action="default"
            onPress={() => router.navigate("/login-password")}
          >
            <SvgIcon name="key" color={"#3F3F3F"} />
            <ButtonText className="a-button">
              Đăng nhập bằng mật khẩu
            </ButtonText>
          </Button>
        </VStack>
      </View>
    </AuthContainer>
  );
}
