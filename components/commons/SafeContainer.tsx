import { SafeAreaView, View, ViewProps } from "react-native";
import LoadingScreen from "./LoadingScreen";
import { twMerge } from "tailwind-merge";
import { cssInterop } from "nativewind";

// NativeWind chỉ tự nhận className cho SafeAreaView của react-native-safe-area-context.
// Thiếu dòng này thì flex-1 bị bỏ qua, khung giãn theo nội dung và đáy trôi xuống dưới tab bar
cssInterop(SafeAreaView, { className: "style" });

export default function SafeContainer(
  props: ViewProps & { loading?: boolean }
) {
  return (
    <SafeAreaView
      className={twMerge("flex-1 bg-[#F4F4F4]", props.className)}
      style={props.style}
    >
      <LoadingScreen show={!!props.loading} />
      {props.children}
    </SafeAreaView>
  );
}

export const FormContainer = (props: {children: React.ReactNode, loading?: boolean}) => (
  <View
    style={{
      flex: 1,
      justifyContent: "flex-start",
    }}
  >
    <LoadingScreen show={!!props.loading} />
    {props.children}
  </View>
);
