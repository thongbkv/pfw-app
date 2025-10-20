import { InputModeOptions, KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Input, InputField, InputSlot } from "./ui/input";
import { Text } from "./ui/text";
import { twMerge } from "tailwind-merge";
import { numberFormat } from "@/utils";
import { forwardRef, useEffect, useState } from "react";
import { Colors } from "@/constants/Colors";
import { SvgIcon } from "./ui";
import { ClearButton } from "./commons/DropdownSelect";

type FormInputProps = {
  label?: string;
  onChange?: (text: any) => any;
  placeholder?: string;
  placeHolderClassName?: string;
  inputClassName?: string;
  isRequired?: boolean;
  type?: "text" | "password" | "number";
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
  value?: any;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  keyboardType?: KeyboardTypeOptions;
  className?: string;
  inputContainerClassName?: string;
  inputMode?: InputModeOptions;
  isInvalid?: boolean;
  errorMessage?: string;
  inputStyle?: any;
  uninline?: boolean;
  allowShowTextPassword?: boolean;
  bgColor?: string;
  multiline?: boolean;
  clearable?: boolean;
  onBlur?: (value: any) => any;
};

const FormInput = forwardRef((props: FormInputProps, ref: any) => {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    type: givenType = "text",
    rightSlot,
    leftSlot,
    isReadOnly,
    isInvalid,
    inputMode,
    isDisabled,
    value: givenValue,
    keyboardType: givenKeyboardType,
    className,
    inputContainerClassName,
    inputStyle,
    uninline,
    allowShowTextPassword,
    bgColor,
    multiline,
    clearable,
    onBlur,
  } = props;
  const [value, setValue] = useState<any>(givenValue);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setValue(givenValue);
  }, [givenValue]);

  const type = givenType === "number" ? "text" : givenType;
  const keyboardType =
    givenType === "number" ? "decimal-pad" : givenKeyboardType;

  const handleChange = (value: string) => {
    if (givenType === "number") {
      const converted = parseFloat(String(value)?.replaceAll(/\D/g, ""));
      const result = Number.isNaN(converted) ? "" : converted;

      onChange?.(result);
      setValue(result);
    } else {
      onChange?.(value);
      setValue(value);
    }
  };

  const handleBlur = () => {
    onBlur?.({value});
  }

  const handleClear = () => {
    handleChange('');
    onBlur?.({value: ''});
  }

  const toggleShowPassword = () => {
    setShowPassword((showState) => {
      return !showState;
    });
  };

  return (
    <FormControl
      isInvalid={isInvalid || !!props.errorMessage}
      className={twMerge(`gap-1`, className)}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
    >
      <View
        style={{
          flexDirection: !uninline ? "row" : "column",
          alignItems: !uninline ? "center" : "flex-start",
          justifyContent: "space-between",
        }}
      >
        {!!label?.length && <FormControlLabel
          style={{
            width: !uninline ? "28%" : "100%",
          }}
        >
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>}
        <View
          style={{
            width: !uninline && !!label?.length ? "70%" : "100%",
          }}
        >
          <Input
            size="lg"
            isInvalid={isInvalid || !!props.errorMessage}
            className={twMerge(
              value?.toString()?.length && !isDisabled ? "border" : "border-0",
              `rounded-[12px] h-fit w-full`,
              inputContainerClassName
            )}
            style={{
              backgroundColor: bgColor || Colors.default.bg1,
              borderColor:
                isInvalid || !!props.errorMessage
                  ? Colors.default.error
                  : ((value?.toString() || '').length && !isDisabled)
                  ? Colors.default.base
                  : bgColor || Colors.default.bg1,
              paddingBottom: 14,
              paddingTop: 14,
            }}
          >
            {!!leftSlot && <InputSlot className="ml-3">{leftSlot}</InputSlot>}
            <InputField
              ref={ref}
              multiline={multiline}
              inputMode={inputMode}
              keyboardType={keyboardType}
              type={showPassword ? 'text' : type}
              style={inputStyle}
              className={twMerge(
                "text-sm",
                isDisabled ? "text-disabled-text" : "text-base-color",
                props.inputClassName
              )}
              value={givenType === "number" ? numberFormat(value) : value}
              placeholder={placeholder || "--"}
              placeholderClassName={twMerge(
                "text-base",
                props.placeHolderClassName
              )}
              onChangeText={handleChange}
              onBlur={handleBlur}
            />
            {!!value?.toString()?.length && clearable && <InputSlot className="mr-3"><ClearButton onPress={handleClear} /></InputSlot>}
            {!!rightSlot && <InputSlot className="mr-3">{rightSlot}</InputSlot>}
            {allowShowTextPassword && <InputSlot className="mr-3" onPress={toggleShowPassword}>
              {showPassword ? (
                <SvgIcon name="eye" color={value ? Colors.default.primary : Colors.default.textExtra} />
              ) : (
                <SvgIcon
                  name="eyeOff"
                  color={value ? Colors.default.primary : Colors.default.textExtra}
                />
              )}
            </InputSlot>}
          </Input>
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

export default FormInput;