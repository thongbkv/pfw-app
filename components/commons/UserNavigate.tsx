import { TouchableOpacity } from "react-native";
import { HStack, Text, SvgIcon } from "../ui";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { twMerge } from "tailwind-merge";

export default function UserNavigate(props: {item: any, className?: string, textClassName?: string, type?: 'user' | 'staff'}) {
  const {item, className, textClassName, type} = props;
  return (
    (!!item.value?.length || !!item.name?.length) && <TouchableOpacity className={className} onPress={() => router.navigate({pathname: type === 'staff' ? "/detail-staff" : "/detail-user", params: {username: item.value}})}>
      <HStack className="gap-1 items-center">
        <Text className={twMerge("text-sm", textClassName)}>{item.name || item.value}</Text>
        <SvgIcon name="logout" color={Colors.default.primary} />
      </HStack>
    </TouchableOpacity>
  );
}
