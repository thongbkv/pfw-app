import { KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Input, InputField, InputSlot } from "./ui/input";
import { Text } from "./ui/text";
import {
  ChevronDownIcon,
  HStack,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  SvgIcon,
} from "./ui";
import { Colors } from "@/constants/Colors";
import { twMerge } from "tailwind-merge";
import CommonSelect from "./commons/CommonSelect";
import CustomSelect from "./commons/CustomSelect";
import { useEffect, useMemo, useState } from "react";

type FormSelectProps = {
  label?: string;
  onChange?: (text: any) => any;
  placeholder?: string;
  isRequired?: boolean;
  type?: "text" | "password";
  placeholderClassName?: string;
  inputClassName?: string;
  value?: any;
  className?: string;
  selections?: { name: string; value: string, disabled?: boolean }[];
  isDisabled?: boolean;
  errorMessage?: string;
  clearable?: boolean;
  inputBackgroundColor?: string;
  selectedBorderColor?: string;
  selectedBackgroundColor?: string;
  loading?: boolean;
  loadError?: boolean;
  isSimpleText?: boolean;
};

export default function FormSelect(props: FormSelectProps) {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    value,
    selections,
    className,
    isDisabled,
    errorMessage,
    inputBackgroundColor,
    selectedBorderColor,
    selectedBackgroundColor,
    loading,
    loadError,
    isSimpleText,
  } = props;

  const isInvalid = !!errorMessage;

  return (
    <FormControl
      className={twMerge("gap-1", className)}
      isRequired={isRequired}
    >
      <View
        style={{
          flexDirection: "row",
        }}
        className="items-center"
      >
        {label && <FormControlLabel className="w-[30%]">
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>}
        <View style={{width: label ? '70%' : '100%'}}>
          <CustomSelect
            selected={value}
            loading={loading}
            loadError={loadError}
            items={selections || []}
            clearable={!!props.clearable && !isDisabled}
            isInvalid={isInvalid}
            onSelect={onChange}
            isDisabled={isDisabled}
            textClassName="text-[14px] leading-[16px]"
            showBackdrop={true}
            placeholder={placeholder || "--"}
            triggerOptions={{
              placeholderClassName: 'text-[14px] leading-[16px]',
              backgroundColor: inputBackgroundColor || Colors.default.bg1,
              inputFieldClassName: `text-[14px] leading-[16px] ${
                isDisabled ? "text-text-extra" : "text-base-color"
              }`,
              className: twMerge(
                "text-base-color rounded-[12px]",
                isDisabled ? "border-0" : "",
                props.inputClassName
              ),
              isSimpleText: isSimpleText,
              selectedBackgroundColor: selectedBackgroundColor || Colors.default.bg1,
              selectedBorderColor: selectedBorderColor || Colors.default.base,
            }}
          />
          {!!props.errorMessage && (
            <Text className="text-error-0" size="sm">
              * {props.errorMessage}
            </Text>
          )}
        </View>
      </View>
    </FormControl>
  );
}
