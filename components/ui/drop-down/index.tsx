import { TouchableOpacity, View } from "react-native";
import { Menu, MenuItem, MenuItemLabel } from "../menu";
import { HStack } from "../hstack";
import { SvgIcon } from "../svg-icon";
import { Text } from '../text';
import { useState } from "react";
import { Colors } from "@/constants/Colors";
import { Modal, ModalBackdrop } from "../modal";

export type DropdownProps = {
  placeholder: string;
  onSelect: (selected: string) => any;
  clearable?: boolean;
  showBackdrop?: boolean;
  items: {
    name: string;
    icon?: string;
  }[];
}

export default function Dropdown(props: DropdownProps) {
  const { items, placeholder, clearable, showBackdrop } = props;
  const [selected, setSelected] = useState<any>();
  const [opened, setOpened] = useState(false);
  const [triggerWidth, setTriggerWidth] = useState(200);

  const onSelect = (item?: any) => {
    setSelected(item);
    props.onSelect?.(item);
  }

  return (
    <>
      { showBackdrop &&
        <Modal isOpen={opened} size="full">
          <ModalBackdrop />
        </Modal>
      }

      <Menu
        placement="bottom"
        offset={5}
        className="rounded-xl"
        style={{
          width: triggerWidth,
        }}
        onOpen={() => setOpened(true)}
        onClose={() => setOpened(false)}
        trigger={({ ...triggerProps }) => {
          return (
            <TouchableOpacity {...triggerProps}>
              <HStack className="justify-between rounded-xl items-center p-4"
                onLayout={(event) => {
                  const { width } = event.nativeEvent.layout
                  setTriggerWidth(width);
                }}
                style={{
                  backgroundColor: selected || opened ? 'white' : Colors.default.bg3,
                  borderWidth: 1.5,
                  borderColor: selected ? Colors.default.secondary : (opened ? 'white ' : Colors.default.bg3),
                }}
              >
                <Text className={`text-sm ${selected ? 'text-base-color' : 'text-text-extra'}`}>
                  {selected ? selected.name : placeholder }
                </Text>

                { !clearable || !selected &&
                  <SvgIcon name="dropdown" color={Colors.default.primary}/>
                }

                { clearable && selected &&
                  <TouchableOpacity onPress={() => onSelect(null)}>
                    <SvgIcon name="clear" color={Colors.default.primary}/>
                  </TouchableOpacity>
                }
              </HStack>
            </TouchableOpacity>
          )
        }}
      >
        { items.map((item: any) => (
          <MenuItem key={item.name} textValue={item.name} className="rounded-lg px-1 py-3 min-w-[160px]"
            onPress={() => onSelect(item)}
          >
            { item.icon &&
              <SvgIcon name={item.icon} color={item.color}/>
            }
            <MenuItemLabel size="sm" className="pl-1">{ item.name }</MenuItemLabel>
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}