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
} from "../ui";
import FormCustom from "../FormCustom";
import { XDivider } from "../Divider";
import FormSelect from "../FormSearchableSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { groups, offices, staffs } from "@/api/sampleData";
import { Colors } from "@/constants/Colors";
import FormCheckbox from "../FormCheckbox";
import { createRef, useEffect, useRef, useState } from "react";
import { measurePageY } from "@/utils";
import { useHeaderHeight } from "@react-navigation/elements";

const DateFilter = (props: { onLayout?: any }) => {
  return (
    <HStack
      onLayout={props.onLayout}
      className="p-3 rounded-xl border justify-between items-center"
    >
      <VStack>
        <Text className="text-sm">01/11/2024 - 30/11/2024</Text>
        <Text className="text-text-extra text-xs">
          So sánh với: 01/10/2024 - 31/10/2024
        </Text>
      </VStack>
      <SvgIcon name="calendar" color={Colors.default.primary} />
    </HStack>
  );
};

const StickyDateFilter = (props: {
  filterY: number;
  show: boolean;
  headerHeight?: number;
  stickyRef: React.MutableRefObject<any>;
}) => {
  const { show, filterY } = props;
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
        <DateFilter />
      </View>
    </Animated.View>
  );
};

export default function Report() {
  const [dateFilterY, setDateFilterY] = useState(0);
  const headerHeight = useHeaderHeight();
  const [openSettingFields, setOpenSettingFields] = useState(false);
  const stickyRef = createRef<any>();

  return (
    <SafeContainer>
      <StickyDateFilter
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
                      onLayout={measurePageY.bind(null, setDateFilterY)}
                    />
                  </VStack>
                  <FormCustom label="Gửi khách thuê">
                    <Checkbox value="">
                      <CheckboxIndicator>
                        <CheckboxIcon as={CheckIcon} />
                      </CheckboxIndicator>
                    </Checkbox>
                  </FormCustom>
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

const RadioFieldWithSelect = () => {
  return (
    <RadioGroup>
      <VStack className="gap-3">
        <HStack className="flex-1 items-center gap-1">
          <Radio value="staff">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
          </Radio>
          <FormSearchableSelect
            label="Nhân viên"
            selections={staffs.map((user) => ({
              name: `${user.FullName} - ${user.UserName}`,
              value: user.UserName,
            }))}
            className="flex-1"
            placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
            clearable
          />
        </HStack>
        <HStack className="flex-1 items-center gap-1">
          <Radio value="group">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
          </Radio>
          <FormSearchableSelect
            label="Nhóm"
            selections={groups.map((group) => ({
              name: group.name,
              value: group.id,
            }))}
            className="flex-1"
            placeholder="Tìm theo tên nhóm"
            clearable
          />
        </HStack>
        <HStack className="flex-1 items-center gap-1">
          <Radio value="office">
            <RadioIndicator>
              <RadioIcon as={CircleIcon} />
            </RadioIndicator>
          </Radio>
          <FormSearchableSelect
            label="Văn phòng"
            selections={offices.map((office) => ({
              name: office.name,
              value: office.id,
            }))}
            className="flex-1"
            placeholder="Tìm theo tên văn phòng"
            clearable
          />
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
