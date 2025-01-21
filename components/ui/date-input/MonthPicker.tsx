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
import { MONTH_FORMAT } from "@/constants/formats";
import PickerModal from "./PickerModal";
import YearPickerModal from "./YearPicker";

type MonthPickerProps = {
  selectedMonth: dayjs.Dayjs;
  setSelectedMonth: Function;
  changeYear: Function;
  onPick: (value: dayjs.Dayjs) => void;
};

const MonthPicker = (props: MonthPickerProps) => {
  const { selectedMonth, setSelectedMonth, changeYear, onPick } = props;
  const [showModal, setShowModal] = React.useState(false);
  const monthsOfYear = Array.from(Array(12)).map((_, index) => index + 1);

  const handlePick = (month: number) => {
    const newSelectedMonth = selectedMonth.month(month);
    setSelectedMonth(newSelectedMonth);
    onPick(newSelectedMonth);
  };

  const onChangeYear = (value: dayjs.Dayjs) => {
    setSelectedMonth(value);
    setShowModal(false);
  };

  return (
    <VStack className="gap-2 w-full">
      <HStack className="justify-between">
        <Button variant="link" onPress={() => setShowModal(true)}>
          <ButtonText className="text-primary">
            {selectedMonth.format("YYYY")}
          </ButtonText>
          <SvgIcon name="dropdown" color={Colors.default.primary} />
        </Button>
        <HStack>
          <SvgIconButton
            name="arrowLeft"
            color={Colors.default.primary}
            onPress={() => changeYear("decrease")}
          />
          <SvgIconButton
            name="arrowRight"
            color={Colors.default.primary}
            onPress={() => changeYear("increase")}
          />
        </HStack>
      </HStack>
      <View>
        <Grid
          _extra={{
            className: "grid-cols-3",
          }}
        >
          {monthsOfYear.map((month, index) => (
            <GridItem
              key={index}
              _extra={{
                className: "col-span-1",
              }}
            >
              <TouchableOpacity
                className="rounded-full p-3"
                style={{
                  backgroundColor:
                    month === selectedMonth.month() + 1
                      ? Colors.default.primary
                      : "transparent",
                }}
                onPress={() => handlePick(month - 1)}
              >
                <Text
                  style={{
                    textAlign: "center",
                    color:
                      month === selectedMonth.month() + 1 ? "#fff" : "#000",
                  }}
                >
                  Tháng {month}
                </Text>
              </TouchableOpacity>
            </GridItem>
          ))}
        </Grid>
      </View>
      {showModal && <YearPickerModal
        value={selectedMonth.format(MONTH_FORMAT)}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={onChangeYear}
      />}
    </VStack>
  );
};

const MonthPickerModal = (props: any) => {
  const { open, onClose, onPick, value } = props;
  const [selectedDate, setSelectedDate] = useState(
    value?.length ? dayjs(value, MONTH_FORMAT) : dayjs()
  );

  const changeYear = (direction: "increase" | "decrease") => {
    let newSelectedDate;
    if (direction === "increase") {
      newSelectedDate = selectedDate.add(1, "year");
    } else {
      newSelectedDate = selectedDate.subtract(1, "year");
    }
    setSelectedDate(newSelectedDate);
  };

  return (
    <PickerModal header="Chọn tháng" open={open} onClose={onClose}>
      <MonthPicker
        onPick={onPick}
        selectedMonth={selectedDate}
        setSelectedMonth={setSelectedDate}
        changeYear={changeYear}
      />
    </PickerModal>
  );
};

export default MonthPickerModal;
