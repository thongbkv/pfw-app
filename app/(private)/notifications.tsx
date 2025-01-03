import CommonActionSheet from "@/components/CommonActionSheet";
import ContentContainer from "@/components/ContentContainer";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import EmptyList from "@/components/commons/EmptyList";
// import LoadMoreButton from "@/components/commons/LoadMoreButton";
import SafeContainer from "@/components/commons/SafeContainer";
import {
  VStack,
  HStack,
  SvgIcon,
  SvgIconButton,
  ButtonText,
  Button,
} from "@/components/ui";
import { useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { View, TouchableOpacity, SectionList, Animated } from "react-native";
import { Text } from "@/components/ui";
import { Colors } from "@/constants/Colors";

export type NotificationType =
  | "room"
  | "bill"
  | "water"
  | "renter"
  | "contract"
  | "deposit";

export type Notification = {
  isRead: boolean;
  icon?: string;
  content: string;
  humanTime: string;
  notiType: NotificationType;
};

export default function NotificationsScreen() {
  const empty = false;
  const hasMore = true;
  const [openSheet, setOpenSheet] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <SvgIconButton
          onPress={() => {
            setOpenSheet(true);
          }}
          name="threeDot"
          color={"white"}
        />
      ),
    });
  }, []);

  const onMarkRead = () => {
    setOpenSheet(false);
  };

  return (
    <SafeContainer>
      <ContentContainer
        className="px-0 pt-0 flex-1"
        scrollable={false}
        style={{ paddingBottom: 0 }}
      >
        {empty && <Empty />}

        {!empty && (
          <NotiList data={sampleData} footer={<Footer hasMore={hasMore} />} />
        )}
      </ContentContainer>

      <CommonActionSheet
        actionContent={"Đánh dấu tất cả đã đọc"}
        isOpen={openSheet}
        closeIconColor={Colors.default.primary}
        title={<Text className="font-medium text-primary-0">Bạn có 6 thông báo chưa đọc!</Text>}
        onClose={() => setOpenSheet(false)}
        onActionPress={onMarkRead}/>
    </SafeContainer>
  );
}

function Footer(props: { hasMore: boolean }) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View>
      {(props.hasMore || isLoading) && (
        <View className="px-7 py-3 justify-center">
          {props.hasMore && !isLoading && (
            <Button
              action="secondary"
              style={{
                boxShadow: "0px 2px 8px 0px #00597F4D"
              }}
              className="rounded-lg"
              onPress={() => {
                setIsLoading(true);
                setTimeout(() => {
                  setIsLoading(false);
                }, 5000);
              }}
            >
              <ButtonText>Xem thêm</ButtonText>
              <SvgIcon name="dropdown" color={'white'}/>
            </Button>
          )}

          {isLoading && <AnimatedLoading />}
        </View>
      )}
    </View>
  );
}

function NotiList(props: {
  footer: any;
  data: {
    title: string;
    data: Notification[];
  }[];
}) {
  return (
    <SectionList
      stickySectionHeadersEnabled={true}
      sections={props.data}
      keyExtractor={(item, index) => String(index)}
      ItemSeparatorComponent={({ highlighted }) => (
        <View className="w-full h-[1px] bg-disabled-bg" />
      )}
      ListFooterComponent={props.footer}
      renderItem={({ item, index, separators }) => {
        return (
          <TouchableOpacity key={index} className="w-full" onPress={() => {}}>
            <NotiItem item={item} active={false} />
          </TouchableOpacity>
        );
      }}
      renderSectionHeader={({ section: { title } }) => (
        <Text className="px-3 pt-4 pb-3 font-mon-semibold text-primary bg-white">
          {title}
        </Text>
      )}
    />
  );
}

function NotiItem(props: { item: Notification; active: boolean }) {
  const { item } = props;

  return (
    <HStack
      className="px-4 py-3 gap-3 w-full items-start"
      style={{
        backgroundColor: item.isRead ? "white" : "rgba(42, 198, 197, 0.08)",
      }}
    >
      <HStack className="items-center gap-3">
        <NotiStatus show={!item.isRead} />
        <NotiIcon type={item.notiType} />
      </HStack>

      <VStack className="gap-3 flex-1">
        <Text>{item.content}</Text>
        <Text className="text-xs text-text-extra">{item.humanTime}</Text>
      </VStack>
    </HStack>
  );
}

function NotiStatus(props: { show: boolean }) {
  return (
    <View
      className="w-2 h-2 rounded-full bg-[#F02D00]"
      style={{ opacity: props.show ? 1 : 0 }}
    />
  );
}

const iconMapping = {
  bill: "notiBill",
  contract: "notiContract",
  deposit: "notiDeposit",
  renter: "notiRenter",
  room: "notiRoom",
  water: "notiWater",
};

function NotiIcon(props: { type: NotificationType }) {
  return <SvgIcon name={iconMapping[props.type] ?? "notiRoom"} />;
}

function Empty() {
  return (
    <ContentContainer scrollable={false}>
      <EmptyList imageSrc={require("/assets/images/empty-notification.png")}>
        Bạn chưa có thông báo nào!
      </EmptyList>
    </ContentContainer>
  );
}

const todaySample: Notification[] = [
  {
    isRead: false,
    notiType: "room",
    content:
      "Ngày mai bạn có công việc Khảo sát phòng với người dùng Thu My - 0904683310 - Chủ đầu tư vào lúc 15:00",
    humanTime: "16:00",
  },
  {
    isRead: false,
    notiType: "bill",
    content:
      "Người dùng Thu My - 0904683310 - Chủ đầu tư còn 2 ngày nữa sẽ bị nhả ra hệ thống. Hãy vào tác động ngay nhé!",
    humanTime: "14:10",
  },
  {
    isRead: false,
    notiType: "bill",
    content:
      "Doanh số cá nhân của bạn đang có tỉ lệ đạt dưới 50% sau 02 tuần làm việc tháng 11/2024. Hãy cố gắng lên nhé!",
    humanTime: "08:10",
  },
  {
    isRead: false,
    notiType: "bill",
    content:
      "Lịch nghỉ Tết dương lịch của công ty vào ngày 01/01/2025",
    humanTime: "08:00",
  },
];

const thisWeekSample: Notification[] = [
  {
    isRead: false,
    notiType: "water",
    content:
      "Số phòng xuất bản của bạn đang có tỉ lệ đạt dưới 50% sau 03 tuần làm việc tháng 11/202. Hãy cố gắng lên nhé!",
    humanTime: "Hôm qua",
  },
  {
    isRead: false,
    notiType: "renter",
    content:
      "Ngày mai bạn có công việc Khảo sát phòng với người dùng Thu My - 0904683310 - Chủ đầu tư vào lúc 15:00",
    humanTime: "2 ngày trước",
  },
  {
    isRead: true,
    notiType: "contract",
    content:
      "Ngày 11/12/2024 nhóm của bạn có 70 phòng xuất bản mới, tỉ lệ đạt KPIs tháng hiện tại là 30%.",
    humanTime: "5 ngày trước",
  },
];

const allSample: Notification[] = [
  {
    isRead: true,
    notiType: "water",
    content:
      "Ngày 11/12/2024 bạn có 10 phòng xuất bản mới, tỉ lệ đạt KPIs tháng hiện tại là 30%.",
    humanTime: "19/12/2024",
  },
  {
    isRead: true,
    notiType: "renter",
    content:
      "Ngày 11/12/2024 doanh số cá nhân của bạn là 0 đồng, tỉ lệ đạt KPIs tháng hiện tại là 30%.",
    humanTime: "19/12/2024",
  },
  {
    isRead: true,
    notiType: "contract",
    content:
      "Ngày 11/12/2024 nhóm của bạn có 70 phòng xuất bản mới, tỉ lệ đạt KPIs tháng hiện tại là 30%.",
    humanTime: "19/12/2024",
  },
  {
    isRead: true,
    notiType: "deposit",
    content:
      "Ngày 11/12/2024 doanh số của nhóm bạn là 10.000.000 đồng, tỉ lệ đạt KPIs tháng hiện tại là 30%.",
    humanTime: "19/12/2024",
  },
  {
    isRead: true,
    notiType: "deposit",
    content:
      "Hệ thông tạm dừng hoạt động để nâng cấp từ 0h00 ngày 20/11/2024 đến 23:59 ngày 20/11/2024",
    humanTime: "19/12/2024",
  },
];

const sampleData = [
  {
    title: "Hôm nay",
    data: todaySample,
  },
  {
    title: "Tuần này",
    data: thisWeekSample,
  },
  {
    title: "Trước đó",
    data: allSample,
  },
];
