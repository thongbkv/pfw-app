import { GestureResponderEvent, TouchableOpacity, View } from "react-native";
import CommonSheet, { CommonSheetProps } from "./CommonSheet";
// import { HStack, SvgIcon, VStack, Text, Button, ButtonText } from "./ui";
import { Colors } from "@/constants/Colors";
import Container from "./commons/Container";
import { VStack } from "./ui/vstack";
import { HStack } from "./ui/hstack";
import { SvgIcon } from "./ui/svg-icon";
import { Button, ButtonText } from "./ui/button";

export default function CommonActionSheet(props: CommonSheetProps & {
  icon?: string;
  actionContent?: string;
  title?: React.ReactNode;
  onActionPress?: (event: GestureResponderEvent) => void;
  closeIconColor?: string;
  disabledAction?: boolean;
  actionType?: "disabled" | "default" | "primary" | "secondary" | "positive" | "negative" | undefined;
}) {
  const { isOpen, disabledAction, onClose, title, icon, actionContent, children, closeIconColor, actionType } = props;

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

        <Container>
          {!!actionContent && <Button disabled={disabledAction} onPress={props.onActionPress} className="mt-3" action={disabledAction ? 'disabled' : (actionType || "primary")}>
            <ButtonText>{ actionContent }</ButtonText>
          </Button>}
        </Container>
      </VStack>
    </CommonSheet>
  )
}