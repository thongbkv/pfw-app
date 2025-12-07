import { useEffect, useState } from "react";
import PresetModal from "./PresetModal";
import { TouchableOpacity } from "react-native";
import { Input, InputField, InputSlot } from "../input";
import { Text } from "../text";
import { SvgIcon } from "../svg-icon";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";
import { DATE_FORMAT } from "@/constants/formats";
import { Colors } from "@/constants/Colors";
import { ClearButton } from "@/components/commons/DropdownSelect";
import { HStack } from "../hstack";
import { isPresent } from "@/utils";

type DateRangeInputProps = {
  value?: string;
  onChange?: (value: string | undefined) => void;
  placeholder?: string;
  isDisabled?: boolean;
  className?: string;
  displayFormat?: string;
  iconName?: "dropdown" | "calendar";
  activeContainerClassName?: string;
  isInvalid?: boolean;
  bgColor?: string;
  clearable?: boolean;
};

const DateRangeInput = (props: DateRangeInputProps) => {
  const {
    onChange,
    value: givenValue,
    placeholder,
    isDisabled,
    isInvalid,
    clearable,
    bgColor,
  } = props;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | undefined>(givenValue);

  useEffect(() => {
    setValue(givenValue);
  }, [givenValue]);

  const onChangeValue = (value: string | undefined) => {
    setValue(value);
    onChange?.(value);
    setOpen(false);
  };

  return (
    <>
      <TouchableOpacity onPress={() => setOpen(true)}>
        <Input
          size="lg"
          isDisabled
          style={{
            backgroundColor: bgColor ?? "white",
            borderColor: value && !isDisabled ? Colors.default.base : "white",
            paddingBottom: 14,
            paddingTop: 14,
          }}
          className={twMerge(
            `rounded-[12px] pr-3 h-fit w-full border ${
              isInvalid
                ? "border-error-0"
                : value
                ? props.activeContainerClassName || ""
                : ""
            }`
          )}
        >
          <Text
            className={twMerge("pl-3 text-base-color flex-1 text-sm", props.className)}
            style={{
              color: isDisabled ? Colors.default.disableText : Colors.default.text
            }}
            numberOfLines={1}
            ellipsizeMode={"tail"}
          >
            {isPresent(value) ? value : <Text className={twMerge("text-text-extra text-sm", props.className)}>{placeholder || '--'}</Text>}
          </Text>
          {/* <InputField
            onPress={() => setOpen(true)}
            type={"text"}
            className={twMerge("text-base-color text-sm", props.className)}
            placeholderClassName="text-sm"
            onFocus={() => setOpen(true)}
            placeholder={placeholder || "--"}
            value={value}
            // style={{
            //   lineHeight: 0
            // }}
          /> */}
          <HStack className="gap-2">
            {value && clearable && <ClearButton onPress={() => onChangeValue(undefined)} />}
            <InputSlot onPress={() => setOpen(true)}>
              <SvgIcon
                name={props.iconName || "calendar"}
                color={
                  isDisabled
                    ? Colors.default.disableText
                    : Colors.default.primary
                }
              />
            </InputSlot>
          </HStack>
        </Input>
      </TouchableOpacity>
      <PresetModal
        onChange={onChangeValue}
        isOpen={open}
        value={value}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default DateRangeInput;
