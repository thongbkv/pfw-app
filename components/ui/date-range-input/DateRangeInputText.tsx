import FormInput from "@/components/FormInput";
import { HStack } from "../hstack";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { DATE_FORMAT } from "@/constants/formats";

type DateRangeInputTextProps = {
  startDate: string | null | undefined;
  endDate: string | null | undefined;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
};

export default function DateRangeInputText(props: DateRangeInputTextProps) {
  const {
    startDate: givenStartDate,
    endDate: givenEndDate,
    onStartDateChange,
    onEndDateChange,
  } = props;
  const [startDate, setStartDate] = useState<string | null | undefined>();
  const [endDate, setEndDate] = useState<string | null | undefined>();
  const [startDateError, setStartDateError] = useState<string | undefined>();
  const [endDateError, setEndDateError] = useState<string | undefined>();

  useEffect(() => {
    setStartDate(givenStartDate);
    setStartDateError(undefined);
  }, [givenStartDate]);

  const handleStartDateChange = (value: string) => {
    setStartDate(value);

    if (dayjs(value, DATE_FORMAT).isValid()) {
      if (
        endDate &&
        dayjs(endDate, DATE_FORMAT).isValid() &&
        dayjs(value, DATE_FORMAT).isAfter(dayjs(endDate, DATE_FORMAT))
      ) {
        setStartDateError("Ngày bắt đầu phải nhỏ hơn hoặc bằng Ngày kết thúc");
      } else {
        onStartDateChange(value);
        setStartDateError(undefined);
      }
    } else {
      setStartDateError(
        "Cần nhập đúng định dạng (DD/MM/YYYY) hoặc ngày phải tồn tại"
      );
    }
  };

  useEffect(() => {
    setEndDate(givenEndDate);
    setEndDateError(undefined);
  }, [givenEndDate]);

  const handleEndDateChange = (value: string) => {
    setEndDate(value);

    if (dayjs(value, DATE_FORMAT).isValid()) {
      if (
        startDate &&
        dayjs(startDate, DATE_FORMAT).isValid() &&
        dayjs(value, DATE_FORMAT).isBefore(dayjs(startDate, DATE_FORMAT))
      ) {
        setEndDateError("Ngày kết thúc phải lớn hơn hoặc bằng Ngày bắt đầu");
      } else {
        setEndDateError(undefined);
        onEndDateChange(value);
      }
    } else {
      setEndDateError(
        "Cần nhập đúng định dạng (DD/MM/YYYY) hoặc ngày phải tồn tại"
      );
    }
  };

  return (
    <HStack className="gap-2">
      <FormInput
        value={startDate}
        onChange={handleStartDateChange}
        errorMessage={startDateError}
        className="flex-1"
        inline={false}
        label="Ngày bắt đầu"
      />
      <FormInput
        value={endDate}
        errorMessage={endDateError}
        onChange={handleEndDateChange}
        className="flex-1"
        inline={false}
        label="Ngày kết thúc"
      />
    </HStack>
  );
}
