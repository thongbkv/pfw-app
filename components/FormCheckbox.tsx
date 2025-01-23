import { KeyboardTypeOptions, TouchableOpacity, View } from "react-native";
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
  HStack,
  SvgIcon,
} from "./ui";
import { Colors } from "@/constants/Colors";
import { useEffect, useState } from "react";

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
  uninline?: boolean;
  colspan?: number;
  maxShow?: number;
};

export default function FormCheckbox(props: FormInputProps) {
  const {
    label,
    onChange,
    isRequired,
    isReadOnly,
    isDisabled,
    value: givenValue,
    className,
    isInvalid,
    selections,
    uninline,
    containerItemStyle,
    colspan,
    maxShow: givenMaxShow,
  } = props;
  const [maxShow, setMaxShow] = useState<number | null | undefined>(
    givenMaxShow
  );
  const [value, setValue] = useState(givenValue);
  useEffect(() => {
    setValue(givenValue)
  }, [givenValue])

  useEffect(() => {
    setMaxShow(givenMaxShow);
  }, [givenMaxShow]);

  const handleChange = (values: string[]) => {
    setValue(values);
    onChange?.(values);
  }

  const options =
    (maxShow
      ? selections?.filter((_, index) => index < maxShow)
      : selections) || [];
  const containCount = selections
    ? maxShow
      ? selections.length - options.length
      : 0
    : 0;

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
        {!!label?.length && (
          <FormControlLabel
            style={{
              width: !uninline ? "28%" : "100%",
            }}
          >
            <Text className="text-sm">{label}</Text>
          </FormControlLabel>
        )}
        <View
          style={{
            width: !label?.length || uninline ? "100%" : "70%",
          }}
        >
          <CheckboxGroup value={value || []} onChange={handleChange}>
            <Grid
              _extra={{
                className: `grid-cols-${colspan || 2}`,
              }}
              // className="gap-2"
            >
              {options.map((selection, index) => (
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
                    <CheckboxLabel className="flex-1">{selection.name}</CheckboxLabel>
                  </Checkbox>
                </GridItem>
              ))}
            </Grid>
            {!!containCount && (
              <TouchableOpacity
                className="mt-2"
                onPress={() => setMaxShow(null)}
              >
                <HStack className="gap-1">
                  <SvgIcon name="dropdown" color={Colors.default.primary} />
                  <Text className="text-primary underline text-sm font-medium">
                    Xem thêm {containCount} mục khác
                  </Text>
                </HStack>
              </TouchableOpacity>
            )}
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
