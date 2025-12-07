import {
  ActivityIndicator,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SvgIcon } from "../ui/svg-icon";
import { createRef, useEffect, useState } from "react";
import { Colors } from "@/constants/Colors";
import { Modal, ModalBackdrop, ModalContent } from "../ui/modal";
import { VStack } from "../ui/vstack";
import { HStack } from "../ui/hstack";
import { Text } from "../ui/text";
import { twMerge } from 'tailwind-merge';
import React from "react";
import { StatusBar } from 'react-native';
import useToast from "@/hooks/useToast";

export type DropdownSelectTriggerProps = {
  clearButton: React.ReactNode;
  showClear?: boolean;
  dropdownIcon: React.ReactNode;
  selected: any;
  opened: boolean;
  onSelect?: (selected: any) => void;
  isDisabled?: boolean;
  clearable: boolean;
  isInvalid?: boolean;
  active?: boolean;
  onLayout?: (event: any) => any;
  containerProps: {
    ref?: any;
    onLayout?: (event: any) => any;
  };
  onTextSearch: (text: string) => void;
  currentTextSearch?: string;
  allwayShowIcon?: boolean;
  disableDropdownArrow?: boolean;
};

export type DropdownSelectProps = {
  onSelect?: (selected: any) => any;
  clearable?: boolean;
  showBackdrop?: boolean;
  items?: {
    name: string;
    icon?: string;
    iconColor?: string;
    value?: string;
    description?: string;
  }[];
  loadSelections?: (text?: string) => Promise<{
    name: string;
    icon?: string;
    iconColor?: string;
    description?: string;
    value?: string;
  }[]>;
  selected?: any;
  renderIcon?: React.FC<{
    item: any;
  }>;
  renderItem?: React.FC<{
    isSelected?: boolean;
    item: any;
    textClassName?: string;
  }>;
  trigger: React.FC<DropdownSelectTriggerProps>;
  showActiveTrigger?: boolean;
  activeTrigger?: React.FC<DropdownSelectTriggerProps>;
  onTriggerLayout?: (event: any) => any;

  /**
   * Wait for keyboard to show up before showing menu to avoid moving affect
   */
  waitKeyboard?: boolean;
  menuAutoWidth?: boolean;
  isDisabled?: boolean;
  textClassName?: string;
  isInvalid?: boolean;
  defaultLoadSelection?: boolean;
  menuTopComponent?: any;
  multiple?: boolean;
  allwayShowIcon?: boolean;
};

export default function DropdownSelect(props: DropdownSelectProps) {
  const {
    items: givenItems,
    loadSelections,
    selected: givenSelected,
    clearable: givenClearable,
    showBackdrop,
    trigger: Trigger,
    activeTrigger: ActiveTrigger,
    showActiveTrigger,
    isDisabled,
    textClassName,
    onTriggerLayout,
    isInvalid,
    defaultLoadSelection,
    menuTopComponent,
    multiple,
    allwayShowIcon,
  } = props;
  const clearable = givenClearable !== false;

  const [selected, setSelected] = useState<any>();
  const [opened, setOpened] = useState(false);
  const [currentItems, setCurrentItems] = useState<any>([]);
  const [currentText, setCurrentText] = useState("");
  const [triggerMeasure, setTriggerMeasure] = useState<any>({
    w: 200,
  });
  const { height: screenH } = useWindowDimensions();
  const inputRef = createRef<any>();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const [items, setItems] = useState(givenItems);
  const [itemsMap, setItemsMap] = useState<any>({});
  const [internalSelected, setInternalSelected] = useState<any>();

  const MenuTopComponent = menuTopComponent;

  useEffect(() => {
    if (!items?.length && defaultLoadSelection && loadSelections) {
      loadSelections().then(res => {
        setItems(res);
      })
    } else {
      setItems(givenItems)
    }

  }, [givenItems])

  useEffect(() => {
    if (loadSelections) {
      loadSelections().then(res => {
        setItems(res);
      })
    }
  }, [loadSelections])

  useEffect(() => {
    setInternalSelected(selected);
  }, [selected])

  useEffect(() => {
    const itemMapReady = !!Object.keys(itemsMap).length;
    if (multiple) {
      if (!itemMapReady) return

      const selecteds: any[] = [];
      if (givenSelected) {
        givenSelected.forEach((item: any) => {
          const selectedObject = (item && typeof(item) === 'object' && Object.keys(item).length) ? item : itemMapReady ? itemsMap[item] : undefined;
          selecteds.push(selectedObject);
        })
      }
      setSelected(selecteds);
    } else {
      const selectedObject = (givenSelected && typeof(givenSelected) === 'object' && Object.keys(givenSelected).length)
        ? givenSelected
        : itemMapReady ? itemsMap[givenSelected] : undefined;
      setSelected(selectedObject);
    }

  }, [givenSelected, itemsMap])

  useEffect(() => {
    if (items) {
      const itemsMap: any = {};

      items.forEach?.(item => {
        itemsMap[item.value || 1] = item;
      })
      setItemsMap(itemsMap);
    }

  }, [items])


  useEffect(() => {
    if (currentText) {
      if (loadSelections) {
        setLoading(true);
        const delayTimer = setTimeout(function () {
          loadSelections(currentText).then(selections => {
          setLoading(false);
          setCurrentItems(selections);
          }).catch(error => {
            setLoading(false);
            showToast({message: error.message});
          })
        }, 1000);
        return () => {
          clearInterval(delayTimer);
        };
      } else {
        let currentItems = items || [];

        currentItems = currentItems.filter((item) => {
          const name: string = item.name;
          const description = item.description;
          return name.toLowerCase().includes(currentText.toLowerCase()) || description && description.toLowerCase().includes(currentText.toLowerCase());
        });
        setCurrentItems(currentItems);
      }
    } else {
      if (loadSelections) {
        loadSelections(currentText).then(selections => {
          setLoading(false);
          setCurrentItems(selections);
        }).catch(error => {
          setLoading(false);
          showToast({message: error.message});
        })
      } else {
        setCurrentItems(items || []);
      }
    }

  }, [items, currentText]);

  const onSelect = (item?: any) => {
    if (multiple) {
      setInternalSelected([...(internalSelected || []), item]);
    } else {
      setSelected(item);
      close();
      props.onSelect?.(item);
    }
  };

  const onRemove = (item: any) => {
    setInternalSelected((internalSelected || []).filter((selected: any) => selected.value !== item.value))
  }

  const onSubmit = (selected: any) => {
    if (multiple) {
      setSelected([...(selected || [])]);
    } else {
      setSelected(selected);
    }
    close();
    props.onSelect?.(selected);
  }

  const onClear = () => {
    setSelected(null);
    props.onSelect?.(null);
  };

  const onTextSearch = (text: string) => {
    setCurrentText(text);
  };

  const close = () => {
    setOpened(false);
    setCurrentText("");
    setInternalSelected(multiple ? [...(selected || [])] : selected)
  };

  const doOpen = () => {
    inputRef.current?.measure?.(
      (
        x: number,
        y: number,
        width: number,
        height: number,
        pageX: number,
        pageY: number
      ) => {
        setTriggerMeasure?.({
          w: width,
          h: height,
          x: pageX,
          y: pageY,
        });
        setOpened(true);
      }
    );
  };

  const [keyboardShown, setKeyboardShown] = useState(false);

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardShown(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardShown(false);
      close();
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const keyboardMetrics = Keyboard.metrics?.();
  const menuOffset = 8;
  const keyboardHeight = keyboardMetrics
    ? screenH - keyboardMetrics.screenY
    : 0;
  const heightWhenBottom =
    screenH - triggerMeasure.y - triggerMeasure.h - menuOffset - keyboardHeight;
  const heightWhenTop = triggerMeasure.y - menuOffset;
  const maxMenuHeight = Math.min(
    Math.max(heightWhenBottom, heightWhenTop),
    400,
  )
  const placeBottom = heightWhenBottom >= heightWhenTop;

  const autoPlace = false;

  const shouldShowActiveTrigger = showActiveTrigger !== false;

  const marginTop = autoPlace
    ? "auto"
    : placeBottom
      ? triggerMeasure.y +
        (shouldShowActiveTrigger ? 0 : triggerMeasure.h + menuOffset)
      : "auto";

  const marginBottom = autoPlace
    ? "auto"
    : placeBottom
      ? "auto"
      : (keyboardHeight === 0 ) ? Math.max(
          screenH -
            triggerMeasure.y -
            (shouldShowActiveTrigger ? triggerMeasure.h : -menuOffset) -
            keyboardHeight +
            (StatusBar.currentHeight ? StatusBar.currentHeight + 1 : 0),
          15
        ) : screenH - triggerMeasure.y - triggerMeasure.h > keyboardHeight ? screenH - triggerMeasure.y - triggerMeasure.h + (Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0) : keyboardHeight;
  const shouldShow = true;
  // const shouldShow = !props.waitKeyboard || keyboardShown || placeBottom;
  const dropdownColor = internalSelected?.color || Colors.default.primary;
  return (
    <>
      <TouchableOpacity disabled={isDisabled} onPress={doOpen} activeOpacity={0.5}>
        <Trigger
          clearable={!!clearable}
          showClear={!!clearable && !!selected}
          clearButton={<ClearButton onPress={onClear} />}
          selected={selected}
          opened={opened}
          onSelect={onSubmit}
          isInvalid={isInvalid}
          isDisabled={isDisabled}
          disableDropdownArrow={!!loadSelections && !defaultLoadSelection}
          allwayShowIcon={allwayShowIcon}
          onLayout={(event) => onTriggerLayout?.(event) }
          dropdownIcon={isDisabled ? null : <DropdownIcon color={isDisabled ? Colors.default.disableText : dropdownColor}/>}
          onTextSearch={onTextSearch}
          containerProps={{
            ref: inputRef,
            onLayout: (event) => {
              // @ts-ignore
              (event.target ?? event.nativeEvent.target).measure(
                (
                  x: number,
                  y: number,
                  width: number,
                  height: number,
                  pageX: number,
                  pageY: number
                ) => {
                  setTriggerMeasure({
                    w: width,
                    h: height,
                    x: pageX,
                    y: pageY,
                  });
                }
              );
            },
          }}
        />
      </TouchableOpacity>

      <Modal
        isOpen={opened}
        size="full"
        closeOnOverlayClick={true}
        className="flex-1 items-start justify-end"
        onClose={close}
      >
        {showBackdrop && <ModalBackdrop />}

        <ModalContent
          style={{
            backgroundColor: "transparent",
            padding: 0,
            borderWidth: 0,
            shadowOpacity: 0,

            width: 'auto',
            maxHeight: maxMenuHeight,
            marginLeft: triggerMeasure.x,
            marginTop,
            marginBottom,
            justifyContent: !placeBottom ? "flex-end" : "flex-start",
          }}
        >
          <VStack
            style={{
              flexDirection: placeBottom ? "column" : "column-reverse",
              opacity: shouldShow ? 1 : 0,
            }}
          >
            { shouldShowActiveTrigger &&  (
              <View style={{
                width: triggerMeasure.w,
              }}>
                { shouldShowActiveTrigger && ActiveTrigger && (
                  <ActiveTrigger
                    clearable={!!clearable}
                    showClear={!!clearable && !!internalSelected}
                    clearButton={<ClearButton onPress={onClear} />}
                    selected={internalSelected}
                    onSelect={onSubmit}
                    opened={opened}
                    dropdownIcon={<DropdownIcon color={dropdownColor} />}
                    containerProps={{}}
                    onTextSearch={onTextSearch}
                    disableDropdownArrow={!!loadSelections && !defaultLoadSelection}
                    currentTextSearch={currentText}
                  />
                )}

                { shouldShowActiveTrigger && !ActiveTrigger && (
                  <Trigger
                    active
                    clearable={!!clearable}
                    showClear={!!clearable && !!internalSelected}
                    clearButton={<ClearButton onPress={onClear} />}
                    selected={internalSelected}
                    onSelect={onSubmit}
                    opened={opened}
                    dropdownIcon={<DropdownIcon color={dropdownColor} />}
                    containerProps={{}}
                    onTextSearch={onTextSearch}
                    disableDropdownArrow={!!loadSelections && !defaultLoadSelection}
                  />
                )}
              </View>
            )}

            { shouldShowActiveTrigger && (
              <View
                style={{
                  height: menuOffset,
                  width: 0,
                }}
              />
            )}

            <ScrollView
              className="bg-white px-1 rounded-xl border border-outline-100 shadow-hard-5"
              keyboardShouldPersistTaps="handled"
              style={{
                width: props.menuAutoWidth ? 'auto' : triggerMeasure.w,
                opacity: shouldShow ? 1 : 0,
                flexGrow: 0, // make scrollview not expand to much on mobile
              }}
              contentContainerClassName="bg-transparent py-2"
            >
              {loading ? <ActivityIndicator/> : <VStack className="px-0 py-0">
                {multiple && menuTopComponent && <MenuTopComponent searching={!!currentText?.length} onRemove={onRemove} selected={internalSelected}/>}
                {currentItems.map((item: any, index: number) => (
                  <MenuItem
                    key={index}
                    multiple={multiple}
                    onRemove={onRemove}
                    text={item.name}
                    textClassName={textClassName}
                    icon={item.icon}
                    isSelected={multiple ? internalSelected?.find((sel: any) => sel?.value === item.value) : undefined}
                    item={item}
                    currentText={currentText}
                    renderItem={props.renderItem}
                    renderIcon={props.renderIcon}
                    iconColor={item.iconColor}
                    disabled={item.disabled}
                    onPress={() => onSelect(item)}
                  />
                ))}

                {!currentItems.length && (
                  <MenuItem
                    item={{}}
                    text={"Không có kết quả phù hợp"}
                    textClassName={textClassName}
                    icon={"searchNotfound"}
                    disabled={true}
                  />
                )}
              </VStack>}
            </ScrollView>
          </VStack>
        </ModalContent>
      </Modal>
    </>
  );
}

function MenuItem(props: {
  multiple?: boolean;
  item: any;
  text: any;
  icon?: string;
  iconColor?: string;
  disabled?: boolean;
  currentText?: string;
  onPress?: () => any;
  onRemove?: (item: any) => any;
  renderIcon?: React.FC<{
    item: any;
  }>;
  renderItem?: React.FC<{
    item: any;
    textClassName?: string;
    currentText?: string;
    isSelected?: boolean;
  }>;
  textClassName?: string;
  isSelected?: boolean;
}) {
  const {
    text,
    icon,
    iconColor,
    disabled,
    onPress,
    renderIcon: RenderIcon,
    renderItem: RenderItem,
    currentText,
    item,
    multiple,
    onRemove,
    isSelected: givenIsSelected,
  } = props;
  const [isFocus, setIsFocus] = useState<boolean>(false);
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    setIsSelected(Boolean(givenIsSelected));
  }, [givenIsSelected])

  return (
    <Pressable
      disabled={disabled}
      onPressIn={() => {
        if (!disabled) setIsFocus(true);
      }}
      onPressOut={() => {
        if (!disabled) setIsFocus(false);
      }}
      onPress={() => {
        if (disabled) return;
        const newIsSelected = !isSelected;
        if (multiple) setIsSelected(newIsSelected);

        if (newIsSelected) {
          onPress?.();
        } else {
          onRemove?.(item);
        }
      }}
    >
      <HStack
        className="gap-2 rounded-xl py-3 px-2 items-center"
        style={{
          backgroundColor: isFocus ? Colors.default.hover : "transparent",
          opacity: disabled ? 0.5 : 1,
        }}
      >
        {icon && <SvgIcon name={icon} color={iconColor} />}

        {RenderIcon && <RenderIcon item={item} />}

        {RenderItem && <RenderItem isSelected={isSelected} currentText={currentText} textClassName={props.textClassName} item={item}/>}

        {!RenderItem && <Text className={twMerge("text-sm", props.textClassName)}>{text}</Text>}
      </HStack>
    </Pressable>
  );
}

export const ClearButton = (props: { onPress: (event: any) => void }) => {
  return (
    <TouchableOpacity onPress={props.onPress}>
      <SvgIcon name="clear" color={Colors.default.primary} />
    </TouchableOpacity>
  );
};

const DropdownIcon = (props: {color?: string}) => {
  return <SvgIcon name="dropdown" color={props.color || Colors.default.primary} />;
};
