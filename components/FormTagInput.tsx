import { KeyboardTypeOptions, TouchableOpacity, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Input, InputField, InputSlot } from "./ui/input";
import { Text } from "./ui/text";
import { twMerge } from "tailwind-merge";
import { HStack, SvgIcon } from "./ui";
import { useEffect, useState } from "react";

type FormInputProps = {
  label?: string;
  onChange?: (values: any[]) => any;
  placeholder?: string;
  placeHolderClassName?: string;
  inputClassName?: string;
  isRequired?: boolean;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
  values?: any[];
  isReadOnly?: boolean;
  isDisabled?: boolean;
  keyboardType?: KeyboardTypeOptions;
  className?: string;
};

export default function FormTagInput(props: FormInputProps) {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    rightSlot,
    leftSlot,
    isReadOnly,
    isDisabled,
    values: givenValues,
    keyboardType,
    className,
  } = props;
  const [values, setValues] = useState<string[]>([]);
  const [currentValue, setCurrentValue] = useState<string>("");

  useEffect(() => {
    setValues(givenValues || [])
  }, [givenValues])

  const handleSubmit = () => {
    if (currentValue.length) {
      values.push(currentValue);
      setValues([...values]);
      onChange?.([...values]);
      setCurrentValue("");
    }
  };

  const handleRemoveTag = (index: number) => {
    values.splice(index, 1);
    setValues([...values]);
    onChange?.([...values]);
  };

  return (
    <FormControl
      className={`${className || ""} gap-1`}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
    >
      {!!label?.length && (
        <FormControlLabel>
          <FormControlLabelText className="text-base font-medium">
            <Text>{label}</Text>
          </FormControlLabelText>
        </FormControlLabel>
      )}
      <Input
        size="lg"
        style={{
          paddingBottom: 14,
          paddingTop: 14,
        }}
        className={"rounded-[12px] px-3 h-fit w-full input-unfill"}
      >
        {!!leftSlot && <InputSlot>{leftSlot}</InputSlot>}
        <HStack className="flex-wrap gap-1 overflow-auto items-center">
          {values.map((value, index) => (
            <HStack
              key={index}
              className="bg-primary-0 py-1 items-center px-2 rounded gap-2"
            >
              <Text className="text-white font-medium">{value}</Text>
              <TouchableOpacity onPress={() => handleRemoveTag(index)}>
                <SvgIcon name="close" color={"white"} />
              </TouchableOpacity>
            </HStack>
          ))}
          <InputField
            keyboardType={keyboardType}
            returnKeyType="done"
            type={"text"}
            className={twMerge(
              `${isDisabled ? "text-text-extra min-w-10" : "flex-1 min-w-10 text-base-color"}`,
              props.inputClassName
            )}
            value={currentValue}
            placeholder={"Nhập và enter để thêm"}
            placeholderClassName={twMerge(
              "text-base",
              props.placeHolderClassName
            )}
            onChangeText={(text) => setCurrentValue(text.trim())}
            onSubmitEditing={handleSubmit}
          />
        </HStack>
        {!!rightSlot && <InputSlot>{rightSlot}</InputSlot>}
      </Input>
    </FormControl>
  );
}
