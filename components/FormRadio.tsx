import { View } from "react-native";
import { FormControl, FormControlLabel } from "./ui/form-control";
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
  uninline?: boolean;
  selections?: { name: string; value: string, disabled?: boolean }[];
  multiline?: boolean;
  containerItemStyle?: any;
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
    uninline,
    multiline,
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
          flexDirection: !uninline ? "row" : "column",
          alignItems: !uninline ? "center" : "flex-start",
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
          <RadioGroup value={value} onChange={onChange}>
            {!multiline && (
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
            )}
            {multiline && (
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
                  <Radio disabled={selection.disabled} key={index} className="flex-1" value={selection.value}>
                    <RadioIndicator>
                      <RadioIcon as={CircleIcon} />
                    </RadioIndicator>
                    <RadioLabel>{selection.name}</RadioLabel>
                  </Radio>
                </GridItem>
              ))}
            </Grid>
            )}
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
