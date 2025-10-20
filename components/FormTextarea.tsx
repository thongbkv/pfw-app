import { View } from "react-native";
import {
  FormControl,
  FormControlLabel,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { twMerge } from "tailwind-merge";
import { forwardRef, useEffect, useState } from "react";
import { Colors } from "@/constants/Colors";
import { Textarea, TextareaInput } from "./ui";

type FormTextareaProps = {
  label?: string;
  onChange?: (text: any) => any;
  placeholder?: string;
  placeHolderClassName?: string;
  inputClassName?: string;
  isRequired?: boolean;
  value?: any;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  className?: string;
  inputContainerClassName?: string;
  isInvalid?: boolean;
  errorMessage?: string;
  inputStyle?: any;
  uninline?: boolean;
  bgColor?: string;
  onFocus?: any;
  onLayout?: any;
  onKeyPress?: any;
};

const FormTextarea = forwardRef((props: FormTextareaProps, ref: any) => {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    isReadOnly,
    isInvalid,
    isDisabled,
    value: givenValue,
    className,
    inputContainerClassName,
    inputStyle,
    uninline,
    bgColor,
    onFocus,
    onLayout,
    onKeyPress,
  } = props;
  const [value, setValue] = useState<any>(givenValue);

  useEffect(() => {
    setValue(givenValue);
  }, [givenValue]);

  const handleChange = (value: string) => {
    onChange?.(value);
    setValue(value);
  };

  return (
    <FormControl
      isInvalid={isInvalid || !!props.errorMessage}
      className={twMerge(`gap-1`, className)}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
      onLayout={onLayout}
    >
      <View
        style={{
          flexDirection: !uninline ? "row" : "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <FormControlLabel
          style={{
            width: !uninline ? "28%" : "100%",
          }}
        >
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>
        <View
        className=""
          style={{
            width: !uninline ? "70%" : "100%",
          }}
        >
          <Textarea
            className={twMerge(
              value?.length ? "border" : "border-0",
              `rounded-[12px] py-0 h-fit w-full`,
              inputContainerClassName
            )}
            style={{
              backgroundColor: bgColor || Colors.default.bg1,
              borderColor:
                isInvalid || !!props.errorMessage
                  ? Colors.default.error
                  : value?.length && !isDisabled
                  ? Colors.default.base
                  : bgColor || Colors.default.bg1,
            }}
            isInvalid={isInvalid || !!props.errorMessage}
          >
            <TextareaInput
              ref={ref}
              // className="rounded-[12px] text-base border-0 h-fit w-full input-unfill"
              style={{...inputStyle, color: isDisabled ? Colors.default.textExtra : Colors.default.text}}
              className={twMerge(
                "text-sm",
                isDisabled ? "text-text-extra" : "text-base-color",
                props.inputClassName
              )}
              value={value}
              placeholder={placeholder || "--"}
              placeholderClassName={twMerge(
                "text-base",
                props.placeHolderClassName
              )}
              onChangeText={handleChange}
              onKeyPress={onKeyPress}
              onFocus={onFocus}
            />
          </Textarea>
          {!!props.errorMessage && (
            <Text className="text-error-0" size="sm">
              * {props.errorMessage}
            </Text>
          )}
        </View>
      </View>
    </FormControl>
  );
})

export default FormTextarea