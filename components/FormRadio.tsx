import { View } from "react-native";
import {
  FormControl,
  FormControlLabel,
} from "./ui/form-control";
import { Text } from "./ui/text";
import {
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  RadioLabel,
  CircleIcon,
  Grid,
  GridItem,
  HStack,
} from "./ui";

type FormInputProps = {
  label?: string;
  onChange?: (value: string) => any;
  isRequired?: boolean;
  value?: string;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  className?: string;
  errorMessage?: string;
  isInvalid?: boolean;
  selections?: { name: string; value: string }[];
};

export default function FormRadio(props: FormInputProps) {
  const {
    label,
    onChange,
    isRequired,
    isReadOnly,
    isDisabled,
    value,
    className,
    isInvalid,
    selections,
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
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <FormControlLabel
          style={{
            width: "28%",
          }}
        >
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>
        <View
          style={{
            width: "70%",
          }}
        >
          <RadioGroup value={value} onChange={onChange}>
            <HStack className="gap-2">
            {selections?.map((selection, index) => (
              <Radio key={index} className="flex-1" value={selection.value}>
              <RadioIndicator>
                <RadioIcon as={CircleIcon} />
              </RadioIndicator>
              <RadioLabel>{selection.name}</RadioLabel>
            </Radio>
            ))}
            </HStack>
          </RadioGroup>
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
