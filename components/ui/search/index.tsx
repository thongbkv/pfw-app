import { Colors } from "@/constants/Colors";
import { SvgIcon } from "../svg-icon";
import { Input, InputField, InputSlot } from "../input";
import { useState } from "react";

export default function Search(props: {
  placeholder?: string;
}) {
  const { placeholder } = props;
  const [isFocus, setIsFocus] = useState(false);

  return (
    <Input
      size="lg"
      className={`rounded-xl p-4 h-fit w-full ${isFocus ? 'bg-white' : 'bg-bg-3'} border-none`}
    >
      <InputSlot>
        <SvgIcon
          name="search"
          color={Colors.default.primary}
        />
      </InputSlot>

      <InputField
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        className="text-base-color text-sm"
        inputMode="numeric"
        type={"text"}
        placeholder={placeholder}
        placeholderClassName="text-sm text-text-extra border-none"
      />
    </Input>
  )
}