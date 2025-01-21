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
import PickerModal from "./PickerModal";
import { YEAR_FORMAT } from "@/constants/formats";
import RangeYearPickerModal, { getYearSet, yearSets } from "./RangeYearPicker";

type YearPickerFormProps = {
  yearSet: string;
  selectedYear: dayjs.Dayjs;
  setSelectedYear: Function;
  setSelectedYearSet: Function;
  changeYearSet: Function;
  onPick: (value: dayjs.Dayjs) => void;
};

const YearPicker = (props: YearPickerFormProps) => {
  const {
    yearSet,
    selectedYear,
    setSelectedYear,
    setSelectedYearSet,
    changeYearSet,
    onPick,
  } = props;
  const [showModal, setShowModal] = React.useState(false);

  const generateYearsInSet = () => {
    let years = [];
    const startOfSet = parseInt(yearSet.split(" - ")[0]);
    const endOfSet = parseInt(yearSet.split(" - ")[1]);

    for (let i = startOfSet; i <= endOfSet + 1; i++) {
      years.push(i);
    }

    return years;
  };

  const handlePick = (year: number, index: number) => {
    if (year) {
      const selectedYear = dayjs().year(year);
      setSelectedYear(selectedYear);
      if (index === 11) {
        setSelectedYearSet(`${year - 1} - ${year + 9}`);
      } else {
        onPick(selectedYear);
      }
    }
  };

  const onChangeYearSet = (value: string) => {
    setSelectedYearSet(value);
    setShowModal(false);
  };

  return (
    <VStack className="gap-2 w-full">
      <HStack className="justify-between">
        <Button variant="link" onPress={() => setShowModal(true)}>
          <ButtonText className="text-primary">{yearSet}</ButtonText>
          <SvgIcon name="dropdown" color={Colors.default.primary} />
        </Button>
        <HStack>
          <SvgIconButton
            name="arrowLeft"
            color={Colors.default.primary}
            onPress={() => changeYearSet(-1)}
          />
          <SvgIconButton
            name="arrowRight"
            color={Colors.default.primary}
            onPress={() => changeYearSet(1)}
          />
        </HStack>
      </HStack>
      <View>
        <Grid
          _extra={{
            className: "grid-cols-3",
          }}
        >
          {generateYearsInSet().map((year, index) => (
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
                    year === selectedYear.year()
                      ? Colors.default.primary
                      : "transparent",
                }}
                onPress={() => handlePick(year, index)}
              >
                <Text
                  style={{
                    textAlign: "center",
                    color: index === 11 ? Colors.default.disableText : (year === selectedYear.year() ? "#fff" : "#000"),
                  }}
                >
                  {year}
                </Text>
              </TouchableOpacity>
            </GridItem>
          ))}
        </Grid>
      </View>
      {showModal && <RangeYearPickerModal
        currentYearSet={props.yearSet}
        value={selectedYear}
        year={selectedYear.year()}
        open={showModal}
        onClose={() => setShowModal(false)}
        onPick={onChangeYearSet}
      />}
    </VStack>
  );
};

const YearPickerModal = (props: any) => {
  const { open, onClose, onPick, value } = props;
  const [selectedDate, setSelectedDate] = useState(
    value?.length ? dayjs(value, YEAR_FORMAT) : dayjs()
  );
  const [selectedYearSet, setSelectedYearSet] = useState(
    getYearSet(selectedDate.year()) as string
  );

  const changeYearSet = (direction: number) => {
    const selectedYearSetIndex = yearSets.findIndex(
      (yearSet) => selectedYearSet === yearSet
    );
    setSelectedYearSet(yearSets[selectedYearSetIndex + direction]);
  };

  return (
    <PickerModal header="Chọn năm" open={open} onClose={onClose}>
      <YearPicker
        onPick={onPick}
        yearSet={selectedYearSet}
        selectedYear={selectedDate}
        setSelectedYearSet={setSelectedYearSet}
        changeYearSet={changeYearSet}
        setSelectedYear={setSelectedDate}
      />
    </PickerModal>
  );
};

export default YearPickerModal;
