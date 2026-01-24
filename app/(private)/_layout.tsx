import "@/global.css";
import { Redirect, Stack } from "expo-router";
import "react-native-reanimated";
import { useSession } from "@/lib/session/Provider";
import LoadingScreen from "@/components/commons/LoadingScreen";
import { AppProvider } from "@/lib/app/Provider";
import ScreenHeader from "@/components/commons/ScreenHeader";
import { Colors } from "@/constants/Colors";
import { NativeStackNavigationOptions } from "@react-navigation/native-stack";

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

  return (
    <AppProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="notifications"
          options={{
            title: "Thông báo",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-user"
          options={{
            title: "Tạo/Sửa người dùng",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-staff"
          options={{
            title: "Tạo/Sửa nhân viên",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="detail-user"
          options={{
            title: "Thông tin người dùng",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="detail-staff"
          options={{
            title: "Thông tin nhân viên",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-password"
          options={{
            title: "Tạo mật khẩu mới",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-reminder"
          options={{
            title: "Tạo/sửa nhắc lịch",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-opportunity"
          options={{
            title: "Tạo/sửa cơ hội",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="detail-opportunity"
          options={{
            title: "Chi tiết cơ hội",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="match-code-price"
          options={{
            title: "Khớp/sửa mã tiền thu",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-revenue"
          options={{
            title: "Tạo/sửa mã tiền thu",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-group"
          options={{
            title: "Tạo/sửa nhóm",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-kpi"
          options={{
            title: "Tạo/sửa chỉ tiêu (KPIs)",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-edit-job"
          options={{
            title: "Tạo/sửa công việc",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="new-checkin"
          options={{
            title: "Chấm công",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="detail-room"
          options={{
            title: "Chi tiết phòng",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="estimate-com"
          options={{
            title: "Thu nhập tạm tính",
            ...headerOptions,
          }}
        />
        <Stack.Screen
          name="building-map"
          options={{
            ...headerOptions,
            headerTitle: 'Sơ đồ toà nhà',
          }}
        />
      </Stack>
    </AppProvider>
  );
}

export const headerOptions: NativeStackNavigationOptions = {
  headerShown: true,
  // headerStyle: {
  //   backgroundColor: Colors.default.primary,
  // },
  // headerTitleStyle: {
  //   color: "white",
  // },
  // headerTitleAlign: "center",
  header: (props: any) => <ScreenHeader {...props} />,
  // @ts-ignore
  showClose: true,
};
