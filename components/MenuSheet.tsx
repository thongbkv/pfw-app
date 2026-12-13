import { TouchableOpacity } from "react-native";
import CommonSheet from "./CommonSheet";
import { HStack, SvgIcon, VStack, Text, ActionsheetItem } from "./ui";
import { Colors } from "@/constants/Colors";
import LoadingScreen from "./commons/LoadingScreen";

export type MenuSheetProps = {
  isOpen?: boolean;
  onClose?: () => any;
  items: any[];
  title?: string | React.ReactNode;
  onPress?: (item: any) => void;
  defaultIcon?: string;
  loading?: boolean;
}

export default function MenuSheet(props: MenuSheetProps) {
  const { items, title, onPress, defaultIcon, loading, ...rest } = props;

  const handlePress = (item: any) => {
    onPress?.(item);
    props.onClose?.();
  }

  return (
    <>
      {/* Đặt ngoài sheet: bấm một mục là sheet đóng, loading nằm trong sẽ mất theo */}
      <LoadingScreen show={loading} mode="dark"/>
      <CommonSheet {...rest}>
        <VStack className="px-0 py-3 gap-4 w-full">
          <HStack className="px-8 justify-between items-center">
            { typeof title === 'string' &&
              <Text>{title}</Text>
            }

            { typeof title !== 'string' &&
              title
            }

            { title == null &&
              <Text />
            }

            <TouchableOpacity onPress={props.onClose}>
              <SvgIcon name="close" width={28} height={28} color={Colors.default.primary}/>
            </TouchableOpacity>
          </HStack>

          <VStack>
            { items.map((item, index: number) => (
              <ActionsheetItem key={index} onPress={() => handlePress(item)}>
                <HStack className="px-7 py-3 gap-3 items-center">
                  { (item.icon || defaultIcon) &&
                    <SvgIcon name={item.icon ?? defaultIcon} variant={item.iconVariant} color={item.iconColor} width={24} height={24}/>
                  }

                  <Text>{item.name}</Text>
                </HStack>
              </ActionsheetItem>
            ))}
          </VStack>
        </VStack>
      </CommonSheet>
    </>
  )
}