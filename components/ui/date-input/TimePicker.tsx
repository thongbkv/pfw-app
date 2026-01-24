import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "./DatePicker";
import PickerModal from "./PickerModal";
import { DATETIME_FORMAT } from "@/constants/formats";
import { useRef, useState } from "react";
import { Modal, ModalContent } from "../modal";
import { HStack } from "../hstack";
import { VStack } from "../vstack";
import { Text } from "../text";
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from "react-native";
import { Box } from "../box";
import { measurePagePosition } from "@/utils";

const roundToNext15Min = (date: Dayjs = dayjs()): Dayjs => {
  const minutes = date.minute();
  const seconds = date.second();
  const milliseconds = date.millisecond();

  if (minutes % 15 === 0 && seconds === 0 && milliseconds === 0) {
    return date;
  }

  const minutesToAdd = 15 - (minutes % 15);

  return date
    .add(minutesToAdd, 'minute')
    .set('second', 0)
    .set('millisecond', 0);
};

const DateTimePickerModal = (props: any) => {
  const { open, onClose, onPick, value, withCurrentTime } = props;
  const [openTimePicker, setOpenTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    value?.length
      ? dayjs(value, DATETIME_FORMAT)
      : withCurrentTime ? roundToNext15Min(dayjs()) : dayjs()
        .set("hour", 9)
        .set("minute", 30)
        .set("second", 0)
        .set("millisecond", 0)
  );

  const [selectedHour, setSelectedHour] = useState(
    selectedDate.hour().toString().padStart(2, "0")
  );
  const [selectedMinute, setSelectedMinute] = useState(
    selectedDate.minute().toString().padStart(2, "0")
  );
  const [timeInputPosition, setTimeInputPosition] = useState({});

  const changeMonth = (direction: "increase" | "decrease") => {
    let newSelectedDate;
    if (direction === "increase") {
      newSelectedDate = selectedDate.add(1, "month");
    } else {
      newSelectedDate = selectedDate.subtract(1, "month");
    }
    setSelectedDate(newSelectedDate);
  };

  const handlePick = (date: Dayjs) => {
    onPick(
      date
        .set("hour", parseInt(selectedHour))
        .set("minute", parseInt(selectedMinute))
        .set("second", 0)
        .set("millisecond", 0)
    );
  };

  return (
    <PickerModal header="Chọn thời gian" open={open} onClose={onClose}>
      <VStack>
        <HStack className="justify-between items-center my-6">
          <Text className="text-primary-0 font-medium">Chọn giờ</Text>
          <TouchableOpacity
            onLayout={measurePagePosition.bind(null, setTimeInputPosition)}
            className="mr-1"
            onPress={() => setOpenTimePicker(true)}
          >
            <Text
              className="rounded-[12px] p-3 text-sm"
              style={{
                borderColor: "#3F3F3F",
                borderWidth: 1,
              }}
            >
              {selectedHour || "--"}:{selectedMinute || "--"}
            </Text>
          </TouchableOpacity>
        </HStack>

        <VStack>
          <Text className="text-primary-0 font-medium">Chọn ngày</Text>
          <DatePicker
            onPick={handlePick}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            changeMonth={changeMonth}
          />
        </VStack>
      </VStack>
      <TimePickerModal
        position={timeInputPosition}
        selectedHour={selectedHour}
        selectedMinute={selectedMinute}
        setSelectedHour={setSelectedHour}
        setSelectedMinute={setSelectedMinute}
        open={openTimePicker}
        onClose={() => setOpenTimePicker(false)}
      />
    </PickerModal>
  );
};

const hours = ["", ""]
  .concat(Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, "0")))
  .concat(["", ""]);
const minutes = ["", "", "00", "15", "30", "45", "", ""];
const TimePickerModal = (props: {
  open: boolean;
  onClose: () => void;
  position: any;
  selectedHour: string;
  setSelectedHour: (value: any) => void;
  selectedMinute: string;
  setSelectedMinute: (value: any) => void;
}) => {
  const {
    open,
    onClose,
    position = {},
    selectedHour,
    setSelectedHour,
    selectedMinute,
    setSelectedMinute,
  } = props;
  const ITEM_HEIGHT = 45;
  const hourListRef = useRef<any>(null);
  const minuteListRef = useRef<any>(null);

  const handleScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
    type: "hour" | "minute"
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const index = Math.round(offsetY / ITEM_HEIGHT);

    if (type === "hour") {
      if (hours[index + 2]?.length) {
        setSelectedHour(hours[index + 2]);
      }
    } else {
      if (minutes[index + 2]?.length) {
        setSelectedMinute(minutes[index + 2]);
      }
    }
  };

  const getFontSize = (index: number, selectedIndex: number) => {
    const distance = Math.abs(index - selectedIndex);
    return Math.max(16 - distance * 2, 12);
  };

  const getTextColor = (index: number, selectedIndex: number) => {
    const distance = Math.abs(index - selectedIndex);
    if (distance === 0) return "#3F3F3F";
    if (distance === 1) return "#96969E";
    return "#CDCDCF";
  };

  return (
    <Modal
      isOpen={open}
      size="full"
      className="items-start justify-end"
      onClose={onClose}
    >
      <ModalContent
        className={"rounded-xl border p-6 border-disabled-text"}
        style={{
          height: "100%",
          backgroundColor: "transparent",
          padding: 0,
          borderWidth: 0,
          shadowOpacity: 0,
        }}
      >
        <Pressable onPress={onClose} className="w-full h-full">
          <TouchableWithoutFeedback>
            <Box
              style={{
                width: 136,
                height: 250,
                top: position.y + position.height + 4,
                left: position.x + position.width - 136,
                backgroundColor: "white",
                boxShadow: "0px 24px 32px 0px #32324714",
              }}
              className="p-6 rounded-xl border border-disabled-text flex-row justify-center items-center h-full"
            >
              <FlatList
                ref={hourListRef}
                style={{
                  height: "100%",
                }}
                data={hours}
                initialScrollIndex={hours.indexOf(selectedHour) - 2}
                getItemLayout={(_, index) => ({
                  length: ITEM_HEIGHT,
                  offset: ITEM_HEIGHT * index,
                  index,
                })}
                snapToInterval={ITEM_HEIGHT}
                decelerationRate="fast"
                onScrollEndDrag={(e) => handleScrollEnd(e, "hour")}
                onMomentumScrollEnd={(e) => handleScrollEnd(e, "hour")}
                keyExtractor={(item, index) => `${item}-${index}`}
                scrollToOverflowEnabled
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ alignItems: "center" }}
                renderItem={({ item, index }) => {
                  const selectedIndex = hours.indexOf(selectedHour);
                  return (
                    <Pressable
                      style={{
                        height: 45,
                      }}
                      onPress={() => {
                        setSelectedHour(item);
                        hourListRef.current?.scrollToIndex({
                          animated: true,
                          index: index - 2,
                        });
                      }}
                    >
                      <Text
                        className="items-center"
                        style={{
                          height: 45,
                          fontSize: getFontSize(index, selectedIndex),
                          color: getTextColor(index, selectedIndex),
                        }}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                }}
              />
              <Box
                className="h-full items-center justify-center text-center"
                style={{}}
              >
                <Text
                  style={{ paddingBottom: 4 }}
                  className="p-0  leading-none"
                >
                  :
                </Text>
              </Box>
              <FlatList
                data={minutes}
                style={{
                  height: "100%",
                }}
                keyExtractor={(item, index) => `${item}-${index}`}
                snapToInterval={ITEM_HEIGHT}
                initialScrollIndex={minutes.indexOf(selectedMinute) - 2}
                decelerationRate="fast"
                getItemLayout={(_, index) => ({
                  length: ITEM_HEIGHT,
                  offset: ITEM_HEIGHT * index,
                  index,
                })}
                ref={minuteListRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ alignItems: "center" }}
                onScrollEndDrag={(e) => handleScrollEnd(e, "minute")}
                onMomentumScrollEnd={(e) => handleScrollEnd(e, "minute")}
                renderItem={({ item, index }) => {
                  const selectedIndex = minutes.indexOf(selectedMinute);
                  return (
                    <Pressable
                      style={{
                        height: 45,
                      }}
                      onPress={() => {
                        setSelectedMinute(item);
                        minuteListRef.current?.scrollToIndex({
                          animated: true,
                          index: index - 2,
                        });
                      }}
                    >
                      <Text
                        className="items-center"
                        style={{
                          height: 45,
                          fontSize: getFontSize(index, selectedIndex),
                          color: getTextColor(index, selectedIndex),
                        }}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                }}
              />
            </Box>
          </TouchableWithoutFeedback>
        </Pressable>
      </ModalContent>
    </Modal>
  );
};

export default DateTimePickerModal;
