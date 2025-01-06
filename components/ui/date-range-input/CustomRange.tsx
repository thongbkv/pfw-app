import { VStack } from "../vstack";
import { HStack } from "../hstack";
import { Text } from "../text";
import { TouchableOpacity, View } from "react-native";
import { Colors } from "@/constants/Colors";
import { SvgIcon } from "../svg-icon";
import React, { useEffect, useState } from "react";
import ContentContainer from "@/components/ContentContainer";
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
} from "../actionsheet";
import { Button, ButtonText } from "../button";
import DateRangePicker from "./DateRangePicker";
import DateRangeInputText from "./DateRangeInputText";

type DatePresetModal = {
  isOpen: boolean;
  onClose?: () => void;
  onChange?: (startDate: string, endDate: string) => void;
  startDate?: string;
  endDate?: string;
};

export default function (props: DatePresetModal) {
  const {
    isOpen,
    onClose,
    onChange,
    startDate: givenStartDate,
    endDate: givenEndDate,
  } = props;
  const [startDate, setStartDate] = useState<string | null | undefined>();
  const [endDate, setEndDate] = useState<string | null | undefined>();
  const [showMonth, setShowMonth] = useState<string | null | undefined>();

  useEffect(() => {
    setShowMonth(givenStartDate?.match(/\/(\d{2}\/\d{4})/)?.[1]);
    setStartDate(givenStartDate);
  }, [givenStartDate])

  useEffect(() => {
    setEndDate(givenEndDate);
  }, [givenEndDate])

  const onStartDateTextChange = (value: string) => {
    setShowMonth(value.match(/\/(\d{2}\/\d{4})/)?.[1]);
    setStartDate(value);
  };

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose} trapFocus>
      <ActionsheetBackdrop />
      <ActionsheetContent className="px-0" style={{ height: "90%" }}>
        <ContentContainer
          scrollable={false}
          contentContainerStyle={{ paddingBottom: 0 }}
          style={{ height: "80%", paddingBottom: 0 }}
          className="m-0 py-3 px-8"
        >
          <HStack className="justify-between items-center">
            <Text className="text-primary-0 font-medium flex-1 text-center">
              Chọn khoảng thời gian tuỳ chỉnh
            </Text>
            <TouchableOpacity onPress={() => onClose?.()}>
              <SvgIcon
                name={"close"}
                width={28}
                height={28}
                color={Colors.default.primary}
              />
            </TouchableOpacity>
          </HStack>
          <VStack className="mt-6 gap-6">
            <DateRangeInputText
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={onStartDateTextChange}
              onEndDateChange={(value) => setEndDate(value)}
            />
            {isOpen && <DateRangePicker
              currentMonth={showMonth}
              onEndDateChange={(value) => setEndDate(value)}
              onStartDateChange={(value) => setStartDate(value)}
              startDate={startDate}
              endDate={endDate}
            />}
          </VStack>
        </ContentContainer>
        <View className="mt-auto w-full bg-white">
          <ContentContainer
            scrollable={false}
            className="px-8 pt-6"
            style={{ boxShadow: "0px -2px 4px 0px #0000000D" }}
          >
            <Button
              disabled={!(startDate && endDate)}
              action={startDate && endDate ? "primary" : "disabled"}
              onPress={() => {
                startDate && endDate && onChange?.(startDate, endDate);
                onClose?.();
              }}
            >
              <ButtonText>Lưu</ButtonText>
            </Button>
          </ContentContainer>
        </View>
      </ActionsheetContent>
    </Actionsheet>
  );
}
