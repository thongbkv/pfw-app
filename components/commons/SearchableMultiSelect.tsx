import { SvgIcon } from "../ui/svg-icon";
import { forwardRef, useEffect, useMemo, useState } from "react";
import { Colors } from "@/constants/Colors";
import { Input, InputField, InputSlot } from "../ui/input";
import DropdownSelect, {
  ClearButton,
  DropdownSelectProps,
  DropdownSelectTriggerProps,
} from "@/components/commons/DropdownSelect";
import { twMerge } from "tailwind-merge";
import {
  Box,
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  HStack,
  Text,
  VStack,
} from "@/components/ui";
import { TouchableOpacity } from "react-native";

export type SearchableSelectProps = Omit<
  DropdownSelectProps,
  "trigger" | "showActiveTrigger" | "activeTrigger"
> & {
  placeholder?: string;
  inputBackgroundColor?: string;
  autoFocus?: boolean;
  triggerOptions?: {
    inputFieldClassName?: string;
    selectedBackgroundColor?: string;
    selectedBorderColor?: string;
    className?: string;
  };
};

export default function SearchableSelect(props: SearchableSelectProps) {
  const {
    placeholder,
    inputBackgroundColor,
    autoFocus,
    triggerOptions,
    ...dropdownProps
  } = props;

  const Trigger = useMemo(
    () => (state: any) =>
      (
        <SearchInput
          state={state}
          placeholder={placeholder}
          disabled={true}
          autoFocus={false}
          inputBackgroundColor={inputBackgroundColor}
          showValue={true}
          {...triggerOptions}
        />
      ),
    [placeholder, inputBackgroundColor, triggerOptions]
  );

  const ActiveTrigger = useMemo(
    () => (state: any) =>
      (
        <SearchInput
          state={state}
          placeholder={placeholder}
          disabled={false}
          autoFocus={props.autoFocus}
          showValue={false}
          {...triggerOptions}
        />
      ),
    [placeholder, props.autoFocus, triggerOptions]
  );

  return (
    <DropdownSelect
      {...dropdownProps}
      showActiveTrigger={true}
      waitKeyboard={props.autoFocus}
      trigger={Trigger}
      renderItem={Item}
      activeTrigger={ActiveTrigger}
      menuTopComponent={MenuTopComponent}
      multiple
    />
  );
}

const MenuTopComponent = (props: {
  searching: boolean;
  selected: any[];
  onRemove: (item: { name: string; value: string }) => void;
}) => {
  const { selected, onRemove, searching } = props;

  return (
    <VStack className="px-2">
      {!!selected?.length && <><Text className="font-medium text-primary-0 text-sm">Đã chọn</Text>
      <HStack className="flex-wrap gap-2 py-3 border-b border-text-extra">
        {selected.filter((item) => item).map((item, index) => (
          <Box
            key={index}
            className="bg-[#CCD6DA] flex-row items-center gap-1 py-1 px-2 rounded-lg"
          >
            <Text className="text-sm">{item.name}</Text>
            <TouchableOpacity onPress={() => onRemove(item)}>
              <SvgIcon name="close" />
            </TouchableOpacity>
          </Box>
        ))}
      </HStack></>}
      {!searching && (
        <Text className="font-medium text-primary-0 text-sm my-3">Gợi ý</Text>
      )}
    </VStack>
  );
};

const SearchInput = forwardRef(
  (
    props: {
      placeholder?: string;
      disabled?: boolean;
      autoFocus?: boolean;
      inputBackgroundColor?: string;
      showValue: boolean;
      state: DropdownSelectTriggerProps;
      inputFieldClassName?: string;
      selectedBackgroundColor?: string;
      selectedBorderColor?: string;
      className?: string;
    },
    _ref: any
  ) => {
    const {
      placeholder,
      disabled,
      autoFocus,
      showValue,
      inputBackgroundColor,
    } = props;
    const {
      containerProps,
      selected,
      showClear,
      clearButton,
      isDisabled,
      onTextSearch,
      onSelect,
    } = props.state;

    const [currentText, setCurrentText] = useState("");

    const backgroundColor = !showValue
      ? "white"
      : selected?.length
      ? props.selectedBackgroundColor || "white"
      : inputBackgroundColor ?? Colors.default.bg3;

    const handleTextSearch = (text: string) => {
      onTextSearch(text);
      setCurrentText(text);
    };

    return (
      <Input
        {...containerProps}
        style={{
          borderWidth: !isDisabled && selected?.length ? 1 : 0,
          borderColor:
            showValue && selected?.length
              ? props.selectedBorderColor || Colors.default.base
              : backgroundColor,
          backgroundColor,
          margin: 0,
          paddingBottom: 14,
          paddingTop: 14,
        }}
        className={twMerge(
          `rounded-xl px-3 text-sm h-fit w-full`,
          props.className
        )}
      >
        {(disabled && !isDisabled && !selected?.length || !disabled && !isDisabled) && (
          <InputSlot>
            <SvgIcon name="search" color={Colors.default.primary} />
          </InputSlot>
        )}

        {!disabled && (
          <InputField
            value={showValue ? selected?.name ?? "" : currentText}
            editable={!disabled}
            autoFocus={autoFocus}
            pointerEvents={disabled ? "none" : "auto"}
            className={twMerge(
              "py-0 text-sm",
              isDisabled ? "px-0" : "",
              props.inputFieldClassName
            )}
            style={{
              color: isDisabled
                ? Colors.default.disableText
                : Colors.default.text,
              lineHeight: 0,
            }}
            scrollEnabled={true}
            inputMode="search"
            type={"text"}
            placeholder={placeholder}
            placeholderClassName="text-[14px]"
            placeholderTextColor={Colors.default.textExtra}
            onChangeText={handleTextSearch}
          />
        )}
        {disabled && (
          <HStack className="flex-wrap ml-1 gap-2 flex-1">
            {!selected?.length && <Text className="text-text-extra text-sm">{placeholder}</Text>}
            {selected?.filter((item) => item).map((item: any, index: number) => (
              <Box
                key={index}
                className="bg-[#CCD6DA] flex-row items-center gap-1 py-0.5 px-1.5 rounded-lg"
              >
                <Text className="text-sm">{item.name}</Text>
                {!isDisabled && <TouchableOpacity onPress={() => onSelect?.(selected.filter((sel: any) => item.value !== sel.value))}>
                  <SvgIcon name="close" />
                </TouchableOpacity>}
              </Box>
            ))}
          </HStack>
        )}
        <HStack className="gap-2">
          {!isDisabled && showClear && showValue && clearButton}
          {!disabled && !!currentText.length && (
            <ClearButton onPress={() => handleTextSearch("")} />
          )}
          {!disabled && (
            <TouchableOpacity onPress={() => onSelect?.(selected)}>
              <Text className="rounded bg-secondary-0 px-2 py-0.5 text-white text-sm">
                Xong
              </Text>
            </TouchableOpacity>
          )}
        </HStack>
      </Input>
    );
  }
);

const Item = (props: {
  isSelected: boolean;
  textClassName?: string;
  item: {
    name: string;
    value: string;
    extras: { text: string; color: string }[];
  };
  currentText?: string;
}) => {
  const { item, textClassName, currentText, isSelected } = props;
  const [textParts, setTextParts] = useState([
    { text: item.name, isMatch: false },
  ]);

  useEffect(() => {
    setTextParts(analystText(item.name, currentText));
  }, [item, currentText]);

  return (
    <Checkbox isDisabled value={item.value} isChecked={isSelected}>
      <HStack className="justify-between">
        <CheckboxLabel className="text-sm flex-wrap flex-1">
          {textParts.map((part, index) => (
            <Text
              key={index}
              className={textClassName}
              style={
                part.isMatch
                  ? { color: Colors.default.secondary, fontWeight: 500 }
                  : {}
              }
            >
              {part.text}
            </Text>
          ))}
        </CheckboxLabel>
        <CheckboxIndicator>
          <CheckboxIcon as={CheckIcon} />
        </CheckboxIndicator>
      </HStack>
    </Checkbox>
  );
};

const analystText = (text: string, keyword: string | null | undefined) => {
  if (!keyword)
    return [
      {
        text,
        isMatch: false,
      },
    ];
  const regex = new RegExp(`(${keyword})`, "gi");
  let result = [];
  let lastIndex = 0;

  text.replace(regex, (match, p1, offset) => {
    if (offset > lastIndex) {
      result.push({ text: text.slice(lastIndex, offset), isMatch: false });
    }
    result.push({ text: match, isMatch: true });
    lastIndex = offset + match.length;
    return match;
  });

  if (lastIndex < text.length) {
    result.push({ text: text.slice(lastIndex), isMatch: false });
  }

  return result;
};
