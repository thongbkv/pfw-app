import { VStack } from "../vstack";
import { Text } from "../text";
import {
  FlatList,
  Platform,
  RefreshControl,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "@/constants/Colors";
import dayjs, { Dayjs } from "dayjs";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { DATE_FORMAT } from "@/constants/formats";
import { formatDate } from "@/utils";
import { Spinner } from "../spinner";
import { twMerge } from 'tailwind-merge'

export const daysOfWeek = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
let monthHeight: number;

type MonthData = {
  title: string;
  monthStr: string;
  days: { day: number; month: string; dayValue: string }[];
  daysInPreviousMonthIndex: number[];
  daysInNextMonthIndex: number[];
};

const needLoadMonths = (currentMonth: string, loadedMonths: string[]) => {
  const result: {
    previousMonths: string[];
    nextMonths: string[];
  } = {
    previousMonths: [],
    nextMonths: [],
  };

  let currentMonthIndex = loadedMonths.findIndex(
    (month) => currentMonth === month
  );
  if (currentMonthIndex === -1) currentMonthIndex = 0;

  if (currentMonthIndex < 3) {
    const firstMonthObj = dayjs(`01/${loadedMonths[0]}`, DATE_FORMAT);
    const count = 3 - currentMonthIndex;

    for (let i = 0; i < count; i++) {
      const prevMonth = firstMonthObj.subtract(count - i, "month");
      result.previousMonths.push(prevMonth.format("MM/YYYY"));
    }
  }
  if (loadedMonths.length - 1 - currentMonthIndex < 3) {
    const lastMonthObj = dayjs(
      `01/${loadedMonths[loadedMonths.length - 1]}`,
      DATE_FORMAT
    );
    const count = 3 - (loadedMonths.length - 1 - currentMonthIndex);

    for (let i = 0; i < count; i++) {
      const nextMonth = lastMonthObj.add(i + 1, "month");
      result.nextMonths.push(nextMonth.format("MM/YYYY"));
    }
  }

  return result;
};

type DateRangePickerProps = {
  startDate: string | null | undefined;
  endDate: string | null | undefined;
  onStartDateChange: (value: string | null | undefined) => void;
  onEndDateChange: (value: string | null | undefined) => void;
  className?: string;
  currentMonth?: string | null;
}

export default function DateRangePicker (props: DateRangePickerProps) {
  const {
    startDate: givenStartDate,
    endDate: givenEndDate,
    onStartDateChange,
    onEndDateChange,
    className,
    currentMonth: givenCurrentMonth,
  } = props;
  const [monthData, setMonthData] = useState<{
    [key: string]: MonthData;
  }>({});
  const [currentMonth, setCurrentMonth] = useState(givenCurrentMonth || dayjs().format('MM/YYYY'));
  const [loadedMonths, setLoadedMonths] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<string | null>();
  const [endDate, setEndDate] = useState<string | null>();
  const today = useMemo(() => dayjs(), []);
  const todayStr = useMemo(() => today.format(DATE_FORMAT), []);
  const scrollOffsetRef = useRef(0);
  const flatlistRef = useRef<any>(null);
  const startDateObj = useMemo(
    () => (startDate ? dayjs(startDate, DATE_FORMAT) : null),
    [startDate]
  );
  const endDateObj = useMemo(
    () => (endDate ? dayjs(endDate, DATE_FORMAT) : null),
    [endDate]
  );

  useEffect(() => {
    if (givenCurrentMonth) {
      setCurrentMonth(givenCurrentMonth);
      setLoadedMonths([]);
    }
  }, [givenCurrentMonth])
  
  useEffect(() => {
    setStartDate(givenStartDate);
  }, [givenStartDate])

  useEffect(() => {
    setEndDate(givenEndDate);
  }, [givenEndDate])

  useEffect(() => {
    if (currentMonth) {
      let currentMonthIndex = loadedMonths.findIndex(
        (month) => currentMonth === month
      );
      if (currentMonthIndex === -1) {
        const currentMonthObj = dayjs(`01/${currentMonth}`, DATE_FORMAT);
        monthData[currentMonth] = monthData[currentMonth] || generateDaysInMonth(currentMonthObj);
        loadedMonths.push(currentMonth);
      }
      const prepareMonths = needLoadMonths(currentMonth, loadedMonths);

      prepareMonths.previousMonths.forEach((monthStr) => {
        const monthObj = dayjs(`01/${monthStr}`, DATE_FORMAT);
        monthData[monthStr] = monthData[monthStr] || generateDaysInMonth(monthObj);
      });

      prepareMonths.nextMonths.forEach((monthStr) => {
        const monthObj = dayjs(`01/${monthStr}`, DATE_FORMAT);
        monthData[monthStr] = monthData[monthStr] || generateDaysInMonth(monthObj);
      });

      if (
        prepareMonths.previousMonths.length ||
        prepareMonths.nextMonths.length
      ) {
        setMonthData({ ...monthData });
        setLoadedMonths([
          ...prepareMonths.previousMonths,
          ...loadedMonths,
          ...prepareMonths.nextMonths,
        ]);
      }
    }
  }, [currentMonth]);

  useEffect(() => {
    const currentMonthIndex = loadedMonths.findIndex(month => month === currentMonth);

    if (currentMonthIndex !== -1) {
      flatlistRef.current?.scrollToOffset({
        offset: (monthHeight || 361) * currentMonthIndex - 50,
        animated: false,
      })
    }
  }, [loadedMonths, flatlistRef.current])

  const data = monthData[currentMonth]
    ? loadedMonths.map((month) => ({ data: monthData[month] }))
    : [];

  const handleScroll = (event: any) => {
    const { contentOffset } = event.nativeEvent;
    scrollOffsetRef.current = contentOffset.y;

    if (contentOffset.y <= 50) {
      setCurrentMonth(loadedMonths[0]);
    }
  };

  const handlePick = (date: string) => {
    if (startDate && endDate) {
      setStartDate(date);
      setEndDate(null);
      onStartDateChange(date);
      onEndDateChange(null);
    } else if (!startDate) {
      setStartDate(date);
      onStartDateChange(date);
    } else {
      if (dayjs(startDate, DATE_FORMAT).isAfter(dayjs(date, DATE_FORMAT))) {
        setStartDate(date);
        onStartDateChange(date);
      } else {
        setEndDate(date);
        onEndDateChange(date);
      }
    }
  };

  return (
    <FlatList
      ref={flatlistRef}
      keyExtractor={(item, index) => index.toString()}
      className={twMerge("p-0", className)}
      // onViewableItemsChanged={({ viewableItems, changed }) => {
      //   const visibleMonths = viewableItems.map(
      //     (item) => item.item.data.monthStr
      //   );
      //   if (!visibleMonths.includes(currentMonth)) {
      //     setCurrentMonth(visibleMonths[0]);
      //   }
      // }}
      viewabilityConfig={{
        itemVisiblePercentThreshold: 90,
      }}
      data={data}
      renderItem={({ item, index, separators }) => (
        <Month
          todayStr={todayStr}
          pickedStartDate={startDateObj}
          pickedEndDate={endDateObj}
          data={item.data}
          onPick={handlePick}
        />
      )}
      ListFooterComponent={
        [
          loadedMonths[loadedMonths.length - 1],
          loadedMonths[loadedMonths.length - 2],
        ].includes(currentMonth) ? (
          <Spinner size="small" />
        ) : undefined
      }
      onEndReached={() =>
        setCurrentMonth(loadedMonths[loadedMonths.length - 1])
      }
      onEndReachedThreshold={0.1}
      refreshControl={
        <RefreshControl
          refreshing={loadedMonths[0] === currentMonth}
          onRefresh={() => setCurrentMonth(loadedMonths[0])}
        />
      }
      // onScroll={handleScroll}
      scrollEventThrottle={16}
    />
  );
};

const parseCustomDate = (dateStr: string) => {
  const [day, month, year] = dateStr.split("/").map(Number);
  return new Date(year, month - 1, day);
};

const isDateInRangeCustom = (dateStr: string, start: number, end: number) => {
  const date = parseCustomDate(dateStr);
  const dateInMiniSecord = date.getTime();

  return dateInMiniSecord >= start && dateInMiniSecord <= end;
};

const Month = React.memo(
  (props: {
    pickedStartDate: Dayjs | null | undefined;
    pickedEndDate: Dayjs | null | undefined;
    onPick: (date: string) => void;
    data: MonthData;
    todayStr: string;
  }) => {
    const { data, todayStr, onPick, pickedStartDate, pickedEndDate } = props;
    const pickedStartDateMiniSeconds = pickedStartDate?.valueOf();
    const pickedEndDateMiniSeconds = pickedEndDate?.valueOf();
    const hasPicked = useMemo(() => {
      if (!pickedStartDateMiniSeconds || !pickedEndDateMiniSeconds)
        return false;
      const monthObj = dayjs(`01/${data.monthStr}`, DATE_FORMAT);
      const startOfMonthMiniSecond = monthObj.valueOf();
      const endOfMonthMiniSecond = monthObj.endOf("month").valueOf();
      return (
        (pickedStartDateMiniSeconds >= startOfMonthMiniSecond &&
          pickedStartDateMiniSeconds <= endOfMonthMiniSecond) ||
        (pickedEndDateMiniSeconds >= startOfMonthMiniSecond &&
          pickedEndDateMiniSeconds <= endOfMonthMiniSecond) ||
        (pickedStartDateMiniSeconds < startOfMonthMiniSecond &&
          pickedEndDateMiniSeconds > endOfMonthMiniSecond)
      );
    }, [pickedEndDateMiniSeconds, pickedStartDateMiniSeconds]);

    return (
      <VStack
        className="gap-2 mb-6"
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          if (monthHeight === null) {
            monthHeight = height;
          }
        }}
      >
        <Text className="font-medium">{data?.title}</Text>
        <View className="box-border flex-row flex-wrap justify-start">
          {daysOfWeek.map((day) => (
            <View
              key={day}
              style={{
                flexBasis: "14.285%",
              }}
            >
              <Text className="text-center">{day}</Text>
            </View>
          ))}

          {data?.days.map((day, index) => (
            <Day
              key={index}
              isStartPicked={
                parseCustomDate(day.dayValue).getTime() ===
                pickedStartDateMiniSeconds
              }
              isEndPicked={
                parseCustomDate(day.dayValue).getTime() ===
                pickedEndDateMiniSeconds
              }
              isFirstInRow={index % 7 === 0}
              isLastInRow={index % 7 === 6}
              isInRange={
                hasPicked &&
                Boolean(
                  pickedStartDateMiniSeconds &&
                    pickedEndDateMiniSeconds &&
                    isDateInRangeCustom(
                      day.dayValue,
                      pickedStartDateMiniSeconds,
                      pickedEndDateMiniSeconds
                    )
                )
              }
              isToday={todayStr === day.dayValue && day.month === data.monthStr}
              month={data.monthStr}
              day={day}
              onPress={onPick}
            />
          ))}
        </View>
      </VStack>
    );
  }
);

const Day = (props: {
  isStartPicked: boolean;
  isEndPicked: boolean;
  isFirstInRow: boolean;
  isLastInRow: boolean;
  isInRange: boolean;
  isToday: boolean;
  month: string;
  day: { day: number; month: string; dayValue: string };
  onPress: (date: string) => void;
}) => {
  const {
    day,
    month,
    isStartPicked,
    isEndPicked,
    isFirstInRow,
    isLastInRow,
    isInRange,
    isToday,
    onPress,
  } = props;
  const isRoundedLeft = isStartPicked || isFirstInRow;
  const isRoundedRight = isEndPicked || isLastInRow;
  return (
    <View
      style={{
        marginTop: 5,
        flexBasis: "14.285%",
        backgroundColor: isInRange ? "#E8F8F4" : "white",
        borderStartStartRadius: isRoundedLeft ? 9999 : 0,
        [`border${Platform.OS === "ios" ? "EndStart" : "StartEnd"}Radius`]: isRoundedLeft ? 9999 : 0,
        [`border${Platform.OS === "ios" ? "StartEnd" : "EndStart"}Radius`]: isRoundedRight ? 9999 : 0,
        borderEndEndRadius: isRoundedRight ? 9999 : 0,
      }}
    >
      <TouchableOpacity
        className="rounded-full px-0 py-[13px]"
        style={{
          backgroundColor:
            (isStartPicked || isEndPicked) && day.month === month
              ? Colors.default.secondary
              : isToday
              ? Colors.default.primary
              : "transparent",
        }}
        onPress={() => onPress(day.dayValue)}
      >
        <Text
          style={{
            textAlign: "center",
            color:
              day.month !== month
                ? Colors.default.disableText
                : isToday || isEndPicked || isStartPicked
                ? "#fff"
                : "#000",
          }}
        >
          {day.day || ""}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const buildDate = (day: number, monthStr: string) =>
  `${String(day).padStart(2, "0")}/${monthStr}`;

export const generateDaysInMonth = (month: Dayjs) => {
  const startOfMonth = month.startOf("month").day();
  const endOfMonth = month.endOf("month").day();
  const daysInMonth = month.daysInMonth();
  const previousMonthDays = startOfMonth === 0 ? 6 : startOfMonth - 1;
  const nextMonthDays = endOfMonth === 0 ? 0 : 7 - endOfMonth;
  const previousMonth = month.subtract(1, "month");
  const previousMonthStr = previousMonth.format("MM/YYYY");
  const monthStr = month.format("MM/YYYY");
  const nextMonthStr = month.add(1, "month").format("MM/YYYY");
  const daysInPreviousMonth = previousMonth.daysInMonth();
  const days: {
    day: number;
    month: string;
    dayValue: string;
  }[] = [];
  const daysInPreviousMonthIndex: number[] = [];
  const daysInNextMonthIndex: number[] = [];
  Array.from(Array(previousMonthDays)).forEach((_, index) => {
    const day = daysInPreviousMonth - previousMonthDays + index + 1;
    days.push({
      day,
      month: previousMonthStr,
      dayValue: buildDate(day, previousMonthStr),
    });
    daysInPreviousMonthIndex.push(index);
  });

  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, month: monthStr, dayValue: buildDate(i, monthStr) });
  }

  const endOfMonthIndex = days.length - 1;

  Array.from(Array(nextMonthDays)).forEach((_, index) => {
    days.push({
      day: index + 1,
      month: nextMonthStr,
      dayValue: buildDate(index + 1, nextMonthStr),
    });
    daysInNextMonthIndex.push(endOfMonthIndex + index + 1);
  });

  return {
    title: formatDate(month, { outputFormat: "[Tháng] MM YYYY" }),
    monthStr: formatDate(month, { outputFormat: "MM/YYYY" }),
    days,
    daysInPreviousMonthIndex,
    daysInNextMonthIndex,
  };
};