import { GestureResponderEvent, TouchableOpacity, View } from "react-native";
import CommonSheet, { CommonSheetProps } from "./CommonSheet";
import { HStack, SvgIcon, VStack, Text } from "./ui";
import { Colors } from "@/constants/Colors";

export default function CommonActionSheet(props: CommonSheetProps & {
  icon?: string;
  actionContent: string;
  title?: React.ReactNode;
  onActionPress?: (event: GestureResponderEvent) => void;
  closeIconColor?: string;
}) {
  const { isOpen, onClose, title, icon, actionContent, children, closeIconColor } = props;

  return (
    <CommonSheet isOpen={isOpen} onClose={onClose}>
      <VStack className="px-8 py-3 gap-3 w-full">
        <HStack className="justify-between items-center">
          {icon && <SvgIcon name={icon} />}
          {title}
          <TouchableOpacity onPress={() => onClose?.()}>
            <SvgIcon name={'close'} width={28} height={28} color={closeIconColor ?? Colors.default.base}/>
          </TouchableOpacity>
        </HStack>

        { children }

        <TouchableOpacity className="px-6 py-3 bg-primary-0 rounded-xl mt-3"
          onPress={props.onActionPress}
        >
          <Text className="text-white font-medium text-center">
            { actionContent }
          </Text>
        </TouchableOpacity>
      </VStack>
    </CommonSheet>
  )
}