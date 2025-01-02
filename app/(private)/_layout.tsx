import "@/global.css";
import { Redirect, Stack } from "expo-router";
import "react-native-reanimated";
import { useSession } from "@/lib/session/Provider";
import LoadingScreen from "@/components/commons/LoadingScreen";
import { AppProvider } from "@/lib/app/Provider";

export default function RootLayout() {
  const { session, isLoading } = useSession();

  if (isLoading) {
    return <LoadingScreen show={true} />;
  }

  if (!session) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    return <Redirect href="/login-otp" />;
  }

  return(
    <AppProvider>
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      {/* <Stack.Screen
      name="new-password"
      options={{
        headerTitle: "Tạo mật khẩu mới",
        ...formHeaderSreenOptions,
      }}
    /> */}
    </Stack>
    </AppProvider>
  )
}