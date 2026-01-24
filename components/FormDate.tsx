import { KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { DateInput } from "./ui";

type FormInputProps = {
  label?: string;
  type?: "date" | "month" | "year";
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
  displayFormat?: string | Function;
  iconName?: "dropdown" | "calendar";
  activeContainerClassName?: string;
  errorMessage?: string;
  uninline?: boolean;
  isInvalid?: boolean;
  bgColor?: string;
  withCurrentTime?: boolean;
};

export default function FormDate(props: FormInputProps) {
  const {
    label,
    onChange,
    placeholder,
    isRequired,
    type = "time",
    withCurrentTime = false,
    isReadOnly,
    isDisabled,
    value,
    className,
    inputClassName,
    displayFormat,
    iconName,
    activeContainerClassName,
    isInvalid,
    uninline,
    bgColor,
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
            width: !uninline ? "70%" : "100%",
          }}
        >
          <DateInput
            isInvalid={isInvalid || !!props.errorMessage}
            activeContainerClassName={activeContainerClassName}
            iconName={iconName}
            displayFormat={displayFormat}
            className={inputClassName}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            isDisabled={isDisabled}
            type={type}
            bgColor={bgColor}
            withCurrentTime={withCurrentTime}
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
