import React, { useEffect, useState } from "react";

import { Colors } from "@/constants/Colors";
import { Input, InputField, InputSlot } from "../input";
import { SvgIcon } from "../svg-icon";
import dayjs from "dayjs";
import PickerModal from "./PickerModal";
import { DATE_FORMAT, DATETIME_FORMAT, MONTH_FORMAT, YEAR_FORMAT } from "@/constants/formats";
import DatePickerModal from "./DatePicker";
import { Pressable, TouchableOpacity } from "react-native";
import MonthPickerModal from "./MonthPicker";
import YearPickerModal from "./YearPicker";
import TimePickerModal from "./TimePicker";
import { twMerge } from 'tailwind-merge';

type DateInputProps = {
  type: "time" | "date" | "month" | "year";
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  isDisabled?: boolean;
  className?: string;
  displayFormat?: string | Function;
  iconName?: 'dropdown' | 'calendar';
  activeContainerClassName?: string;
  isInvalid?: boolean;
  bgColor?: string;
  withCurrentTime?: boolean;
};

export const getFormat = (type: string) => {
  if (type === 'time') return DATETIME_FORMAT;
  if (type === 'date') return DATE_FORMAT;
  if (type === 'month') return MONTH_FORMAT;
  if (type === 'year') return YEAR_FORMAT;
}

export const DateInput = (props: DateInputProps) => {
  const { type, onChange, value: givenValue, placeholder, isDisabled, isInvalid, bgColor, withCurrentTime } = props;
  const valueFormat = getFormat(type);
  const [showModal, setShowModal] = React.useState(false);
  const [value, setValue] = useState<string | undefined>(givenValue);
  const [rawValue, setRawValue] = useState<dayjs.Dayjs | undefined>(givenValue ? dayjs(givenValue, valueFormat) : undefined);

  useEffect(() => {
    setValue(givenValue);

    setRawValue(givenValue ? dayjs(givenValue, valueFormat) : undefined)
  }, [givenValue]);

  const handleChange = (value: dayjs.Dayjs) => {
    setShowModal(false);
    const dateString = value.format(valueFormat);
    setValue(dateString);
    setRawValue(value);

    onChange && onChange(dateString);
  }

  return (
    <>
      <TouchableOpacity onPress={() => setShowModal(true)}>
        <Input
          size="lg"
          isDisabled
          style={{
            backgroundColor: bgColor || Colors.default.bg1,
            borderWidth: !isDisabled && value?.length ? 1 : 0,
            borderColor:
              isInvalid
                ? Colors.default.error
                : value?.length
                  ? Colors.default.base
                  : bgColor || Colors.default.bg1,
            paddingBottom: 14,
            paddingTop: 14,
          }}
          className={twMerge(`rounded-[12px] pr-3 h-fit w-full ${isInvalid ? 'border-error-0' : (value ? props.activeContainerClassName || 'input-unfill' : 'input-unfill')}`)}
        >
          <InputField
            onPress={() => setShowModal(true)}
            type={"text"}
            className={twMerge(" text-sm", isDisabled ? "text-disabled-text" : "text-base-color", props.className)}
            placeholderClassName="text-base"
            onFocus={() => setShowModal(true)}
            placeholder={placeholder || '--'}
            value={props.displayFormat ? (rawValue ? typeof (props.displayFormat) === 'function' ? props.displayFormat(rawValue) : rawValue.format(props.displayFormat) : '') : value}
          />
          <InputSlot onPress={() => setShowModal(true)}>
            <SvgIcon name={props.iconName || "calendar"} color={isDisabled ? Colors.default.disableText : Colors.default.primary} />
          </InputSlot>
        </Input>
      </TouchableOpacity>
      {type === 'date' && showModal && <DatePickerModal
        value={value}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={handleChange}
      />}
      {type === 'time' && showModal && <TimePickerModal
        value={value}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={handleChange}
        withCurrentTime={withCurrentTime}
      />}
      {type === 'month' && showModal && <MonthPickerModal
        value={value}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={handleChange}
      />}
      {type === 'year' && showModal && <YearPickerModal
        value={value}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={handleChange}
      />}
    </>
  );
};

export { PickerModal };
