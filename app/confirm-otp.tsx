import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import React from "react";
import {
  VStack,
  Text,
  Button,
  Box,
  Heading,
  Link,
  LinkText,
  ButtonText,
} from "@/components/ui";
import AuthContainer from "@/components/AuthContainer";
import { TextInput, View } from "react-native";
import { OTPInput } from "@/components/ui/otp-input";
import { sendLoginOTP } from "@/api/auths";
import { useSession } from "@/lib/session/Provider";
import { formatPhoneNumber } from "@/utils";
import useToast from "@/hooks/useToast";

export default function ConfirmOtp() {
  const { signInByOTP } = useSession();
  const params = useLocalSearchParams<{ phone: string, type: string }>();
  const [value, setValue] = useState("");
  const router = useRouter();
  const [otpWait, setOtpWait] = useState(0);
  const [error, setError] = useState<string | null>();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();

  useEffect(() => {
    setOtpWait(100);
  }, [])

  const submit = async () => {
    setLoading(true);
    if (params.type === 'sign_in') {
      signInByOTP(params.phone, value).then(response => {
        setLoading(false);
        router.replace('/');
        setError(null);
      }).catch(error => {
        setError(error.message)
        setLoading(false);
      })
    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (otpWait) setOtpWait(otpWait - 1)
    }, 1000)
  }, [otpWait])

  const onClickResendOTP = () => {
    sendLoginOTP(params.phone).then(response => {
      setOtpWait(100);
    }).catch(error => {
      showToast({ message: error.message });
    })
  }

  return (
    <AuthContainer loading={loading}>
      <View>
        <Box className="gap-1 mb-6">
          <Heading size="2xl" className="text-primary font-mon-bold text-center">
            Nhập mã OTP
          </Heading>
          <Text className="text-center text-base-color">
            Mã xác nhận đã được gửi qua số điện thoại{" "}
            <Text className="text-primary-500">{formatPhoneNumber(params.phone)}</Text>
          </Text>
        </Box>

        <VStack className="mx-auto gap-2">
          <VStack className="gap-2 pb-6">
            <VStack className="gap-6">
              <OTPInput errorMessages={error} onChange={(value) => { setValue(value) }} />

              <Button className="mt-1 py-4" disabled={!value.length} action={value.length ? "primary" : "disabled"} onPress={submit}>
                <ButtonText>Xác nhận</ButtonText>
              </Button>
            </VStack>

            {!otpWait && <Link onPress={onClickResendOTP}>
              <LinkText size="sm" className="text-primary-500 font-medium">
                Gửi lại mã
              </LinkText>
            </Link>}
            {!!otpWait && <Text className="text-text-extra" size="sm">
              Gửi lại mã sau <Text size="sm" className="text-primary-500 font-bold">{otpWait} giây</Text>
            </Text>}
            {!!error?.length && <Text className="text-error-0" size="sm">* {error}</Text>}

          </VStack>
          <Link onPress={() => router.navigate('/login-otp')} className="mt-7">
            <LinkText className="text-center a-nav-single text-base-color">
              Nhập lại số điện thoại
            </LinkText>
          </Link>
        </VStack>
      </View>
    </AuthContainer>
  );
}
