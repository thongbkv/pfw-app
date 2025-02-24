import dayjs, { Dayjs } from "dayjs";
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetItem,
  ActionsheetItemText,
} from "../actionsheet";
import { DATE_FORMAT } from "@/constants/formats";
import { ScrollView, TouchableOpacity } from "react-native";
import { VStack } from "../vstack";
import { HStack } from "../hstack";
import { Text } from "../text";
import { SvgIcon } from "../svg-icon";
import { Colors } from "@/constants/Colors";
import CommonSheet from "@/components/CommonSheet";
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/vi';
import { formatDate, formatDateVi } from "@/utils";
import CustomRange from "./CustomRange";
import { useState } from "react";

dayjs.extend(localizedFormat);
dayjs.locale('vi');

type DatePresetModal = {
  isOpen: boolean;
  onClose?: () => void;
  onChange?: (value: string) => void;
  value?: string;
}

export default function (props: DatePresetModal) {
  const { isOpen, onClose, onChange, value } = props;
  const [isCustomRangeOpen, setCustomRangeOpen] = useState(false);
  const today = dayjs();
  const todayString = today.format(DATE_FORMAT);
  const todayRange = [todayString, todayString].join(" - ");
  const yesterdayRange = [
    today.subtract(1, "day"),
    today.subtract(1, "day"),
  ];
  const thisWeekRange = [
    today.startOf("week"),
    today.endOf("week"),
  ];
  const lastWeek = today.subtract(1, "week");
  const lastWeekRange = [
    lastWeek.startOf("week"),
    lastWeek.endOf("week"),
  ];
  const thisMonthRange = [
    today.startOf("month"),
    today.endOf("month"),
  ];
  const lastMonth = today.subtract(1, "month");
  const lastMonthRange = [
    lastMonth.startOf("month"),
    lastMonth.endOf("month"),
  ];
  const last7DaysRange = [
    today.subtract(7, "day"),
    today.subtract(1, "day"),
  ];
  const last30DaysRange = [
    today.subtract(30, "day"),
    today.subtract(1, "day"),
  ];

  return (
    <CommonSheet isOpen={isOpen} onClose={onClose}>
      <HStack className="justify-between items-center py-3 px-8">
        <Text className="text-primary-0 font-medium flex-1">
          Chọn khoảng thời gian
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
      <VStack>
        <MenuItem label="Hôm nay" onPress={() => onChange?.(formatDateRange([today, today], DATE_FORMAT))} value={formatDateVi(today)} />
        <MenuItem label="Hôm qua" onPress={() => onChange?.(formatDateRange(yesterdayRange, DATE_FORMAT))} value={formatDateVi(yesterdayRange[0])} />
        <MenuItem label="Tuần này" onPress={() => onChange?.(formatDateRange(thisWeekRange, DATE_FORMAT))} value={formatDateRange(thisWeekRange)} />
        <MenuItem label="Tuần trước" onPress={() => onChange?.(formatDateRange(lastWeekRange, DATE_FORMAT))} value={formatDateRange(lastWeekRange)} />
        <MenuItem label="Tháng này " onPress={() => onChange?.(formatDateRange(thisMonthRange, DATE_FORMAT))} value={formatDateRange(thisMonthRange)} />
        <MenuItem label="Tháng trước" onPress={() => onChange?.(formatDateRange(lastMonthRange, DATE_FORMAT))} value={formatDateRange(lastMonthRange)} />
        <MenuItem label="7 ngày gần đây" onPress={() => onChange?.(formatDateRange(last7DaysRange, DATE_FORMAT))} value={formatDateRange(last7DaysRange)} />
        <MenuItem label="30 ngày gần đây" onPress={() => onChange?.(formatDateRange(last30DaysRange, DATE_FORMAT))} value={formatDateRange(last30DaysRange)} />
        <MenuItem label="Thời gian tuỳ chọn" icon="next" onPress={() => setCustomRangeOpen(true)}/>
      </VStack>
      <CustomRange onChange={(startDate, endDate) => onChange?.(`${startDate} - ${endDate}`)} startDate={value?.split(' - ')?.[0]} endDate={value?.split(' - ')?.[1]} isOpen={isCustomRangeOpen} onClose={() => setCustomRangeOpen(false)}/>
    </CommonSheet>
  );
}

const formatDateRange = (range: Dayjs[], format?: string) => [formatDate(range[0].format(), {outputFormat: format || 'DD/MM'}), formatDate(range[1].format(), {outputFormat: format || 'DD/MM'})].join(' - ');

const MenuItem = (props: {onPress?: any, label: string; value?: string; icon?: string }) => {
  const { label, value, icon, onPress } = props;
  return (
    <ActionsheetItem onPress={onPress}>
      <HStack className="justify-between px-5 py-4">
        <ActionsheetItemText className="flex-1">{label}</ActionsheetItemText>
        {!!value?.length && (
          <ActionsheetItemText className="text-sm text-text-extra">
            {value}
          </ActionsheetItemText>
        )}
        {!!icon?.length && <SvgIcon name={icon} />}
      </HStack>
    </ActionsheetItem>
  );
};
