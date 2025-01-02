import { Platform, View } from "react-native";
import { Text } from '@/components/ui';

export default function AlertBadge(props: {
  number: number;
  offsetX?: number;
  offsetY?: number;
}) {
  const { offsetX, offsetY } = props;
  return (
    <View
      style={{
        top: offsetY ? offsetY : 0,
        right: offsetX ? offsetX : 0,
      }}
      className={`bg-error-0 rounded-full absolute text-center justify-center`}
    >
      <Text allowFontScaling={false} className="text-center text-white font-medium w-6 h-6"
        { ...(["ios", "android"].includes(Platform.OS) ? {
          adjustsFontSizeToFit: true,
          numberOfLines: 1,
        } : {})}
      >{props.number}</Text>
    </View>
  )
}