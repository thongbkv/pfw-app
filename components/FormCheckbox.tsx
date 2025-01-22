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
  containerItemStyle?: any;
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
    containerItemStyle,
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
        {!!label?.length && <FormControlLabel
          style={{
            width: "28%",
          }}
        >
          <Text className="text-sm">{label}</Text>
        </FormControlLabel>}
        <View
          style={{
            width: !label?.length ? "100%" : "70%",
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
                  style={containerItemStyle}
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
