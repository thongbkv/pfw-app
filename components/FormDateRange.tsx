import { KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { DateInput } from "./ui";
import DateRangeInput from "./ui/date-range-input";

type FormInputProps = {
  label?: string;
  onChange?: (text: any) => any;
  placeholder?: string;
  isRequired?: boolean;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
  value?: any;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  className?: string;
  inputClassName?: string;
  displayFormat?: string;
  iconName?: "dropdown" | "calendar";
  activeContainerClassName?: string;
  errorMessage?: string;
  isInvalid?: boolean;
  bgColor?: string;
  clearable?: boolean;
};

export default function FormDateRange(props: FormInputProps) {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    isReadOnly,
    isDisabled,
    value,
    className,
    inputClassName,
    displayFormat,
    iconName,
    activeContainerClassName,
    isInvalid,
    bgColor,
    clearable,
  } = props;
  return (
    <FormControl
      isInvalid={isInvalid || !!props.errorMessage}
      className={`${className || ""} gap-1 `}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
    >
      <View
        style={{
          flexDirection: "row",
        }}
        className="items-center gap-2"
      >
       {!!label?.length &&  <FormControlLabel className="flex-1">
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>}
        <View style={{
          width: !!label?.length ? '70%' : '100%'
        }}>
          <DateRangeInput
            isInvalid={isInvalid || !!props.errorMessage}
            activeContainerClassName={activeContainerClassName}
            iconName={iconName}
            displayFormat={displayFormat}
            className={inputClassName}
            placeholder={placeholder}
            value={value}
            clearable={clearable}
            bgColor={bgColor}
            onChange={onChange}
            isDisabled={isDisabled}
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
