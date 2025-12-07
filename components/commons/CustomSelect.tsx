import { Colors } from "@/constants/Colors";
import DropdownSelect, {
  DropdownSelectProps,
  DropdownSelectTriggerProps,
} from "./DropdownSelect";
import { AlertCircleIcon, HStack, Icon, Text } from "../ui";
import { twMerge } from "tailwind-merge";
import React, { useState } from "react";
import { Spinner } from "../ui/spinner";

export type CustomSelectProps = Omit<
  DropdownSelectProps,
  "trigger" | "activeTrigger" | "items"
> & {
  placeholder?: string;
  isDisabled?: boolean;
  loading?: boolean;
  loadError?: boolean;
  triggerOptions?: {
    backgroundColor?: string;
    inputFieldClassName?: string;
    selectedBackgroundColor?: string;
    selectedBorderColor?: string;
    placeholderClassName?: string;
    className?: string;
    isSimpleText?: boolean;
  };
  items: {
    name: string;
    icon?: string;
    iconColor?: string;
    value?: string;
    disabled?: boolean;
    extras?: { text: string; color: string }[];
  }[];
  errorMessage?: string;
} & Pick<DropdownSelectTriggerProps, "showClear">;

export default function CustomSelect(props: CustomSelectProps) {
  const {
    placeholder,
    showClear,
    triggerOptions,
    selected,
    items,
    loadError,
    loading,
    ...dropdownProps
  } = props;

  return (
    <DropdownSelect
      items={items}
      isInvalid={!!props.errorMessage}
      selected={selected}
      renderItem={Item}
      {...dropdownProps}
      trigger={(props: DropdownSelectTriggerProps) => (
        <Trigger
          {...props}
          {...triggerOptions}
          placeholder={placeholder}
          loadError={loadError}
          loading={loading}
        />
      )}
    />
  );
}

function Trigger({
  showClear,
  clearable,
  clearButton,
  onLayout,
  selected,
  opened,
  dropdownIcon,
  containerProps,
  placeholder,
  backgroundColor: givenBackgroundColor,
  inputFieldClassName,
  placeholderClassName,
  selectedBackgroundColor,
  selectedBorderColor,
  className,
  isDisabled,
  isInvalid,
  loading,
  loadError,
  isSimpleText,
}: any) {
  const backgroundColor = selected
    ? selectedBackgroundColor || "white"
    : givenBackgroundColor || Colors.default.bg3;
  return (
    <HStack
      {...containerProps}
      onLayout={onLayout}
      style={{
        borderColor: isInvalid ? '#F02D00' : (selected
          ? selectedBorderColor || Colors.default.secondary
          : backgroundColor),
        backgroundColor,
        margin: 0,
        paddingBottom: 14,
        paddingTop: 14,
      }}
      className={twMerge(
        selected ? "border" : "border-0",
        `rounded-xl border p-3 h-fit w-full items-center justify-between`,
        className
      )}
    >
       <Field
        value={selected?.name ?? ""}
        item={selected}
        isSimpleText={isSimpleText}
        placeholderClassName={placeholderClassName}
        inputClassName={twMerge(
          "flex-auto text-base-color",
          inputFieldClassName
        )}
        placeholder={placeholder}
      />

      <HStack className="gap-2">
        {showClear && clearButton}
        {loading ? <Spinner/> : loadError ?
          <Icon
            as={AlertCircleIcon}
            className="text-error-0 w-6 h-6"
          />
          : dropdownIcon
        }
      </HStack>

    </HStack>
  );
}

const Field = (props: any) => {
  const { item, placeholder, placeholderClassName, inputClassName, isSimpleText } = props;
  const itemColorStyle = {
    color: item?.color || Colors.default.text,
  }
  if (item) {
    if (isSimpleText) {
      return <Text className={inputClassName} numberOfLines={1} ellipsizeMode={"tail"}>{item.name}</Text>
    }
    return <Text className={inputClassName}><Item textClassName={inputClassName} style={item?.color ? itemColorStyle : undefined} item={item}/></Text>
  };

  return (
    <Text className={twMerge("text-text-extra", placeholderClassName)}>
      {placeholder}
    </Text>
  );
};

const Item = (props: {
  textClassName?: string;
  style?: any;
  item: {
    name: string;
    value: string;
    color?: string;
    disabled?: boolean;
    extras: { text: string; color: string }[];
  };
}) => {
  const { item, textClassName, style } = props;

  return (
    <Text className="flex-wrap">
      <Text className={textClassName} style={style}>{item.name}</Text>
      {item.extras?.map((extra: any, index: number) => (
        <Text key={index} className={textClassName}>
          {" "}
          -{" "}
          <Text className={textClassName} style={{ color: extra.color }}>
            {extra.text}
          </Text>
        </Text>
      ))}
    </Text>
  );
};
