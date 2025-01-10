import { KeyboardTypeOptions, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Text } from "./ui/text";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  Grid,
  GridItem,
} from "./ui";

type FormInputProps = {
  label?: string;
  onChange?: (values: string[]) => any;
  isRequired?: boolean;
  value?: string[];
  isReadOnly?: boolean;
  isDisabled?: boolean;
  className?: string;
  errorMessage?: string;
  isInvalid?: boolean;
  selections?: { name: string; value: string }[];
};

export default function FormCheckbox(props: FormInputProps) {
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
          <CheckboxGroup value={value || []} onChange={onChange}>
            <Grid
              _extra={{
                className: "grid-cols-2",
              }}
              // className="gap-2"
            >
              {selections?.map((selection, index) => (
                <GridItem
                  key={index}
                  _extra={{
                    className: "col-span-1",
                  }}
                  className="mb-2"
                >
                  <Checkbox value={selection.value}>
                    <CheckboxIndicator>
                      <CheckboxIcon as={CheckIcon} />
                    </CheckboxIndicator>
                    <CheckboxLabel>{selection.name}</CheckboxLabel>
                  </Checkbox>
                </GridItem>
              ))}
            </Grid>
          </CheckboxGroup>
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
