
import { jobData, mediaData, reactData, staffs, users } from "@/api/sampleData";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { StatusSelect } from "@/components/reminders/ReminderList";
import { HStack, SvgIcon, VStack, Text, Box, ButtonText, Button } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import { opportunityLevels } from "@/constants/opportunity";
import { UserStatuses } from "@/constants/user";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";
import { Item } from "./ReactTab";
import { router } from "expo-router";

export const JobTab = (props: {type?: string}) => {
  const [openCarousel, setOpenCarousel] = useState<any>(null);
  const { type } = props;

  return (
    <VStack className="w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="jobBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Công việc</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => router.navigate("/(private)/new-edit-job")}
      >
        <ButtonText>Tạo công việc</ButtonText>
        <SvgIcon name="jobAdd" color={"white"} />
      </Button>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect className="flex-1" placeholder="Loại tác động" />
        <FormSelect
          selections={(type === 'staff' ? users : staffs).map((user) => ({
            name: type === 'staff' ? user.FullName : `${user.UserName} - ${user.FullName}`,
            value: user.UserName,
          }))}
          className="flex-1"
          placeholder={type === 'staff' ? 'Người dùng' : "Nhân viên"}
        />
      </HStack>
      <SectionList
        key={'job'}
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `job-${item.id}-${index}`}
        scrollEnabled={false}
        sections={jobData}
        renderItem={({ section, item, index, separators }) => (
          <Item key={`job-${index}`} showUser={type === 'staff'} item={item} openCarousel={(data) => setOpenCarousel(data)} />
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