import React, { useState } from "react";

import { Colors } from "@/constants/Colors";
import { SvgIcon, SvgIconButton } from "../svg-icon";
import { VStack } from "../vstack";
import { Text } from "../text";
import { HStack } from "../hstack";
import dayjs from "dayjs";
import { TouchableOpacity, View } from "react-native";
import { Grid, GridItem } from "../grid";
import { Button, ButtonText } from "../button";
import { DATE_FORMAT } from "@/constants/formats";
import PickerModal from "./PickerModal";
import MonthPickerModal from "./MonthPicker";
const customParseFormat = require("dayjs/plugin/customParseFormat");
dayjs.extend(customParseFormat);

type DatePickFormProps = {
  selectedDate: dayjs.Dayjs;
  setSelectedDate: Function;
  changeMonth: Function;
  onPick: (date: dayjs.Dayjs) => void;
};
export const DatePicker = (props: DatePickFormProps) => {
  const { selectedDate, setSelectedDate, changeMonth, onPick } = props;
  const [showModal, setShowModal] = React.useState(false);

  const daysOfWeek = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  const generateDaysInMonth = () => {
    const startOfMonth = selectedDate.startOf("month").day();
    const endOfMonth = selectedDate.endOf("month").day();
    const daysInMonth = selectedDate.daysInMonth();
    const previousMonthDays = startOfMonth === 0 ? 6 : startOfMonth - 1;
    const nextMonthDays = endOfMonth === 0 ? 0 : 7 - endOfMonth;
    const previousMonth = selectedDate.subtract(1, "month");
    const daysInPreviousMonth = previousMonth.daysInMonth();
    const days: number[] = [];
    const daysInPreviousMonthIndex: number[] = [];
    const daysInNextMonthIndex: number[] = [];
    console.log(previousMonthDays, selectedDate)
    Array.from(Array(previousMonthDays)).forEach((_, index) => {
      days.push(daysInPreviousMonth - previousMonthDays + index + 1);
      daysInPreviousMonthIndex.push(index);
    });

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    const endOfMonthIndex = days.length - 1;

    Array.from(Array(nextMonthDays)).forEach((_, index) => {
      days.push(index + 1);
      daysInNextMonthIndex.push(endOfMonthIndex + index + 1);
    });

    return {
      days,
      daysInPreviousMonthIndex,
      daysInNextMonthIndex,
    };
  };

  const { days, daysInPreviousMonthIndex, daysInNextMonthIndex } =
    generateDaysInMonth();

  const handlePick = (day: number, index: number) => {
    if (day) {
      let newSelectedDate: dayjs.Dayjs;
      if (daysInNextMonthIndex.includes(index)) {
        newSelectedDate = selectedDate.add(1, "month").date(day);
        setSelectedDate(newSelectedDate);
      } else if (daysInPreviousMonthIndex.includes(index)) {
        newSelectedDate = selectedDate.subtract(1, "month").date(day);
        setSelectedDate(newSelectedDate);
      } else {
        newSelectedDate = selectedDate.date(day);
        setSelectedDate(newSelectedDate);
        onPick(newSelectedDate);
      }
    }
  };

  const onChangeMonth = (value: dayjs.Dayjs) => {
    setSelectedDate(value);
    setShowModal(false);
  };

  return (
    <VStack className="gap-6 w-full">
      <HStack className="justify-between">
        <Button onPress={() => setShowModal(true)} variant="link">
          <ButtonText className="text-primary font-medium">
            Tháng {selectedDate.format("MM YYYY")}
          </ButtonText>
          <SvgIcon name="dropdown" color={Colors.default.primary} />
        </Button>
        <HStack>
          <SvgIconButton
            name="arrowLeft"
            color={Colors.default.primary}
            onPress={() => changeMonth("decrease")}
          />
          <SvgIconButton
            name="arrowRight"
            color={Colors.default.primary}
            onPress={() => changeMonth("increase")}
          />
        </HStack>
      </HStack>
      <View>
        <View
          className="flex-row flex-wrap justify-start"
        >
          {daysOfWeek.map((day) => (
            <View
              key={day}
              style={{
                flexBasis: "14.285%"
              }}
            >
              <Text className="text-center">{day}</Text>
            </View>
          ))}

          {days.map((day, index) => (
            <View
              key={index}
              style={{
                flexBasis: "14.285%"
              }}
            >
              <TouchableOpacity
                className="rounded-full px-2 py-3"
                style={{
                  backgroundColor:
                    day === selectedDate.date() &&
                    !(
                      daysInNextMonthIndex.includes(index) ||
                      daysInPreviousMonthIndex.includes(index)
                    )
                      ? Colors.default.primary
                      : "transparent",
                }}
                onPress={() => handlePick(day, index)}
              >
                <Text
                  style={{
                    textAlign: "center",
                    color:
                      daysInNextMonthIndex.includes(index) ||
                      daysInPreviousMonthIndex.includes(index)
                        ? Colors.default.disableText
                        : day === selectedDate.date()
                          ? "#fff"
                          : "#000",
                  }}
                >
                  {day || ""}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>
      {showModal && <MonthPickerModal
        value={selectedDate.format(DATE_FORMAT)}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={onChangeMonth}
      />}
    </VStack>
  );
};

const DatePickerModal = (props: any) => {
  const { open, onClose, onPick, value } = props;
  const [selectedDate, setSelectedDate] = useState(
    value?.length ? dayjs(value, DATE_FORMAT) : dayjs()
  );

  const changeMonth = (direction: "increase" | "decrease") => {
    let newSelectedDate;
    if (direction === "increase") {
      newSelectedDate = selectedDate.add(1, "month");
    } else {
      newSelectedDate = selectedDate.subtract(1, "month");
    }
    setSelectedDate(newSelectedDate);
  };

  return (
    <PickerModal header="Chọn ngày" open={open} onClose={onClose}>
      <DatePicker
        onPick={onPick}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        changeMonth={changeMonth}
      />
    </PickerModal>
  );
};

export default DatePickerModal;
