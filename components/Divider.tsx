import { Colors } from "@/constants/Colors";
import { View } from "react-native";

export function XDivider() {
  return (
    <View className="w-full" style={[{ height: 2, overflow: "hidden" }]}>
      <View
        style={[
          {
            height: 1,
            borderWidth: 2,
            borderColor: Colors.default.primary,
            borderStyle: "dashed",
          },
        ]}
      ></View>
    </View>
  );
}

export function YDivider() {
  return (
    <View style={[{ width: 2, overflow: "hidden" }]}>
      <View
        style={[
          {
            width: 1,
            borderWidth: 2,
            height: "100%",
            borderColor: Colors.default.primary,
            borderStyle: "dashed",
          },
        ]}
      ></View>
    </View>
  );
}
