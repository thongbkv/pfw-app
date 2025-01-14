import { jobData, mediaData, reactData, staffs } from "@/api/sampleData";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { ReminderItem, StatusSelect } from "@/components/reminders/ReminderList";
import { HStack, SvgIcon, VStack, Text, Box, Button, ButtonText } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import { opportunityLevels } from "@/constants/opportunity";
import { UserStatuses } from "@/constants/user";
import { router } from "expo-router";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";


export const ReminderTab = () => {
  const [openCarousel, setOpenCarousel] = useState<any>(null);

  return (
    <VStack className="py-6 w-full gap-6">
      <HStack className="gap-2 items-center">
        <SvgIcon name="reminderBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Nhắc lịch</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => router.navigate("/(private)/new-reminder")}
      >
        <ButtonText>Tạo nhắc lịch</ButtonText>
        <SvgIcon name="reminderAdd" color={"white"} />
      </Button>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={staffs.map((user) => ({
            name: `${user.UserName} - ${user.FullName}`,
            value: user.UserName,
          }))}
          className="flex-1"
          placeholder="Nhân viên"
        />
      </HStack>
      <SectionList
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `job-${item.id}-${index}`}
        scrollEnabled={false}
        sections={jobData}
        renderItem={({ section, item, index, separators }) => (
          <ReminderItem disableUser key={`reminder-${index}`} item={item} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
      />
      {openCarousel && (
        <Carousel
          open={!!openCarousel}
          onClose={() => setOpenCarousel(null)}
          data={openCarousel}
        />
      )}
    </VStack>
  );
};