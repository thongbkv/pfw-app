import { SectionList, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import Container from "../commons/Container";
import {
  Badge,
  BadgeText,
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { Image } from "expo-image";
import { UserLevels, UserStatuses } from "@/constants/user";
import { copyToClipboard } from "@/utils";
import { useState } from "react";
import FormSelect from "../FormSelect";
import CustomSelect from "../commons/CustomSelect";
import { XDivider, YDivider } from "../Divider";
import ListItems from "../ListItems";
import Carousel from "../gallery/Carousel";
import { opportunityLevels } from "@/constants/opportunity";
import { JobTypes } from "@/constants/job";
import { ReminderItem, StatusSelect } from "../reminders/ReminderList";
import { jobData, reactData, staffs } from "@/api/sampleData";
import { ReactTab } from "./components/ReactTab";
import { JobTab } from "./components/JobTab";
import { ReminderTab } from "./components/ReminderTab";
import { OpportunityTab } from "./components/OpportunityTab";
import { InfoTab } from "./components/InfoTab";
import TabsComponent from "./components/TabsComponent";

export default function () {
  return (
    <SafeContainer className="bg-white">
      <ContentContainer className="bg-[#F4F4F4]">
        <VStack className="gap-6">
          <Container className="flex-1">
            <View
              className="px-3 py-6 bg-white rounded-xl w-full"
              style={{
                boxShadow: "0px 16px 16px 0px #32324714",
              }}
            >
              <HStack className="gap-4 w-full items-center">
                <VStack className="flex-1 items-center gap-2">
                  <Image
                    source={require("assets/images/default-avatar.png")}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                    }}
                  />
                  <Text className="text-primary-0 font-medium">Thuỳ Linh</Text>
                  <TouchableOpacity>
                    <SvgIcon name="edit" color={Colors.default.primary} />
                  </TouchableOpacity>
                </VStack>
                <YDivider />
                <VStack className="w-3/5 gap-3">
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Vai trò
                    </Text>
                    <Text className=" text-sm px-2 py-1 bg-primary-0 rounded-lg text-white">
                      Chủ nhà
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Số điện thoại
                    </Text>
                    <HStack className="flex-1 gap-2 items-center justify-between">
                      <Text className=" text-sm text-secondary-0 font-medium underline">
                        0981234666
                      </Text>
                      <TouchableOpacity
                        onPress={() => copyToClipboard("0981234666")}
                      >
                        <SvgIcon name="copy" color={Colors.default.secondary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Giai đoạn
                    </Text>
                    <Text
                      className=" text-sm font-medium"
                      style={{ color: UserLevels.quanTam.color }}
                    >
                      Quan tâm
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Trạng thái
                    </Text>
                    <Text
                      className=" text-sm font-medium"
                      style={{ color: UserStatuses.daLienHe.color }}
                    >
                      Đã liên hệ
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center">
                    <Text className="w-2/5 text-sm text-text-extra">
                      Nhân viên
                    </Text>
                    <HStack className="gap-1">
                      <Text className=" text-sm">trangvm</Text>
                      <TouchableOpacity>
                        <SvgIcon name="logout" color={Colors.default.primary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                </VStack>
              </HStack>
            </View>
          </Container>

          <TabsComponent type="user"/>
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}