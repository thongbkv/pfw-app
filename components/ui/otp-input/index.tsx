import { useRef, useState, type RefObject } from "react";
import { TextInput, View, StyleSheet, type TextInputInstance } from "react-native";

interface OTPInputProps {
  length?: number;
  errorMessages?: string | null;
  onChange: (value: string) => void;
  value?: string,
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-between",
  },
  input: {
    borderRadius: 12,
    textAlign: "center",
    borderWidth: 1.5,
    paddingTop: 16,
    paddingBottom: 16,
    // paddingLeft: 20,
    // paddingRight: 20,
    fontSize: 16,
    lineHeight: 20,
  },
});

export function OTPInput({
  length = 6,
  errorMessages,
  value,
  onChange,
}: OTPInputProps) {
  const [values, setValues] = useState<string[]>(value ? value.split('') : []);
  const refs: RefObject<TextInputInstance | null>[] = Array.from(Array(length)).map(() =>
    useRef<TextInputInstance>(null)
  );

  const handleFocus = (index: number) => {
    if (values.length < index) {
      refs[values.length].current?.focus();
    } else {
      refs[index].current?.focus();
    }
  };

  const onChangeText = (text: string, index: number) => {
    values[index] = text;
    setValues([...values]);
  
    if (isFilledAll(values)) {
      onChange(values.join(""));
    } else {
      onChange('');
    };
  
    if (text.length) {
      if (refs[index + 1]) {
        handleFocus(index + 1);
      } else {
        refs.forEach(ref => ref.current?.blur())
      }
    } else {
      if (refs[index - 1]) {
        refs[index - 1].current?.focus();
      }
    }
  };

  const isFilledAll = (values: string[]) => {
    let result = true;
    for (let index = 0; index < length; index++) {
      const value = values[index];

      if (!value?.length) result = false;
    }

    return result;
  };

  return (
    <View className="gap-2 justify-center" style={styles.container}>
      {Array.from(Array(length)).map((_, index) => (
        <TextInput
          key={index}
          className={
            `flex-1 max-w-16 text-base ${errorMessages ? "border-error-500" : "border-primary-500"}`
          }
          autoComplete="one-time-code"
          enterKeyHint="next"
          style={[styles.input]}
          inputMode="numeric"
          placeholder="-"
          onChangeText={(text) => onChangeText(text, index)}
          value={values[index]}
          // onFocus={() => handleFocus(index)}
          selectTextOnFocus
          maxLength={1}
          ref={refs[index]}
          onKeyPress={({ nativeEvent: { key } }) => {
            if (refs[index - 1] && !values[index]) {
              refs[index - 1].current?.focus();
            }
          }}
        />
      ))}
    </View>
  );
}
