import { SafeAreaView, ViewProps } from "react-native";
import LoadingScreen from "./LoadingScreen";
import { twMerge } from "tailwind-merge";

export default function SafeContainer(props: ViewProps & {loading?: boolean}) {
  return (
  <SafeAreaView className={twMerge("flex-1 bg-white", props.className)} style={props.style}>
    <LoadingScreen show={!!props.loading}/>
    { props.children }
  </SafeAreaView>
  )
}