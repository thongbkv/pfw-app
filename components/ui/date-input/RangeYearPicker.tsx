import React, { useEffect, useState } from "react";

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

type YearPickerFormProps = {
  yearSet: string;
  yearSetPage: number;
  selectedYearSet: string;
  changeYearSetPage: Function;
  onPick: (value: string) => void;
};

const yearSetsArray = Array.from(Array(100)).map((_, index) => {
  return [index * 10 + 1800, (index + 1) * 10 + 1800];
});

export const yearSets = yearSetsArray.map((yearSet) => yearSet.join(" - "));

export const getYearSet = (year: number) => {
  const yearSet = yearSetsArray.find(
    (yearSet) => year >= yearSet[0] && year <= yearSet[1]
  );
  return yearSet?.join(" - ");
};

const YearSetPicker = (props: YearPickerFormProps) => {
  const { yearSetPage, selectedYearSet, changeYearSetPage, onPick } = props;

  const generateYearSetsInPage = () => {
    let result = [];
    const startOffset = yearSetPage * 8;
    for (let index = 0; index < 8; index++) {
      result.push(yearSets[startOffset + index]);
    }

    return result;
  };

  const handlePick = (yearSet: string) => {
    onPick(yearSet);
  };

  return (
    <VStack className="gap-2 w-full">
      <HStack className="justify-between">
        <SvgIconButton
          name="arrowLeft"
          color={Colors.default.primary}
          onPress={() => changeYearSetPage(-1)}
        />
        <SvgIconButton
          name="arrowRight"
          color={Colors.default.primary}
          onPress={() => changeYearSetPage(1)}
        />
      </HStack>
      <View>
        <Grid
          _extra={{
            className: "grid-cols-2",
          }}
        >
          {generateYearSetsInPage().map((yearSet, index) => (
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
                    yearSet === selectedYearSet ? Colors.default.primary : "transparent",
                }}
                onPress={() => handlePick(yearSet)}
              >
                <Text
                  style={{
                    textAlign: "center",
                    color: yearSet === selectedYearSet ? "#fff" : "#000",
                  }}
                >
                  {yearSet}
                </Text>
              </TouchableOpacity>
            </GridItem>
          ))}
        </Grid>
      </View>
    </VStack>
  );
};

const RangeYearPickerModal = (props: any) => {
  const { open, onClose, onPick, currentYearSet } = props;
  const getYearSetPage = () => {
    return Math.floor(
      (yearSets.findIndex((yearSet) => yearSet === currentYearSet) + 1) / 8
    );
  };
  const [selectedYearSetPage, setSelectedYearSetPage] =
    useState<number>(getYearSetPage());
  const changeYearSetPage = (direction: number) => {
    setSelectedYearSetPage(selectedYearSetPage + direction);
  };

  useEffect(() => {
    setSelectedYearSetPage(getYearSetPage());
  }, [currentYearSet]);

  return (
    <PickerModal
      header="Chọn khoảng năm"
      open={open}
      onClose={onClose}
    >
      <YearSetPicker
        yearSetPage={selectedYearSetPage}
        onPick={onPick}
        yearSet={currentYearSet}
        selectedYearSet={currentYearSet}
        changeYearSetPage={changeYearSetPage}
      />
    </PickerModal>
  );
};

export default RangeYearPickerModal;
