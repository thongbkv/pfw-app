import { TouchableOpacity, View } from "react-native";
import { HStack, VStack, Text, SvgIcon, Input } from "../ui";
import { useState } from "react";
import DropdownSelect from "../commons/DropdownSelect";
import { currencyFormat } from "@/utils";
import { Href, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import LoadingScreen from "../commons/LoadingScreen";
import { RoomStatus } from "@/constants/room";
import CustomTouchableOpacity from "../CustomTouchableOpacity";


export function RoomItem(props: any) {
  const { data, onOpenMenu } = props;
  const status = (RoomStatus as any)[data.status];
  const statusSelection = status ? {
    name: data.statusStr || status.name,
    value: status.id,
    color: status.color,
  } : null
  const [showMenu, setShowMenu] = useState(false);
  const [showTransitionMenu, setShowTransitionMenu] = useState<any>();
  const router = useRouter();
  const { show: showToast } = useToast();
  const [loading, setLoading] = useState(false);


  const onChangeState = async (selected: any) => {

  };

  const handleTitleClick = () => {
    router.push({ pathname: "/detail-room", params: { id: data.id } });
  }

  return (
    <View
      className="overflow-hidden"
      style={{
        flex: 1,
        borderWidth: 1.5,
        borderRadius: 12,
        borderColor: status?.color,
      }}
    >
      <LoadingScreen show={loading} />
      <HStack
        className="p-3 justify-between items-center"
        style={{
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
          backgroundColor: "#F8F7F6",
        }}
      >
        <CustomTouchableOpacity className="flex-1" onPress={handleTitleClick}>
          <Text className="font-semibold">{data.name}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity onPress={() => onOpenMenu(data)}>
          <SvgIcon name="threeDot" />
        </CustomTouchableOpacity>
      </HStack>

      <VStack className="gap-2 p-3">
        <RoomStatusSelect onSelect={onChangeState} status={statusSelection} />

        <HStack className="gap-2">
          <Text className="text-sm font-medium text-primary">
            {currencyFormat(data.promotionPrice || data.price)}
          </Text>
          {!!data.promotionPrice && !!data.price && <Text className="align-text-bottom  pt-1 text-xs text-end text-text-extra line-through">
            {currencyFormat(data.price)}
          </Text>}
        </HStack>

        <Text className="text-sm">
          {data.typeName} - {data.acreage}m2
        </Text>
      </VStack>
    </View>
  );
}

export const orderedStatuses: any = {
  dangCocStatuses: ['dangO', 'trong', 'sapTrong'],
  dangOStatuses: ['trong', 'sapTrong', 'dangCoc'],
  sapTrongStatuses: ['trong', 'dangCoc', 'dangO'],
  trongStatuses: ['dangO', 'dangCoc', 'sapTrong'],
}

function RoomStatusSelect(props: {
  status: any;
  onSelect: (selected: string) => any;
}) {
  const { status, onSelect } = props;
  const items = status ? orderedStatuses[`${status.value}Statuses`].filter((s: string) => s !== status?.id)
    .map((k: string) => ({
      name: RoomStatus[k].name,
      value: k,
      color: RoomStatus[k].color,
    })) : [];

  return (
    <DropdownSelect
      items={items}
      clearable={false}
      onSelect={onSelect}
      showBackdrop={true}
      showActiveTrigger={true}
      trigger={({ containerProps }) => (
        <Input {...containerProps} className="border-0">
          <HStack
            className="justify-between rounded-xl items-center p-2 w-full"
            style={{
              backgroundColor: status?.color || '#FF971A',
            }}
          >
            <Text className="text-sm text-white">{status?.name}</Text>
            <SvgIcon name="dropdown" color={"white"} />
          </HStack>
        </Input>
      )}
      renderIcon={({ item }) => (
        <SvgIcon name="transition" color={item.color} />
      )}
    />
  );
}

export const changeStatusActionMap: any = {
  trong: {
    dangO: {
      to: "new-contract",
      requireSubmit: false,
    },
    dangCoc: {
      to: "new-deposit",
      requireSubmit: false,
    },
    sapTrong: {
      to: "edit-room-status",
      requireSubmit: true,
    },
  },
  dangO: {
    trong: {
      to: "contract-liquidation",
      requireSubmit: true,
    },
    sapTrong: {
      to: "edit-room-status",
      requireSubmit: true,
    },
    dangCoc: {
      requireStatus: "trong",
    },
  },
  sapTrong: {
    trong: {
      to: "contract-liquidation",
      requireSubmit: true,
    },
    dangCoc: {
      requireStatus: "trong",
    },
    dangO: {
      requireStatus: "trong",
    },
  },
  dangCoc: {
    dangO: {
      to: "new-contract",
      requireSubmit: false,
    },
    trong: {
      to: "edit-deposit",
      requireSubmit: true,
    },
    sapTrong: {
      requireStatus: "trong",
    },
  },
};
