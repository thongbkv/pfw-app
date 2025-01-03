import { View } from "react-native";
import { Text } from "@/components/ui";
import { Redirect } from "expo-router";

export default function () {

  return <Redirect href={'/(private)/notifications'}/>

  return (
    <View>
      <Text>
        homeee
      </Text>
    </View>
  )
}