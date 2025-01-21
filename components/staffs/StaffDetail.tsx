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
import TabsComponent from "../users/components/TabsComponent";
import { router } from "expo-router";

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
              <VStack className="gap-4 w-full items-center">
                <HStack className="flex-1 items-center justify-between gap-2">
                  <HStack className="flex-1 gap-2">
                    <Image
                      source={require("assets/images/default-avatar.png")}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 12,
                      }}
                    />

                    <VStack>
                      <Text className="text-primary-0 font-medium">
                        Minh Trang - trangvm
                      </Text>
                      <HStack className="items-center gap-1">
                        <Text className="text-secondary-0 text-xs font-medium">
                          Digman
                        </Text>
                        <SvgIcon
                          name="dot"
                          width={4}
                          height={4}
                          color={Colors.default.secondary}
                        />
                        <Text className="text-secondary-0 text-xs font-medium">
                          Salesman
                        </Text>
                        <SvgIcon
                          name="dot"
                          width={4}
                          height={4}
                          color={Colors.default.secondary}
                        />
                        <Text className="text-secondary-0 text-xs font-medium">
                          Leader
                        </Text>
                      </HStack>
                    </VStack>
                  </HStack>
                  <TouchableOpacity onPress={() => router.navigate('/(private)/new-staff')}>
                    <SvgIcon name="edit" color={Colors.default.primary} />
                  </TouchableOpacity>
                </HStack>
                <XDivider />
                <VStack className="gap-3 flex-1 w-full">
                  
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm  text-text-extra">
                      Số điện thoại
                    </Text>
                    <HStack className="gap-2 items-center">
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
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Quản lý bởi</Text>
                    <HStack className="gap-1">
                      <Text className="font-medium text-sm">ducbn</Text>
                      <TouchableOpacity>
                        <SvgIcon name="logout" color={Colors.default.primary} />
                      </TouchableOpacity>
                    </HStack>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Nhóm</Text>
                    <Text
                      className=" text-sm font-medium"
                    >
                      Ngân Hà
                    </Text>
                  </HStack>
                  <HStack className="gap-3 items-center justify-between">
                    <Text className="text-sm text-text-extra">Văn phòng</Text>
                    <Text
                      className=" text-sm font-medium"
                    >
                      Bình Thạnh
                    </Text>
                  </HStack>
                  
                </VStack>
              </VStack>
            </View>
          </Container>

          <TabsComponent type="staff"/>
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}
