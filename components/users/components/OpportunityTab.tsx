import {
  jobData,
  mediaData,
  oppData,
  reactData,
  staffs,
} from "@/api/sampleData";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { StatusSelect } from "@/components/reminders/ReminderList";
import {
  HStack,
  SvgIcon,
  VStack,
  Text,
  Box,
  Button,
  ButtonText,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import {
  opportunityLevels,
  opportunityPriceStatus,
} from "@/constants/opportunity";
import { UserStatuses } from "@/constants/user";
import { router } from "expo-router";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";

export const OpportunityTab = () => {
  return (
    <VStack className="py-6 w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="starBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Cơ hội</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => router.navigate("/(private)/new-opportunity")}
      >
        <ButtonText>Tạo cơ hội</ButtonText>
        <SvgIcon name="starAdd" color={"white"} />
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
        sections={oppData}
        renderItem={({ section, item, index, separators }) => (
          <Item key={`opp-${index}`} item={item} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
      />
    </VStack>
  );
};

export const Item = (props: { item: any }) => {
  const item = props.item;

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <SvgIcon
              name={"starBold"}
              width={20}
              height={20}
              color={Colors.default.primary}
            />
            <Text className="text-primary-0 font-medium flex-1">
              {item.code}
            </Text>

            <TouchableOpacity>
              <SvgIcon
                name="threeDot"
                color={Colors.default.primary}
                // onPress={() => router.navigate("/(private)/new-reminder")}
              />
            </TouchableOpacity>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Giai đoạn cơ hội
            </Text>
            <Text
              className="flex-1 text-sm font-medium"
              style={{ color: opportunityLevels[item.levelOpportunity].color }}
            >
              {opportunityLevels[item.levelOpportunity].name}
            </Text>
          </HStack>
          {item.levelOpportunity === "thanhCong" ? (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Phòng</Text>
                <Text className="flex-1 text-sm">{item.apartmentName}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Trạng thái tiền thu
                </Text>
                <Text
                  className="flex-1 text-sm font-medium"
                  style={{
                    color: opportunityPriceStatus[item.priceStatus].color,
                  }}
                >
                  {opportunityPriceStatus[item.priceStatus].name}
                </Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Mã tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.priceCode}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.valuePrice}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền thực tế
                </Text>
                <Text className="flex-1 text-sm">{item.dateGetPrice}</Text>
              </HStack>
            </>
          ) : (
            <>
              {item.levelOpportunity === "thatBai" && (
                <HStack className="items-center gap-3">
                  <Text className="w-1/3 text-text-extra text-sm">
                    Lý do thất bại
                  </Text>
                  <Text className="flex-1 text-sm">{item.reason}</Text>
                </HStack>
              )}
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị cơ hội
                </Text>
                <Text className="flex-1 text-sm">{item.valueOpportunity}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền dự kiến
                </Text>
                <Text className="flex-1 text-sm">{item.estimatedTimeStar}</Text>
              </HStack>
            </>
          )}

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <HStack className="gap-1 flex-1">
              <Text className="w-fit text-sm">trangvm</Text>
              <SvgIcon name="logout" color={Colors.default.primary} />
            </HStack>
          </HStack>
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">22/11/2024 08:00</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};
