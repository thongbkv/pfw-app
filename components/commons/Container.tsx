import { View, ViewProps } from "react-native";
import { twMerge } from "tailwind-merge";

export default function Container(props: ViewProps) {
  return (
  <View className={twMerge("max-w-[840px] mx-auto px-4 py-6 bg-transparent", props.className)} style={props.style}>
    { props.children }
  </View>
  )
}