import { useRouter } from "expo-router";
import { useState } from "react";
import React from "react";
import {
  VStack,
  Input,
  Text,
  Button,
  Box,
  Link,
  InputField,
  LinkText,
  InputSlot,
  Heading,
  ButtonText,
  SvgIcon,
  HStack,
  FormControl,
} from "@/components/ui";
import AuthContainer from "@/components/AuthContainer";
import { View } from "react-native";
import { validatePhone } from "@/utils";
import { commonErrorCodes, loginByPassword } from "@/api/auths";
import { useSession } from "@/lib/session/Provider";
import useToast from "@/hooks/useToast";
import { Colors } from "@/constants/Colors";

export default function LoginScreen() {
  const { signInByPassword } = useSession();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const router = useRouter();
  const [forcus, setForcus] = useState<string | null>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>({});
  const { show: showToast } = useToast();

  const handleLogin = async () => {
    setLoading(true);
    signInByPassword(phone, password)
      .then((response) => {
        router.replace("/");
        setError({});
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        if (!error.code || commonErrorCodes.includes(error.code)) {
          showToast({ message: error.message });
        } else {
          setError({ [error.code]: error.message });
        }
      });
  };

  const toggleShowPassword = () => {
    setShowPassword((showState) => {
      return !showState;
    });
  };

  const phoneInputActive = forcus === "phone" || phone.length;
  const passwordInputActive = forcus === "password" || password.length;
  const isValidPhone = validatePhone(phone);

  return (
    <AuthContainer loading={loading}>
      <View>
        <Box className="gap-1 mb-6">
          <Heading size="2xl" className="color-primary text-center">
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
              className={`rounded-[12px] py-4 px-6 b h-fit w-full ${
                phoneInputActive
                  ? !!phone?.length && !isValidPhone
                    ? ""
                    : "border-primary-0"
                  : " input-unfill"
              }`}
            >
              <InputSlot>
                <SvgIcon
                  name="phone"
                  color={Colors.default.primary}
                />
              </InputSlot>
              <InputField
                onFocus={() => setForcus("phone")}
                onBlur={() => setForcus(null)}
                type={"text"}
                className="text-base-color"
                value={phone}
                onChangeText={(text) => setPhone(text)}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                placeholderClassName="text-base"
              />
            </Input>
          </FormControl>
          

          <FormControl>
            <Input
              isInvalid={!!error.password}
              size="lg"
              className={`rounded-[12px] py-4 px-6 h-fit w-full ${
                forcus === "password" || password.length ?  error.password ? "" : "border-primary-0" : " input-unfill"
              }`}
            >
              <InputSlot>
                <SvgIcon
                  name="key"
                  color={Colors.default.primary}
                />
              </InputSlot>
              <InputField
                type={showPassword ? "text" : "password"}
                className="text-base-color"
                placeholder="Nhập mật khẩu"
                value={password}
                placeholderClassName="text-base"
                onFocus={() => setForcus("password")}
                onBlur={() => setForcus(null)}
                onChangeText={(text) => setPassword(text)}
              />
              <InputSlot onPress={toggleShowPassword}>
                {showPassword ? (
                  <SvgIcon
                    name="eye"
                    color={passwordInputActive ? "#3F3F3F" : "#96969E"}
                  />
                ) : (
                  <SvgIcon
                    name="eyeOff"
                    color={passwordInputActive ? "#3F3F3F" : "#96969E"}
                  />
                )}
              </InputSlot>
            </Input>
          </FormControl>
          <HStack>
            <Text className="text-error-0 w-[60%]" size="sm">
              {!!error.password && `* ${error.password}`}
              {!!error.username && `* ${error.username}`}
            </Text>
          </HStack>

          <Button
            className="mt-1 py-4"
            disabled={!isValidPhone || !password.length}
            onPress={handleLogin}
            action={isValidPhone && password.length ? "primary" : "disabled"}
          >
            <ButtonText>Đăng nhập</ButtonText>
          </Button>
          {!!phone?.length && !isValidPhone && (
            <Text className="text-error-0" size="sm">
              * Số điện thoại không đúng định dạng
            </Text>
          )}

          <Text className="text-center mt-2 text-sm">hoặc</Text>

          <Button
            variant="outline"
            className="py-4 border-[1.5px]"
            action="default"
            onPress={() => router.navigate("/login-otp")}
          >
            <SvgIcon name="phone" color={"#3F3F3F"} />
            <ButtonText className="a-button">
              Đăng nhập bằng số điện thoại
            </ButtonText>
          </Button>
        </VStack>
      </View>
    </AuthContainer>
  );
}
