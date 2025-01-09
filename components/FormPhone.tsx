import { KeyboardTypeOptions } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Input, InputField, InputSlot } from "./ui/input";
import { Text } from "./ui/text";
import { twMerge } from "tailwind-merge";
import { SvgIcon } from "./ui";
import { Colors } from "@/constants/Colors";
import FormInput from "./FormInput";

type FormInputProps = {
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
  showLeftIcon?: boolean;
  errorMessage?: string;
};

export default function FormPhone(props: FormInputProps) {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    isReadOnly,
    isDisabled,
    placeHolderClassName,
    inputClassName,
    value,
    className,
    showLeftIcon,
    errorMessage,
  } = props;
  return (
    <FormInput
      isRequired={isRequired}
      placeHolderClassName={placeHolderClassName}
      inputClassName={inputClassName}
      className={className}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
      value={value}
      label={label}
      placeholder={placeholder}
      onChange={onChange}
      errorMessage={errorMessage}
      keyboardType="phone-pad"
      leftSlot={showLeftIcon && <SvgIcon name="phone" color={Colors.default.primary} />}
    />
  );
}
