import { View } from "react-native";
import {
  FormControl,
  FormControlLabel,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { Colors } from "@/constants/Colors";
import { twMerge } from "tailwind-merge";
import SearchableSelect from "./commons/SearchableSelect";

type FormSelectProps = {
  loadSelections?: (text?: string) => Promise<{
    name: string;
    description?: string;
    icon?: string;
    iconColor?: string;
    value?: string;
  }[]>;
  label?: string;
  onChange?: (text: any) => any;
  placeholder?: string;
  isRequired?: boolean;
  type?: "text" | "password";
  placeholderClassName?: string;
  inputClassName?: string;
  value?: any;
  className?: string;
  selections?: { name: string; value: string, description?: string }[];
  isDisabled?: boolean;
  errorMessage?: string;
  clearable?: boolean;
  inputBackgroundColor?: string;
  selectedBorderColor?: string;
  selectedBackgroundColor?: string;
  allwayShowIcon?: boolean;
  defaultLoadSelection?: boolean;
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
    allwayShowIcon,
    defaultLoadSelection,
    loadSelections,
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
        {label &&  <FormControlLabel className="w-[30%]">
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>}
        <View className={label ? "w-[70%]" : "w-full"}>
          <SearchableSelect
            selected={value}
            items={selections}
            clearable={!!props.clearable}
            isInvalid={isInvalid}
            allwayShowIcon={allwayShowIcon}
            onSelect={onChange}
            defaultLoadSelection={defaultLoadSelection}
            isDisabled={isDisabled}
            autoFocus={true}
            loadSelections={loadSelections}
            textClassName="text-[14px] leading-[16px]"
            showBackdrop={true}
            placeholder={placeholder || "--"}
            inputBackgroundColor={inputBackgroundColor || Colors.default.bg1}
            triggerOptions={{
              inputFieldClassName: `text-[14px] leading-[16px] ${
                isDisabled ? "text-text-extra" : "text-base-color"
              }`,
              className: twMerge(
                "text-base-color rounded-[12px]",
                props.inputClassName
              ),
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
