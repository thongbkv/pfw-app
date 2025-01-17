import { InputModeOptions, KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { twMerge } from "tailwind-merge";
import { useEffect, useState } from "react";

type FormCustomProps = {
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
  inputComponent?: React.ReactNode;
  children?: React.ReactNode;
  vCenter?: boolean;
};

export default function FormCustom(props: FormCustomProps) {
  const {
    label,
    onChange,
    isRequired,
    isReadOnly,
    isInvalid,
    isDisabled,
    value: givenValue,
    className,
    uninline,
    inputComponent,
    children,
    vCenter,
  } = props;
  const [value, setValue] = useState<any>(givenValue);
  const [showPassword, setShowPassword] = useState(false);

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
    >
      <View
        style={{
          flexDirection: !uninline ? "row" : "column",
          alignItems: vCenter ? 'flex-start' : !uninline ? "center" : "flex-start",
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
          style={{
            width: !uninline ? "70%" : "100%",
          }}
        >
          {inputComponent}
          {children}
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
