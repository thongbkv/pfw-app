import { Animated, TouchableOpacity, View } from "react-native";
import Container from "../commons/Container";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckIcon,
  CircleIcon,
  HStack,
  Radio,
  RadioGroup,
  RadioIcon,
  RadioIndicator,
  SvgIcon,
  VStack,
  Text,
  Grid,
  GridItem,
  Button,
  ButtonText,
  RadioLabel,
  Switch,
  CheckboxLabel,
  Box,
} from "../ui";
import FormCustom from "../FormCustom";
import { XDivider } from "../Divider";
import FormSelect from "../FormSearchableSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { groups, offices, staffs } from "@/api/sampleData";
import { Colors } from "@/constants/Colors";
import FormCheckbox from "../FormCheckbox";
import { createRef, useEffect, useMemo, useRef, useState } from "react";
import { formatDateVi, measurePageY } from "@/utils";
import { useHeaderHeight } from "@react-navigation/elements";
import CommonActionSheet from "../CommonActionSheet";
import CommonSheet from "../CommonSheet";
import FormDate from "../FormDate";
import dayjs, { Dayjs } from "dayjs";
import { DATE_FORMAT } from "@/constants/formats";
import isoWeek from "dayjs/plugin/isoWeek";
dayjs.extend(isoWeek);

const DateFilter = (props: {
  onLayout?: any;
  onPress?: any;
  date: any;
  compare: any;
}) => {
  const { date, compare } = props;

  return (
    <TouchableOpacity onPress={props.onPress}>
      <HStack
        onLayout={props.onLayout}
        className="p-3 rounded-xl border justify-between items-center"
      >
        <VStack>
          <Text className="text-sm">{date?.value || "--"}</Text>
          <Text className="text-text-extra text-xs">
            So sánh với: {compare?.value || "--"}
          </Text>
        </VStack>
        <SvgIcon name="calendar" color={Colors.default.primary} />
      </HStack>
    </TouchableOpacity>
  );
};

const StickyDateFilter = (props: {
  filterY: number;
  show: boolean;
  headerHeight?: number;
  stickyRef: React.MutableRefObject<any>;
  onPress?: any;
  date: any;
  compare: any;
}) => {
  const { show, filterY, onPress, date, compare } = props;
  const [headerHeight, setHeaderHeight] = useState(props.headerHeight ?? 0);

  const opacity = useRef(new Animated.Value(show ? 1 : 0)).current;
  const [internalShow, setInternalShow] = useState(show);
  const [showFilter, setShowFilter] = useState(false);
  const stickFilter = showFilter;

  const startShow = () => {
    setInternalShow(true);
    opacity.stopAnimation(() => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const [hiding, setHiding] = useState(false);
  const startHide = () => {
    setHiding(true);
    setInternalShow(false);
    opacity.stopAnimation(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setHiding(false);
      });
    });
  };

  const scrollOffsetRef = useRef<number>(0);

  const updateVisibility = () => {
    const scrollOffset = scrollOffsetRef.current;

    if (!show) {
      if (scrollOffset > 52) {
        if (!internalShow) startShow();
      } else {
        if (internalShow && !hiding) startHide();
      }
    }

    const shouldShowFilter =
      headerHeight > 0 &&
      scrollOffset > 0 &&
      scrollOffset > filterY - headerHeight - 24;

    if (shouldShowFilter !== showFilter) {
      setShowFilter(shouldShowFilter);
    }
  };

  props.stickyRef.current = {
    onScroll: (scrollOffset: number) => {
      scrollOffsetRef.current = scrollOffset;
      updateVisibility();
    },
  };

  useEffect(() => {
    if (props.headerHeight && props.headerHeight !== headerHeight) {
      setHeaderHeight(props.headerHeight);
    }
  }, [props.headerHeight]);

  useEffect(() => {
    updateVisibility();
  }, [headerHeight]);

  return (
    <Animated.View
      className={`${stickFilter ? "pb-3" : ""}`}
      style={{
        opacity,
        width: "100%",
        position: "absolute",
        marginTop: 0,
        zIndex: 100,
        backgroundColor: "white",
        boxShadow: "0px 2px 4px 0px #0000000D",
        overflow: "hidden",
        elevation: stickFilter ? 6 : 0,
      }}
    >
      <View className="p-3">
        <DateFilter date={date} compare={compare} onPress={onPress} />
      </View>
    </Animated.View>
  );
};

export default function Report() {
  const [dateFilterY, setDateFilterY] = useState(0);
  const headerHeight = useHeaderHeight();
  const [openSettingFields, setOpenSettingFields] = useState(false);
  const [openDateFilter, setOpenDateFilter] = useState(false);
  const stickyRef = createRef<any>();
  const [dateFilter, setDateFilter] = useState<{
    date: { value: string; type: string } | null | undefined;
    compare: { value: string; type: string } | null | undefined;
  }>({
    date: undefined,
    compare: undefined,
  });
  const [activeTabDateFilter, setActiveTabDateFilter] = useState("day");

  return (
    <SafeContainer>
      <StickyDateFilter
        date={dateFilter.date}
        compare={dateFilter.compare}
        onPress={() => setOpenDateFilter(true)}
        filterY={dateFilterY}
        show={false}
        stickyRef={stickyRef}
        headerHeight={headerHeight}
      />
      <ContentContainer
        onScroll={(event: any) => {
          const offset = event.nativeEvent.contentOffset;
          stickyRef.current.onScroll(offset.y);
        }}
      >
        <VStack className="gap-6">
          <Container className="flex-1">
            <View
              className="px-3 py-6 bg-white rounded-xl w-full"
              style={{
                boxShadow: "0px 16px 16px 0px #32324714",
              }}
            >
              <VStack className="gap-6">
                <VStack className="gap-3">
                  <VStack className="gap-2">
                    <Text className="text-sm">Thời gian</Text>
                    <DateFilter
                      date={dateFilter.date}
                      compare={dateFilter.compare}
                      onLayout={measurePageY.bind(null, setDateFilterY)}
                      onPress={() => setOpenDateFilter(true)}
                    />
                    <ReportDateRange
                      activeTab={activeTabDateFilter}
                      setActiveTab={setActiveTabDateFilter}
                      isOpen={openDateFilter}
                      dateFilter={dateFilter}
                      onDateFilterChanged={(val) => setDateFilter(val)}
                      onClose={() => setOpenDateFilter(false)}
                    />
                  </VStack>
                  <HStack className="gap-2">
                    <Checkbox value="">
                      <CheckboxIndicator>
                        <CheckboxIcon as={CheckIcon} />
                      </CheckboxIndicator>
                      <CheckboxLabel className="text-sm">
                        Xem theo ngày
                      </CheckboxLabel>
                    </Checkbox>
                  </HStack>
                </VStack>
                <XDivider />
                <RadioFieldWithSelect />
                <XDivider />
                <VStack className="gap-3">
                  <TouchableOpacity
                    onPress={() => setOpenSettingFields(!openSettingFields)}
                  >
                    <HStack className="justify-between">
                      <HStack className="gap-1">
                        <SvgIcon
                          name="advanceFilter"
                          color={Colors.default.primary}
                        />
                        <Text className="underline text-primary-0 font-medium">
                          Tuỳ chọn các trường báo cáo
                        </Text>
                      </HStack>
                      <SvgIcon
                        width={20}
                        height={20}
                        name={openSettingFields ? "up" : "dropdown"}
                        color={Colors.default.primary}
                      />
                    </HStack>
                  </TouchableOpacity>
                  {openSettingFields && (
                    <FormCheckbox
                      containerItemStyle={{
                        marginBottom: 12,
                      }}
                      selections={fields}
                    />
                  )}
                </VStack>
              </VStack>
            </View>
          </Container>
          <View className="w-full max-w-[840px] mx-auto px-4 gap-6 py-6 bg-white">
            <VStack className="gap-6">
              <SummaryBadges />
              <VStack className="rounded-xl border gap-3 p-3">
                <HStack className="justify-center items-center">
                  <Text className="flex-1 text-sm">Nhân viên</Text>
                  <Text className="flex-1 font-medium text-primary text-right">
                    Nguyễn Đức Anh - anhnd
                  </Text>
                </HStack>
                <HStack className="justify-center items-center">
                  <Text className="flex-1 text-sm">Vai trò</Text>
                  <Text className="flex-1 text-primary text-right">
                    Digman, Salesman
                  </Text>
                </HStack>
                <XDivider />

                {reportData.map((item, index) => (
                  <ReportLine key={index} {...item} />
                ))}
              </VStack>
              <VStack className="rounded-xl border gap-3 p-3">
                <HStack className="justify-center items-center">
                  <Text className="flex-1 text-sm">Nhóm</Text>
                  <Text className="flex-1 font-medium text-primary text-right">
                    Ngân Hà / Bình Thạnh
                  </Text>
                </HStack>
                <HStack className="justify-center items-center">
                  <Text className="flex-1 text-sm">Số nhân viên</Text>
                  <Text className="flex-1 text-primary text-right">8</Text>
                </HStack>
                <HStack className="justify-center items-center">
                  <Text className="flex-1 text-sm">Ngày</Text>
                  <Text className="flex-1 text-primary text-right">
                    01/01/2025
                  </Text>
                </HStack>
                <XDivider />

                {reportData2.map((item, index) => (
                  <ReportLine key={index} {...item} />
                ))}
              </VStack>
            </VStack>
          </View>
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const RadioFieldWithSelecteds = (props: {
  selecteds: any[];
  onRemove: (item: any) => void;
}) => {
  const { selecteds, onRemove } = props;

  return (
    <HStack className="flex-wrap gap-2">
      {selecteds.map((item, index) => (
        <Box
          key={index}
          className="bg-[#CCD6DA] flex-row items-center gap-1 py-1 px-2 rounded-lg"
        >
          <Text className="text-sm">{item.name}</Text>
          <TouchableOpacity onPress={() => onRemove(item)}>
            <SvgIcon name="close" />
          </TouchableOpacity>
        </Box>
      ))}
    </HStack>
  );
};

const RadioFieldWithSelect = () => {
  const [type, setType] = useState("staff");
  const [value, setValue] = useState<any[]>([]);

  const handleSelect = (selected: any) => {
    setValue([...value, selected]);
  };

  const handleRemove = (item: any) => {
    setValue(value.filter((sel) => sel.value !== item.value));
  };

  return (
    <RadioGroup
      value={type}
      onChange={(val) => {
        setType(val);
        setValue([]);
      }}
    >
      <VStack className="gap-3">
        <HStack className="flex-1 items-center gap-1">
          <Radio value="staff" className="w-[30%]">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
            <RadioLabel className="text-sm">Nhân viên</RadioLabel>
          </Radio>
          <VStack className="flex-1 gap-2">
            <FormSearchableSelect
              isDisabled={type !== "staff"}
              allwayShowIcon
              onChange={handleSelect}
              selections={staffs.map((user) => ({
                name: `${user.FullName} - ${user.UserName}`,
                value: user.UserName,
              }))}
              className="flex-1"
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              clearable
            />
            {type === "staff" && (
              <RadioFieldWithSelecteds
                selecteds={value}
                onRemove={handleRemove}
              />
            )}
          </VStack>
        </HStack>
        <HStack className="flex-1 items-center gap-1">
          <Radio value="group" className="w-[30%]">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
            <RadioLabel className="text-sm">Nhóm</RadioLabel>
          </Radio>
          <VStack className="flex-1 gap-2">
            <FormSearchableSelect
              isDisabled={type !== "group"}
              allwayShowIcon
              selections={groups.map((group) => ({
                name: group.name,
                value: group.id,
              }))}
              className="flex-1"
              placeholder="Tìm theo tên nhóm"
              clearable
              onChange={handleSelect}
            />
            {type === "group" && (
              <RadioFieldWithSelecteds
                selecteds={value}
                onRemove={handleRemove}
              />
            )}
          </VStack>
        </HStack>
        <HStack className="flex-1 items-center gap-1">
          <Radio value="office" className="w-[30%]">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
            <RadioLabel className="text-sm">Văn phòng</RadioLabel>
          </Radio>
          <VStack className="flex-1 gap-2">
            <FormSearchableSelect
              isDisabled={type !== "office"}
              allwayShowIcon
              // label="Văn phòng"
              selections={offices.map((office) => ({
                name: office.name,
                value: office.id,
              }))}
              className="flex-1"
              placeholder="Tìm theo tên văn phòng"
              onChange={handleSelect}
              clearable
            />
            {type === "office" && (
              <RadioFieldWithSelecteds
                selecteds={value}
                onRemove={handleRemove}
              />
            )}
          </VStack>
        </HStack>
      </VStack>
    </RadioGroup>
  );
};

const summaryList = [
  {
    text: (
      <HStack className="items-center gap-1">
        <Text className="text-xs">Doanh thu</Text>
        <SvgIcon width={14} height={14} name="info" variant="circleOutline" />
      </HStack>
    ),
    metric: "15.000.000đ",
    color: "#00597F",
    bgColor: "#CCD6DA",
    icon: "reportRev",
  },
  {
    text: (
      <HStack className="items-center gap-1">
        <Text className="text-xs">Thu nhập</Text>
        <SvgIcon width={14} height={14} name="info" variant="circleOutline" />
      </HStack>
    ),
    metric: "15.000.000đ",
    color: "#00597F",
    bgColor: "#CCD6DA",
    icon: "reportCom",
  },
  {
    text: "Cơ hội thành công",
    metric: "50",
    color: "#356DF1",
    bgColor: "#EBF5FF",
    icon: "reportOppSuccess",
  },
  {
    text: "Cơ hội",
    metric: "60",
    color: "#FF971A",
    bgColor: "#FFF7ED",
    icon: "reportOpp",
  },
  {
    text: "Nhân viên",
    metric: "2",
    color: "#2AC6C5",
    bgColor: "#CCD6DA4D",
    icon: "reportStaff",
  },
  {
    text: "Công việc",
    metric: "60",
    color: "#00597F",
    bgColor: "#CCD6DA4D",
    icon: "reportJob",
  },
  {
    text: "Phòng xuất bản",
    metric: "300",
    color: "#356DF1",
    bgColor: "#EBF5FF",
    icon: "reportRoomPublished",
  },
  {
    text: "Phòng đã đăng",
    metric: "500",
    color: "#356DF1",
    bgColor: "#EBF5FF",
    icon: "reportRoomPosted",
  },
  {
    text: "Tòa nhà xuất bản",
    metric: "5",
    color: "#00597F",
    bgColor: "#CCD6DA4D",
    icon: "reportBuildingPublished",
  },
  {
    text: "Tòa nhà đã đăng",
    metric: "5",
    color: "#00597F",
    bgColor: "#CCD6DA4D",
    icon: "reportBuildingPosted",
  },
  {
    text: "Khách thuê",
    metric: "50",
    color: "#2AC6C5",
    bgColor: "#CCD6DA4D",
    icon: "reportCustomer",
  },
  {
    text: "Chủ nhà",
    metric: "30",
    color: "#00597F",
    bgColor: "#CCD6DA4D",
    icon: "reportHost",
  },
  {
    text: "Chủ đầu tư",
    metric: "30",
    color: "#3CC081",
    bgColor: "#E8F8F4",
    icon: "reportOwner",
  },
  {
    text: "Quản lý tòa nhà",
    metric: "30",
    color: "#356DF1",
    bgColor: "#EBF5FF",
    icon: "reportManager",
  },
];

const SummaryBadges = () => {
  return (
    <Grid
      _extra={{
        className: "grid-cols-2 ",
      }}
      className="gap-2"
    >
      {summaryList.map((item, index) => (
        <GridItem
          key={index}
          _extra={{
            className: "ol-span-1",
          }}
        >
          <KpiBadge {...item} />
        </GridItem>
      ))}
    </Grid>
  );
};

const KpiBadge = (props: {
  text: any;
  metric: string;
  color: string;
  bgColor: string;
  icon: string;
}) => {
  const { text, metric, color, bgColor, icon } = props;

  return (
    <HStack
      className="py-3 pr-3 h-full w-full flex-1 rounded-lg"
      style={{
        backgroundColor: bgColor,
      }}
    >
      <VStack
        className="flex-1 gap-1 border-l-2 pl-3"
        style={{
          borderLeftColor: color,
        }}
      >
        <Text className="text-xs">{text}</Text>
        <Text className="font-medium" style={{ color }}>
          {metric}
        </Text>
      </VStack>
      <VStack
        className="rounded-xl items-center justify-center"
        style={{ backgroundColor: "#0000000D", aspectRatio: 1 }}
      >
        <View style={{ width: 32, height: 32 }}>
          <SvgIcon name={icon} width={"100%"} height={"100%"} />
        </View>
      </VStack>
    </HStack>
  );
};

const fields = [
  { name: "Doanh thu", value: "doanhThu" },
  { name: "Thu nhập", value: "thuNhap" },
  { name: "Số khách thuê", value: "soKhachThue" },
  { name: "Số cơ hội thành công", value: "soCoHoiThanhCong" },
  { name: "Số cơ hội", value: "soCoHoi" },
  { name: "Số công việc", value: "soCongViec" },
  { name: "Số phòng xuất bản", value: "soPhongXuatBan" },
  { name: "Số phòng đã đăng", value: "soPhongDaDang" },
  { name: "Số toà nhà xuất bản", value: "soToaNhaXuatBan" },
  { name: "Số toà nhà đã đăng", value: "soToaNhaDaDang" },
  { name: "Số chủ nhà", value: "soChuNha" },
  { name: "Số quản lý toà nhà", value: "soQuanLyToaNha" },
  { name: "Số chủ đầu tư", value: "soChuDauTu" },
];

const ReportLine = (props: {
  label: string;
  percent: number;
  value: string;
  direction: string;
}) => {
  return (
    <HStack>
      <Text className="w-2/5 text-sm">{props.label}</Text>
      <HStack className="w-1/5 items-center text-sm">
        {props.direction && (
          <SvgIcon
            color={props.direction === "increase" ? "#2AC6C5" : "#F02D00"}
            name={props.direction}
          />
        )}
        <Text
          className=""
          style={{
            color: props.direction === "increase" ? "#2AC6C5" : "#F02D00",
          }}
        >
          {props.percent}%
        </Text>
      </HStack>
      <Text className="w-2/5 text-right text-sm text-primary-0">
        {props.value}
      </Text>
    </HStack>
  );
};

const reportData = [
  {
    label: "Doanh thu",
    value: "35.000.000đ",
    percent: 10,
    direction: "increase",
    code: "doanhThu",
  },
  {
    label: "Thu nhập",
    value: "13.000.000đ",
    percent: 12,
    direction: "increase",
    code: "thuNhap",
  },
  {
    label: "Số khách thuê",
    value: "10",
    percent: 20,
    direction: "increase",
    code: "soKhachThue",
  },
  {
    label: "Số cơ hội thành công",
    value: "10",
    percent: 5,
    direction: "decrease",
    code: "soCoHoiThanhCong",
  },
  {
    label: "Số cơ hội",
    value: "18",
    percent: 10,
    direction: "increase",
    code: "soCoHoi",
  },
  {
    label: "Số công việc",
    value: "100",
    percent: 10,
    direction: "decrease",
    code: "soCongViec",
  },
  {
    label: "Số phòng xuất bản",
    value: "800",
    percent: 20,
    direction: "increase",
    code: "soPhongXuatBan",
  },
  {
    label: "Số phòng đã đăng",
    value: "1.102",
    percent: 15,
    direction: "decrease",
    code: "soPhongDaDang",
  },
  {
    label: "Số toà nhà xuất bản",
    value: "88",
    percent: 15,
    direction: "increase",
    code: "soToaNhaXuatBan",
  },
  {
    label: "Số toà nhà đã đăng",
    value: "99",
    percent: 35,
    direction: "increase",
    code: "soToaNhaDaDang",
  },
  {
    label: "Số chủ nhà",
    value: "20",
    percent: 10,
    direction: "increase",
    code: "soChuNha",
  },
  {
    label: "Số chủ đầu tư",
    value: "5",
    percent: 15,
    direction: "decrease",
    code: "soChuDauTu",
  },
  {
    label: "Số quản lý toà nhà",
    value: "5",
    percent: 15,
    direction: "decrease",
    code: "soQuanLyToaNha",
  },
];
const reportData2 = [
  {
    label: "Doanh thu",
    value: "150.000.000đ",
    percent: 10,
    direction: "increase",
    code: "doanhThu",
  },
  {
    label: "Số khách thuê",
    value: "100",
    percent: 20,
    direction: "increase",
    code: "soKhachThue",
  },
  {
    label: "Số cơ hội thành công",
    value: "100",
    percent: 5,
    direction: "decrease",
    code: "soCoHoiThanhCong",
  },
  {
    label: "Số cơ hội",
    value: "180",
    percent: 10,
    direction: "increase",
    code: "soCoHoi",
  },
  {
    label: "Số công việc",
    value: "1000",
    percent: 10,
    direction: "decrease",
    code: "soCongViec",
  },
];

type TabContentProps = {
  selectedTime: { value: string; type: string } | null | undefined;
  onSelectedTimeChange: (value: { value: string; type: string } | null) => void;
  selectedCompareTime: { value: string; type: string } | null;
  onSelectedCompareTimeChange: (
    value: { value: string; type: string } | null
  ) => void;
};

const ReportDateRange = (props: {
  activeTab: string;
  setActiveTab: any;
  isOpen: boolean;
  onClose: any;
  onDateFilterChanged: (value: any) => void;
  dateFilter: {
    date: { value: string; type: string } | null;
    compare: { value: string; type: string } | null | undefined;
  };
}) => {
  const {
    isOpen,
    onClose,
    dateFilter,
    onDateFilterChanged,
    activeTab: givenActiveTab,
    setActiveTab: onTabChange,
  } = props;
  const [activeTab, setActiveTab] = useState(givenActiveTab);
  const [selectedTime, setSelectedTime] = useState<{
    value: string;
    type: string;
  } | null | undefined>(dateFilter.date);
  const [selectedCompareTime, setSelectedCompareTime] = useState<{
    value: string;
    type: string;
  } | null | undefined>(dateFilter.compare);

  useEffect(() => {
    if (isOpen) {
      setSelectedTime(dateFilter.date);
      setSelectedCompareTime(dateFilter.compare);
      setActiveTab(givenActiveTab);
    }
  }, [isOpen]);

  const TabContent = DateRangeTabMap[activeTab];

  const handleSubmit = () => {
    onDateFilterChanged({ date: selectedTime, compare: selectedCompareTime });
    onTabChange(activeTab);
    onClose();
  };

  const handleChangeTab = (tab: string) => {
    setSelectedTime(undefined);
    setSelectedCompareTime(undefined);
    setActiveTab(tab);
  };

  return (
    <CommonSheet isOpen={isOpen} onClose={onClose} contentClassName="h-[70vh]">
      <VStack className="px-8 py-3 gap-3 w-full border-b border-primary-0">
        <HStack className="justify-between items-center">
          <Text className="text-primary font-medium">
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
        <HStack className="gap-2">
          <DateRangeTab
            active={activeTab === "day"}
            onPress={() => handleChangeTab("day")}
            label={"Ngày"}
          />
          <DateRangeTab
            active={activeTab === "week"}
            onPress={() => handleChangeTab("week")}
            label={"Tuần"}
          />
          <DateRangeTab
            active={activeTab === "month"}
            onPress={() => handleChangeTab("month")}
            label={"Tháng"}
          />
          <DateRangeTab
            active={activeTab === "custom"}
            onPress={() => handleChangeTab("custom")}
            label={"Tuỳ chọn"}
          />
        </HStack>
      </VStack>
      <TabContent
        selectedTime={selectedTime}
        onSelectedTimeChange={(value: { value: string; type: string }) =>
          setSelectedTime(value)
        }
        selectedCompareTime={selectedCompareTime}
        onSelectedCompareTimeChange={(value: { value: string; type: string }) =>
          setSelectedCompareTime(value)
        }
      />
      <Container
        className="px-8 pt-6"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <Button
          onPress={handleSubmit}
          disabled={!selectedTime}
          action={!selectedTime ? "disabled" : "primary"}
          className="mt-3"
        >
          <ButtonText>Lưu</ButtonText>
        </Button>
      </Container>
    </CommonSheet>
  );
};

const DayTab = (props: TabContentProps) => {
  const {
    onSelectedCompareTimeChange,
    onSelectedTimeChange,
    selectedCompareTime,
    selectedTime,
  } = props;
  const [isCompare, setIsCompare] = useState(!!selectedCompareTime);
  const today = dayjs();
  const [firstTime, setFirstTime] = useState<string | null>(
    selectedTime ? `${selectedTime.value} - ${selectedTime.type}` : null
  );
  const [secondTime, setSecondTime] = useState<string | undefined>(
    selectedCompareTime
      ? `${selectedCompareTime.value} - ${selectedCompareTime.type}`
      : undefined
  );

  const firstTimeObject = useMemo(() => {
    if (firstTime) {
      return dayjs(firstTime, DATE_FORMAT);
    }
  }, [firstTime]);

  const daySameWeekAgo = useMemo(() => {
    if (!firstTimeObject) return
    const currentWeek = firstTimeObject.isoWeek();
    return firstTimeObject
      .subtract(1, "year")
      .isoWeek(currentWeek)
      .isoWeekday(firstTimeObject.day());
  }, [firstTimeObject]);
  const sameDayLastYear = useMemo(() => {
    if (!firstTimeObject) return

    return firstTimeObject.subtract(1, "year");
  }, [firstTimeObject]);
  const sameDayLastWeek = useMemo(() => {
    if (!firstTimeObject) return

    return firstTimeObject.subtract(1, "week");
  }, [firstTimeObject]);

  useEffect(() => {
    if (selectedTime === undefined) {
      onSelectedTimeChange({
        value: today.subtract(1, "day").format(DATE_FORMAT),
        type: 'yesterday'
      })
    } else {
      setFirstTime(`${selectedTime?.value} - ${selectedTime?.type}`)
    }
  }, [selectedTime])

  const compareValues: any = {
    lastDay: firstTimeObject?.subtract(1, "day")?.format(DATE_FORMAT),
    sameDayWeekAgo: sameDayLastWeek?.format(DATE_FORMAT),
    sameDayYearAgo: sameDayLastYear?.format(DATE_FORMAT),
    sameDayWeekYearAgo: daySameWeekAgo?.format(
      DATE_FORMAT
    )
  }

  useEffect(() => {
    if (firstTimeObject) {
      if (selectedCompareTime === undefined) {
        onSelectedCompareTimeChange({
          value: firstTimeObject.subtract(1, "day").format(DATE_FORMAT),
          type: 'lastDay'
        })
      } else {
        if (selectedCompareTime?.type && selectedCompareTime?.value !== compareValues[selectedCompareTime.type]) {
          onSelectedCompareTimeChange({
            value: compareValues[selectedCompareTime.type],
            type: selectedCompareTime.type
          })
        } else {
          setIsCompare(!!selectedCompareTime);
          setSecondTime(`${selectedCompareTime?.value} - ${selectedCompareTime?.type}`)
        }
      }
    }

  }, [selectedCompareTime, firstTimeObject])


  // useEffect(() => {
  //   if (isCompare && firstTimeObject && !secondTime) {
  //     setSecondTime(firstTimeObject.subtract(1, "day").format(DATE_FORMAT));
  //   }
  // }, [isCompare, firstTimeObject]);

  return (
    <VStack className="pb-8">
      <RadioGroup
        value={firstTime}
        onChange={(isSelected) => {
          const [day, type] = isSelected.split(" - ");
          setFirstTime(isSelected);
          onSelectedTimeChange({ value: day, type });
        }}
      >
        <VStack>
          <DateRangeRadio
            label="Hôm qua"
            value={`${today
              .subtract(1, "day")
              .format(DATE_FORMAT)} - yesterday`}
            textValue={formatDateVi(today.subtract(1, "day"))}
          />
          <DateRangeRadio
            label="Hôm nay"
            value={`${today.format(DATE_FORMAT)} - today`}
            textValue={formatDateVi(today)}
          />
        </VStack>
      </RadioGroup>
      <HStack className="py-3 gap-3 w-full px-8 justify-between items-center">
        <Text className="font-medium text-primary-0">So sánh</Text>
        <Switch
          size="sm"
          value={isCompare}
          onValueChange={(value) => {
            setIsCompare(value);
            setSecondTime(undefined);
            onSelectedCompareTimeChange(null);
          }}
          isDisabled={!firstTime}
          trackColor={{ false: "#F0F0F1", true: "#356DF1" }}
          thumbColor={"white"}
          // activeThumbColor={'white'}
          // ios_backgroundColor={colors.neutral[300]}
        />
      </HStack>
      {isCompare && (
        <RadioGroup
          value={secondTime}
          onChange={(isSelected) => {
            const [day, type] = isSelected.split(" - ");
            setSecondTime(isSelected);
            onSelectedCompareTimeChange({ value: day, type });
          }}
        >
          <VStack>
            {firstTimeObject && <DateRangeRadio
              label="Ngày liền trước"
              value={`${compareValues.lastDay} - lastDay`}
              textValue={formatDateVi(firstTimeObject.subtract(1, "day"))}
            />}
            {sameDayLastWeek && <DateRangeRadio
              label="Cùng ngày tuần trước"
              value={`${compareValues.sameDayWeekAgo} - sameDayWeekAgo`}
              textValue={formatDateVi(sameDayLastWeek)}
            />}
            {sameDayLastYear && <DateRangeRadio
              label="Cùng ngày năm trước"
              value={`${compareValues.sameDayYearAgo} - sameDayYearAgo`}
              textValue={formatDateVi(sameDayLastYear, { showYear: true })}
            />}
            {daySameWeekAgo && <DateRangeRadio
              label="Cùng ngày của tuần năm trước"
              value={`${compareValues.sameDayWeekYearAgo} - sameDayWeekYearAgo`}
              textValue={formatDateVi(daySameWeekAgo, { showYear: true })}
            />}
          </VStack>
        </RadioGroup>
      )}
    </VStack>
  );
};

const WeekTab = (props: TabContentProps) => {
  const {
    onSelectedCompareTimeChange,
    onSelectedTimeChange,
    selectedCompareTime,
    selectedTime,
  } = props;

  const [isCompare, setIsCompare] = useState(!!selectedCompareTime);
  const today = useMemo(() => dayjs(), []);

  const sevenDaysAgo = useMemo(() => {
    const endDay = today.subtract(1, "day");
    const startDay = endDay.subtract(6, "days");
    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - last7Days`,
    };
  }, [today]);

  const [firstTime, setFirstTime] = useState<string | null>(
    selectedTime ? `${selectedTime?.value} - ${selectedTime?.type}` : null
  );
  const [secondTime, setSecondTime] = useState<string | undefined>(
    selectedCompareTime
      ? `${selectedCompareTime?.value} - ${selectedCompareTime?.type}`
      : undefined
  );

  const thisWeek = useMemo(() => {
    const startDay = today.startOf("isoWeek");
    const endDay = today.endOf("isoWeek");
    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - thisWeek`,
    };
  }, [today]);

  const lastWeek = useMemo(() => {
    const startDay = today.subtract(1, "week").startOf("isoWeek");
    const endDay = startDay.endOf("isoWeek");
    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - lastWeek`,
    };
  }, [today]);

  const sameCycleAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endDay = startFirstTimeObject.subtract(1, "day");
    const startDay = endDay.subtract(6, "days");

    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - cycleAgo`,
      type: 'cycleAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`
    };
  }, [firstTime]);

  const fourWeekAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    const startDay = startFirstTimeObject.subtract(4, "weeks");
    const endDay = endFirstTimeObject.subtract(4, "weeks");

    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - fourWeekAgo`,
      type: 'fourWeekAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`
    };
  }, [firstTime]);

  const sameCycleYearAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime, type] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    if (type === "last7Days") {
      const startDay = startFirstTimeObject.subtract(1, "year");
      const endDay = endFirstTimeObject.subtract(1, "year");

      return {
        textValue: `${startDay.format("DD/MM/YYYY")} - ${endDay.format(
          "DD/MM/YYYY"
        )}`,
        value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )} - cycleYearAgo`,
        type: 'cycleYearAgo',
        dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )}`
      };
    } else {
      const currentWeekNumber = startFirstTimeObject.isoWeek();
      const week = startFirstTimeObject
        .subtract(1, "year")
        .isoWeek(currentWeekNumber);
      const startDay = week.startOf("isoWeek");
      const endDay = week.endOf("isoWeek");

      return {
        textValue: `${startDay.format("DD/MM/YYYY")} - ${endDay.format(
          "DD/MM/YYYY"
        )}`,
        value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )} - cycleYearAgo`,
        type: 'cycleYearAgo',
        dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )}`
      };
    }
  }, [firstTime]);

  const fiftyTwoWeekAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    const startDay = startFirstTimeObject.subtract(52, "weeks");
    const endDay = endFirstTimeObject.subtract(52, "weeks");

    return {
      textValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - fiftyTwoWeekAgo`,
      type: 'fiftyTwoWeekAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`
    };
  }, [firstTime]);

  const compareValues: any = {
    [sameCycleAgo.type]: sameCycleAgo.dayValue,
    [fourWeekAgo.type]: fourWeekAgo.dayValue,
    [sameCycleYearAgo.type]: sameCycleYearAgo.dayValue,
    [fiftyTwoWeekAgo.type]: fiftyTwoWeekAgo.dayValue,
  }

  useEffect(() => {
    if (selectedTime === undefined) {
      const [startTime, endTime, type] = sevenDaysAgo.value.split(" - ");
      onSelectedTimeChange({
        value: `${startTime} - ${endTime}`,
        type
      })
      setFirstTime(sevenDaysAgo.value);
    }
  }, [selectedTime])

  useEffect(() => {
    if (selectedCompareTime === undefined) {
      if (sameCycleAgo.value !== '--') {
        const [startTime, endTime, type] = sameCycleAgo.value.split(" - ");
        onSelectedCompareTimeChange({
          value: `${startTime} - ${endTime}`,
          type
        })
      }
    } else {
      if (selectedCompareTime?.type && compareValues[selectedCompareTime.type] && selectedCompareTime.value !== compareValues[selectedCompareTime.type]) {
        onSelectedCompareTimeChange({
          value: compareValues[selectedCompareTime.type],
          type: selectedCompareTime?.type
        })
      }
      setIsCompare(!!selectedCompareTime);
      setSecondTime(`${selectedCompareTime?.value} - ${selectedCompareTime?.type}`)
    }
  }, [selectedCompareTime, sameCycleAgo])

  // useEffect(() => {
  //   if (!secondTime) setSecondTime(sameCycleAgo.value);
  // }, [firstTime, isCompare]);

  return (
    <VStack className="pb-8">
      <RadioGroup
        value={firstTime}
        onChange={(isSelected) => {
          const [startTime, endTime, type] = isSelected.split(" - ");
          setFirstTime(isSelected);
          onSelectedTimeChange({ value: `${startTime} - ${endTime}`, type });
        }}
      >
        <VStack>
          <DateRangeRadio
            label="7 ngày trước"
            textValue={sevenDaysAgo.textValue}
            value={sevenDaysAgo.value}
          />
          <DateRangeRadio
            label="Tuần này"
            value={thisWeek.value}
            textValue={thisWeek.textValue}
          />
          <DateRangeRadio
            label="Tuần trước"
            value={lastWeek.value}
            textValue={lastWeek.textValue}
          />
        </VStack>
      </RadioGroup>
      <HStack className="py-3 gap-3 w-full px-8 justify-between items-center">
        <Text className="font-medium text-primary-0">So sánh</Text>
        <Switch
          size="sm"
          value={isCompare}
          onValueChange={(value) => {
            setIsCompare(value);
            setSecondTime(undefined);
            onSelectedCompareTimeChange(null);
          }}
          isDisabled={!firstTime}
          trackColor={{ false: "#F0F0F1", true: "#356DF1" }}
          thumbColor={"white"}
          // activeThumbColor={'white'}
          // ios_backgroundColor={colors.neutral[300]}
        />
      </HStack>
      {isCompare && (
        <RadioGroup
          value={secondTime}
          onChange={(isSelected) => {
            const [startTime, endTime, type] = isSelected.split(" - ");
            setSecondTime(isSelected);
            onSelectedCompareTimeChange({
              value: `${startTime} - ${endTime}`,
              type,
            });
          }}
        >
          <VStack>
            <DateRangeRadio
              label="Cùng kỳ liền trước"
              value={sameCycleAgo.value}
              textValue={sameCycleAgo.textValue}
            />
            <DateRangeRadio
              label="4 tuần trước"
              value={fourWeekAgo.value}
              textValue={fourWeekAgo.textValue}
            />
            <DateRangeRadio
              label="Cùng kỳ năm trước"
              value={sameCycleYearAgo.value}
              textValue={sameCycleYearAgo.textValue}
            />
            <DateRangeRadio
              label="52 tuần trước"
              value={fiftyTwoWeekAgo.value}
              textValue={fiftyTwoWeekAgo.textValue}
            />
          </VStack>
        </RadioGroup>
      )}
    </VStack>
  );
};

const MonthTab = (props: TabContentProps) => {
  const {
    onSelectedCompareTimeChange,
    onSelectedTimeChange,
    selectedCompareTime,
    selectedTime,
  } = props;
  const [isCompare, setIsCompare] = useState(!!selectedCompareTime);
  const today = useMemo(() => dayjs(), []);

  const thirtyDaysAgo = useMemo(() => {
    const endDay = today.subtract(1, "day");
    const startDay = endDay.subtract(29, "days");
    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - last30Days`,
    };
  }, [today]);

  const [firstTime, setFirstTime] = useState<string | null>(
    selectedTime ? `${selectedTime?.value} - ${selectedTime?.type}` : null
  );
  const [secondTime, setSecondTime] = useState<string | undefined>(
    selectedCompareTime
      ? `${selectedCompareTime?.value} - ${selectedCompareTime?.type}`
      : undefined
  );

  const thisMonth = useMemo(() => {
    const startDay = today.startOf("month");
    const endDay = today.endOf("month");
    return {
      textValue: `Tháng ${startDay.month() + 1}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - thisMonth`,
    };
  }, [today]);

  const lastMonth = useMemo(() => {
    const startDay = today.subtract(1, "month").startOf("month");
    const endDay = startDay.endOf("month");
    return {
      textValue: `Tháng ${startDay.month() + 1}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - lastMonth`,
    };
  }, [today]);

  const sameCycleAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--'
      };
    const [startFirstTime, endFirstTime, type] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    let endDay: Dayjs;
    let startDay: Dayjs;
    if (type === "last30Days") {
      endDay = startFirstTimeObject.subtract(1, "day");
      startDay = endDay.subtract(29, "days");
    } else {
      startDay = startFirstTimeObject.subtract(1, "month");
      endDay = startDay.endOf("month");
    }

    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - cycleAgo`,
      type: 'cycleAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`,
    };
  }, [firstTime]);

  const fourWeekAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    const startDay = startFirstTimeObject.subtract(4, "weeks");
    const endDay = endFirstTimeObject.subtract(4, "weeks");

    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - fourWeekAgo`,
      type: 'fourWeekAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`,
    };
  }, [firstTime]);

  const sameCycleYearAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--'
      };
    const [startFirstTime, endFirstTime, type] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    if (type === "last30Days") {
      const startDay = startFirstTimeObject.subtract(1, "year");
      const endDay = endFirstTimeObject.subtract(1, "year");

      return {
        textValue: `${startDay.format("DD/MM/YYYY")} - ${endDay.format(
          "DD/MM/YYYY"
        )}`,
        value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )} - cycleYearAgo`,
        type: 'cycleYearAgo',
        dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )}`,
      };
    } else {
      const currentMonthNumber = startFirstTimeObject.month();
      const month = startFirstTimeObject
        .subtract(1, "year")
        .month(currentMonthNumber);
      const startDay = month.startOf("month");
      const endDay = month.endOf("month");

      return {
        textValue: `${startDay.format("DD/MM/YYYY")} - ${endDay.format(
          "DD/MM/YYYY"
        )}`,
        value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )} - cycleYearAgo`,
        type: 'cycleYearAgo',
        dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
          DATE_FORMAT
        )}`,
      };
    }
  }, [firstTime]);

  const fiftyTwoWeekAgo = useMemo(() => {
    if (!firstTime)
      return {
        textValue: `--`,
        value: `--`,
        type: '--',
      };
    const [startFirstTime, endFirstTime] = firstTime.split(" - ");
    const startFirstTimeObject = dayjs(startFirstTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endFirstTime, DATE_FORMAT);
    const startDay = startFirstTimeObject.subtract(52, "weeks");
    const endDay = endFirstTimeObject.subtract(52, "weeks");

    return {
      textValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - fiftyTwoWeekAgo`,
      type: 'fiftyTwoWeekAgo',
        dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`,
    };
  }, [firstTime]);

  const compareValues: any = {
    [sameCycleAgo.type]: sameCycleAgo.dayValue,
    [fourWeekAgo.type]: fourWeekAgo.dayValue,
    [sameCycleYearAgo.type]: sameCycleYearAgo.dayValue,
    [fiftyTwoWeekAgo.type]: fiftyTwoWeekAgo.dayValue
  }

  useEffect(() => {
    if (selectedTime === undefined) {
      const [startTime, endTime, type] = thirtyDaysAgo.value.split(" - ");
      onSelectedTimeChange({
        value: `${startTime} - ${endTime}`,
        type
      })
      setFirstTime(thirtyDaysAgo.value);
    }
  }, [selectedTime])

  useEffect(() => {
    if (selectedCompareTime === undefined) {
      if (sameCycleAgo.value !== '--') {
        const [startTime, endTime, type] = sameCycleAgo.value.split(" - ");
        onSelectedCompareTimeChange({
          value: `${startTime} - ${endTime}`,
          type
        })
      }
    } else {
      if (selectedCompareTime?.type && compareValues[selectedCompareTime.type] && selectedCompareTime.value !== compareValues[selectedCompareTime.type]) {
        onSelectedCompareTimeChange({
          value: compareValues[selectedCompareTime.type],
          type: selectedCompareTime?.type
        })
      }
      setIsCompare(!!selectedCompareTime);
      setSecondTime(`${selectedCompareTime?.value} - ${selectedCompareTime?.type}`)
    }
  }, [selectedCompareTime, sameCycleAgo])

  useEffect(() => {
    if (!secondTime) setSecondTime(sameCycleAgo.value);
  }, [firstTime, isCompare]);

  return (
    <VStack className="pb-8">
      <RadioGroup
        value={firstTime}
        onChange={(isSelected) => {
          const [startTime, endTime, type] = isSelected.split(" - ");
          setFirstTime(isSelected);
          onSelectedTimeChange({ value: `${startTime} - ${endTime}`, type });
        }}
      >
        <VStack>
          <DateRangeRadio
            label="30 ngày trước"
            textValue={thirtyDaysAgo.textValue}
            value={thirtyDaysAgo.value}
          />
          <DateRangeRadio
            label="Tháng này"
            textValue={thisMonth.textValue}
            value={thisMonth.value}
          />
          <DateRangeRadio
            label="Tháng trước"
            textValue={lastMonth.textValue}
            value={lastMonth.value}
          />
        </VStack>
      </RadioGroup>
      <HStack className="py-3 gap-3 w-full px-8 justify-between items-center">
        <Text className="font-medium text-primary-0">So sánh</Text>
        <Switch
          size="sm"
          value={isCompare}
          onValueChange={(value) => {
            setIsCompare(value);
            setSecondTime(undefined);
            onSelectedCompareTimeChange(null);
          }}
          isDisabled={!firstTime}
          trackColor={{ false: "#F0F0F1", true: "#356DF1" }}
          thumbColor={"white"}
          // activeThumbColor={'white'}
          // ios_backgroundColor={colors.neutral[300]}
        />
      </HStack>
      {isCompare && (
        <RadioGroup
          value={secondTime}
          onChange={(isSelected) => {
            const [startTime, endTime, type] = isSelected.split(" - ");
            setSecondTime(isSelected);
            onSelectedCompareTimeChange({
              value: `${startTime} - ${endTime}`,
              type,
            });
          }}
        >
          <VStack>
            <DateRangeRadio
              label="Cùng kỳ liền trước"
              textValue={sameCycleAgo.textValue}
              value={sameCycleAgo.value}
            />
            <DateRangeRadio
              label="4 tuần trước"
              textValue={fourWeekAgo.textValue}
              value={fourWeekAgo.value}
            />
            <DateRangeRadio
              label="Cùng kỳ năm trước"
              textValue={sameCycleYearAgo.textValue}
              value={sameCycleYearAgo.value}
            />
            <DateRangeRadio
              label="52 tuần trước"
              textValue={fiftyTwoWeekAgo.textValue}
              value={fiftyTwoWeekAgo.value}
            />
          </VStack>
        </RadioGroup>
      )}
    </VStack>
  );
};

const customFormatDate = (value: string | Dayjs) => {
  const date = typeof value === "string" ? dayjs(value, DATE_FORMAT) : value;
  const dayOfWeek = date.day() + 1;
  const dateString = date.format("DD/MM/YYYY");
  let dayOfWeekString = "Thứ ";

  switch (dayOfWeek) {
    case 1:
      dayOfWeekString = "Chủ nhật";
      break;

    default:
      dayOfWeekString += dayOfWeek;
      break;
  }

  return `${dayOfWeekString}, ${dateString}`;
};

const CustomTab = (props: TabContentProps) => {
  const {
    selectedTime,
    onSelectedCompareTimeChange,
    selectedCompareTime,
    onSelectedTimeChange,
  } = props;
  const [isCompare, setIsCompare] = useState(!!selectedCompareTime);
  const [startTime, setStartTime] = useState<string | null | undefined>(
    selectedTime?.value?.split(" - ")?.[0]
  );
  const [endTime, setEndTime] = useState<string | null | undefined>(
    selectedTime?.value?.split(" - ")?.[1]
  );
  const [secondTime, setSecondTime] = useState<string | undefined>(
    [selectedCompareTime?.value, selectedCompareTime?.type].join(" - ")
  );

  const sameCycleAgo = useMemo(() => {
    if (!startTime || !endTime) return {
      textValue: '--',
      value: '--',
      type: '--',
    };

    const startFirstTimeObject = dayjs(startTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endTime, DATE_FORMAT);
    const diffDays = endFirstTimeObject.diff(startFirstTimeObject, "days");
    const endDay = startFirstTimeObject.subtract(1, "day");
    const startDay = endDay.subtract(diffDays, "days");

    return {
      textValue: `${startDay.format("DD/MM")} - ${endDay.format("DD/MM")}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - cycleAgo`,
      type: 'cycleAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`
    };
  }, [startTime, endTime]);

  const sameCycleYearAgo = useMemo(() => {
    if (!startTime || !endTime) return {
      textValue: '--',
      value: '--',
      type: '--',
    };

    const startFirstTimeObject = dayjs(startTime, DATE_FORMAT);
    const endFirstTimeObject = dayjs(endTime, DATE_FORMAT);
    const startDay = startFirstTimeObject.subtract(1, "year");
    const endDay = endFirstTimeObject.subtract(1, "year");

    return {
      textValue: `${startDay.format("DD/MM/YYYY")} - ${endDay.format(
        "DD/MM/YYYY"
      )}`,
      value: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )} - cycleYearAgo`,
      type: 'cycleYearAgo',
      dayValue: `${startDay.format(DATE_FORMAT)} - ${endDay.format(
        DATE_FORMAT
      )}`
    };
  }, [startTime, endTime]);

  const compareValues: any = {
    [sameCycleAgo.type]: sameCycleAgo?.dayValue,
    [sameCycleYearAgo.type]: sameCycleYearAgo.dayValue,
  }

  useEffect(() => {
    if (selectedCompareTime === undefined) {
      if (sameCycleAgo.value !== '--') {
        const [startTime, endTime, type] = sameCycleAgo.value.split(" - ");
        onSelectedCompareTimeChange({
          value: `${startTime} - ${endTime}`,
          type
        })
      }
    } else {
      if (selectedCompareTime?.type && compareValues[selectedCompareTime.type] && selectedCompareTime.value !== compareValues[selectedCompareTime.type]) {
        onSelectedCompareTimeChange({
          value: compareValues[selectedCompareTime.type],
          type: selectedCompareTime?.type
        })
      }
      setIsCompare(!!selectedCompareTime);
      setSecondTime(`${selectedCompareTime?.value} - ${selectedCompareTime?.type}`)
    }
  }, [selectedCompareTime, sameCycleAgo])

  return (
    <VStack className="pb-8">
      <VStack className="gap-8 py-3 px-8">
        <FormDate
          displayFormat={customFormatDate}
          value={startTime}
          onChange={(day) => {
            setStartTime(day);
            if (endTime)
              onSelectedTimeChange({
                value: `${day} - ${endTime}`,
                type: "custom",
              });
          }}
          type="date"
          uninline
          label="Ngày bắt đầu"
        />
        <FormDate
          displayFormat={customFormatDate}
          value={endTime}
          onChange={(day) => {
            setEndTime(day);
            if (startTime)
              onSelectedTimeChange({
                value: `${startTime} - ${day}`,
                type: "custom",
              });
          }}
          type="date"
          uninline
          label="Ngày kết thúc"
        />
      </VStack>
      <HStack className="py-3 gap-3 w-full px-8 justify-between items-center">
        <Text className="font-medium text-primary-0">So sánh</Text>
        <Switch
          size="sm"
          value={isCompare}
          onValueChange={(value) => {
            setIsCompare(value);
            setSecondTime(undefined);
            onSelectedCompareTimeChange(null);
          }}
          isDisabled={!startTime || !endTime}
          trackColor={{ false: "#F0F0F1", true: "#356DF1" }}
          thumbColor={"white"}
        />
      </HStack>
      {isCompare && (
        <RadioGroup
          value={secondTime}
          onChange={(isSelected) => {
            const [beginTime, endTime, type] = isSelected.split(" - ");
            setSecondTime(isSelected);
            onSelectedCompareTimeChange({
              value: `${beginTime} - ${endTime}`,
              type,
            });
          }}
        >
          <VStack>
            <DateRangeRadio
              isDisabled={!sameCycleAgo}
              label="Cùng kỳ liền trước"
              textValue={sameCycleAgo ? sameCycleAgo.textValue : "--"}
              value={sameCycleAgo?.value || "cycleNull"}
            />
            <DateRangeRadio
              label="Cùng kỳ năm trước"
              isDisabled={!sameCycleYearAgo}
              textValue={sameCycleYearAgo ? sameCycleYearAgo.textValue : "--"}
              value={sameCycleYearAgo?.value || "cycleNull"}
            />
          </VStack>
        </RadioGroup>
      )}
    </VStack>
  );
};
const DateRangeTab = (props: {
  active: boolean;
  label: string;
  onPress: any;
}) => {
  const { active, label, onPress } = props;
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        borderColor: active ? "#00597F" : "#96969E",
        backgroundColor: active ? "#E7EDEF" : "white",
      }}
      className="border rounded-lg py-3 flex-1"
    >
      <Text
        className="text-center"
        style={{ color: active ? "#00597F" : "#96969E" }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const DateRangeRadio = (props: {
  isDisabled?: boolean;
  label: string;
  value: string;
  textValue?: string;
}) => {
  const { label, value, textValue, isDisabled } = props;

  return (
    <Radio
      value={value}
      size="md"
      className="py-4 px-8 data-[checked=true]:bg-[#E7EDEF]"
      isInvalid={false}
      isDisabled={isDisabled}
    >
      <HStack className="justify-between">
        <HStack className="w-1/2 gap-2 items-center">
          <RadioIndicator>
            <RadioIcon as={CircleIcon} />
          </RadioIndicator>
          <RadioLabel className="text-base">{label}</RadioLabel>
        </HStack>
        <RadioLabel className="flex-1 text-base text-right">
          {textValue ?? value}
        </RadioLabel>
      </HStack>
    </Radio>
  );
};
const DateRangeTabMap: any = {
  day: DayTab,
  week: WeekTab,
  month: MonthTab,
  custom: CustomTab,
};
