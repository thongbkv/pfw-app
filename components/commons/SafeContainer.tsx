import { SafeAreaView, View, ViewProps } from "react-native";
import LoadingScreen from "./LoadingScreen";
import { twMerge } from "tailwind-merge";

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

export const FormContainer = (props: {children: React.ReactNode}) => (
  <View
    style={{
      flex: 1,
      justifyContent: "flex-start",
    }}
  >
    {props.children}
  </View>
);
