import { SvgIcon } from "../ui/svg-icon";
import { forwardRef, useEffect, useMemo, useState } from "react";
import { Colors } from "@/constants/Colors";
import { Input, InputField, InputSlot } from "../ui/input";
import DropdownSelect, {
  DropdownSelectProps,
  DropdownSelectTriggerProps,
} from "@/components/commons/DropdownSelect";
import { twMerge } from "tailwind-merge";
import { HStack, Text, VStack } from "@/components/ui";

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
    () => (state: any) => (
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
    () => (state: any) => (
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
    />
  );
}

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
    const { containerProps, disableDropdownArrow, allwayShowIcon, selected, showClear, clearButton, isDisabled, onTextSearch } =
      props.state;

    const backgroundColor = !showValue
      ? "white"
      : selected
        ? props.selectedBackgroundColor || "white"
        : (inputBackgroundColor ?? Colors.default.bg3);

    return (
      <Input
        {...containerProps}
        style={{
          borderWidth: !isDisabled && selected ? 1 : 0,
          borderColor:
            showValue && selected
              ? props.selectedBorderColor || Colors.default.base
              : backgroundColor,
          backgroundColor,
          margin: 0,
          paddingBottom: 14,
          paddingTop: 14,
        }}
        className={twMerge(`rounded-xl px-3 text-sm h-fit w-full`, props.className)}
      >
        {(!isDisabled || allwayShowIcon) && <InputSlot>
          <SvgIcon name="search" color={isDisabled ? Colors.default.disableText :Colors.default.primary} />
        </InputSlot>}

        {!disabled && <InputField
          value={showValue ? (selected?.name ?? "") : undefined}
          editable={!disabled}
          autoFocus={autoFocus}
          pointerEvents={disabled ? "none" : "auto"}
          className={twMerge("py-0 text-sm", isDisabled && !allwayShowIcon ? "px-0" : "", props.inputFieldClassName)}
          style={{
            color: isDisabled ? Colors.default.disableText : Colors.default.text,
            lineHeight: 0,
          }}
          scrollEnabled={true}
          inputMode="search"
          type={"text"}
          placeholder={placeholder}
          placeholderClassName="text-[14px]"
          placeholderTextColor={Colors.default.textExtra}
          onChangeText={onTextSearch}
        />}
        {disabled && <Text
        className={twMerge("pl-1 text-sm flex-1 text-base-color", isDisabled && !allwayShowIcon ? "px-0" : "", props.inputFieldClassName)}
        numberOfLines={1}
        ellipsizeMode={"tail"}
        style={{
          color: isDisabled ? Colors.default.disableText : Colors.default.text,
        }}
      >
        {(!!selected?.name?.length && selected?.name) || <Text className="text-text-extra text-sm">{placeholder}</Text>}
      </Text>}
        <HStack className="gap-2">
          {!isDisabled && showClear && showValue && clearButton}
          {((!isDisabled || allwayShowIcon) && !disableDropdownArrow) && <InputSlot>
            <SvgIcon name="dropdown" color={isDisabled ? Colors.default.disableText : Colors.default.primary} />
          </InputSlot>}
        </HStack>
      </Input>
    );
  }
);

const Item = (props: {
  textClassName?: string;
  item: {
    name: string;
    description?: string;
    value: string;
    extras: { text: string; color: string }[];
  };
  currentText?: string;
}) => {
  const { item, textClassName, currentText } = props;
  const [textParts, setTextParts] = useState([
    { text: item.name, isMatch: false },
  ]);
  const [descriptionParts, setDescriptionParts] = useState(item.description ? [
    { text: item.description, isMatch: false },
  ] : []);

  useEffect(() => {
    setTextParts(analystText(item.name, currentText));
    if (item.description) {
      setDescriptionParts(analystText(item.description, currentText));
    }
  }, [item, currentText]);

  return (
    <VStack className="gap-1">
      <Text className="flex-wrap">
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
      </Text>
      {!!descriptionParts.length && <Text className="flex-wrap">
      {descriptionParts.map((part, index) => (
        <Text
          key={index}
          className={textClassName}
          style={
            part.isMatch
              ? { color: Colors.default.secondary, fontWeight: 500 }
              : {color: Colors.default.textExtra}
          }
        >
          {part.text}
        </Text>
      ))}
    </Text>}
    </VStack>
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
