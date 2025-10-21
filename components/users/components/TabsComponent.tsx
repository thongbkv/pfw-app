import { Badge, BadgeText, HStack, VStack, Text } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { TouchableOpacity } from "react-native";
import { ReactTab } from "./ReactTab";
import { JobTab } from "./JobTab";
import { ReminderTab } from "./ReminderTab";
import { OpportunityTab } from "./OpportunityTab";
import { InfoTab } from "./InfoTab";
import { useEffect, useState } from "react";
import { BuildingTab } from "./BuildingTab";

export default function (props: {type: 'user'  | 'staff', item: any, triggerRefetch?: boolean}) {
  const { type, item } = props;
  const [activeTab, setActiveTab] = useState("tacDong");
  const TabComponent = TabComponents[activeTab];
  const [summaryCounts, setSummaryCounts] = useState({});

  console.log(summaryCounts);
  
  if (type === "user") {
    item.Manager = item.CreatedBy
  }

  const handleLoadDone = (data: any, type: string) => {
    setSummaryCounts((prev: any) => ({
      ...prev,
      [type]: data.Data.TotalRecords,
    }));
  };

  return (
    <VStack className="w-full max-w-[840px] mx-auto px-4 gap-6 py-6 bg-white">
      <Tabs activeTab={activeTab} onChangeTab={(tab) => setActiveTab(tab)}  summaryCounts={summaryCounts}/>
      {TabComponent && <TabComponent {...props} key={activeTab} onLoadDone={handleLoadDone} />}
    </VStack>
  );
}

const TabComponents: any = {
  tacDong: ReactTab,
  congViec: JobTab,
  nhacLich: ReminderTab,
  coHoi: OpportunityTab,
  thongTin: InfoTab,
  toaNha: BuildingTab,
};

const Tabs = (props: {
  activeTab: string;
  onChangeTab: (name: string) => void;
  summaryCounts: any;
}) => {
  const { onChangeTab, activeTab, summaryCounts } = props;
  return (
    <VStack className="flex-1 gap-2">
      <HStack className="justify-between gap-2">
        <TabItem
          name="Tác động"
          count={summaryCounts.tacDong}
          active={activeTab === "tacDong"}
          onPress={() => onChangeTab("tacDong")}
        />
        <TabItem
          name="Công việc"
          count={summaryCounts.congViec}
          active={activeTab === "congViec"}
          onPress={() => onChangeTab("congViec")}
        />
        <TabItem
          name="Nhắc lịch"
          count={summaryCounts.nhacLich}
          active={activeTab === "nhacLich"}
          onPress={() => onChangeTab("nhacLich")}
        />
      </HStack>
      <HStack className="justify-between gap-2">
        <TabItem
          name="Cơ hội"
          count={summaryCounts.coHoi}
          active={activeTab === "coHoi"}
          onPress={() => onChangeTab("coHoi")}
        />
        <TabItem
          name="Toà nhà"
          count={summaryCounts.toaNha}
          active={activeTab === "toaNha"}
          onPress={() => onChangeTab("toaNha")}
        />
        <TabItem
          name="Thông tin"
          active={activeTab === "thongTin"}
          onPress={() => onChangeTab("thongTin")}
        />
      </HStack>
    </VStack>
  );
};

const TabItem = (props: {
  name: string;
  count?: number;
  active: boolean;
  onPress: () => void;
}) => {
  const { active, onPress } = props;

  return (
    <TouchableOpacity className="flex-1" onPress={onPress}>
      <HStack
        className="rounded-lg border py-5 justify-center items-center gap-1"
        style={{
          borderColor: active
            ? Colors.default.primary
            : Colors.default.textExtra,
          backgroundColor: active ? "#E7EDEF" : "white",
        }}
      >
        <Text
          style={{
            color: active ? Colors.default.primary : Colors.default.textExtra,
          }}
          className="text-sm font-medium"
        >
          {props.name}
        </Text>
        {active && !!props.count && (
          <Badge
            className="self-end bg-red-600 rounded-full"
            variant="solid"
            style={{
              paddingTop: 1,
              paddingBottom: 1,
              paddingLeft: 5,
              paddingRight: 5,
              backgroundColor: active ? Colors.default.error : "#EF6A85",
            }}
          >
            <BadgeText className="text-white text-sm">{props.count}</BadgeText>
          </Badge>
        )}
      </HStack>
    </TouchableOpacity>
  );
};
