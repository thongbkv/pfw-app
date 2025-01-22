import { Platform, TouchableOpacity, View } from "react-native";
import { HStack, SvgIcon, Text } from '@/components/ui';

export default function RoomFilterItem(props: {
  name: string;
  color: string;
  active?: boolean;
  number: number;
  onSelect: () => any;
}) {
  const { name, color, active, number, onSelect } = props;

  const viewClass = props.active ? '' : 'border border-disabled-text'
  const textClass = props.active ? "text-white" : "text-text-extra"

  return (
    <TouchableOpacity
      onPress={onSelect}
    >
      <HStack
        className={`gap-1 p-2 rounded-xl items-center ${viewClass} `}
        style={{
          backgroundColor: active ? color : 'transparent',
        }}
      >
        <Text className={`text-sm text-center overflow-hidden ${textClass}`}>
          { name }
        </Text>
        <View
          className={`rounded-full p-0 text-center justify-center`}
          style={{
            backgroundColor: active ? 'white' : color,
          }}
        >
          <Text
            allowFontScaling={false}
            className={`text-sm text-center text-white font-medium w-5 h-5`}
            { ...(["ios", "android"].includes(Platform.OS) ? {
              adjustsFontSizeToFit: true,
              numberOfLines: 1,
            } : {})}
            style={{
              color: active ? color : 'white',
            }}
          >{ number }</Text>
        </View>
      </HStack>
    </TouchableOpacity>
  )
}