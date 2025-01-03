import { GestureResponderEvent, TouchableOpacity, View } from "react-native";
import { Text } from '@/components/ui';

export default function LoadMoreButton(props: {
  onPress?: (event: GestureResponderEvent) => any;
}) {
  return (
    <TouchableOpacity
      onPress={props.onPress}
    >
      <View className='mt-2 p-3 rounded-xl border-[1.5px] border-primary-0'>
        <Text className='font-medium text-primary text-center'>
          Xem thêm
        </Text>
      </View>
    </TouchableOpacity>
  )
}
