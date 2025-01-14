import { jobData, mediaData, reactData, staffs } from "@/api/sampleData";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import {
  ReminderItem,
  StatusSelect,
} from "@/components/reminders/ReminderList";
import {
  HStack,
  SvgIcon,
  VStack,
  Text,
  Box,
  Button,
  ButtonText,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  AccordionContent,
  AccordionContentText,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import { opportunityLevels } from "@/constants/opportunity";
import { StaffStatuses } from "@/constants/staff";
import { UserStatuses } from "@/constants/user";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";

export const InfoTab = () => {
  return (
    <VStack className="py-6 w-full gap-6">
      <HStack className="gap-2 items-center">
        <SvgIcon
          name="info"
          variant="circleOutline"
          color={Colors.default.primary}
        />
        <Text className="text-lg text-primary-0 font-semibold">Thông tin</Text>
      </HStack>

      <Accordion
        size="md"
        variant="unfilled"
        type="single"
        isCollapsible={true}
        isDisabled={false}
        className="border rounded-xl p-3"
      >
        <AccordionItem value="a">
          <AccordionHeader>
            <AccordionTrigger className="p-0">
              {({ isExpanded }) => {
                return (
                  <HStack className="gap-1">
                    <SvgIcon
                      name="userDiamond"
                      color={Colors.default.primary}
                    />
                    <AccordionTitleText className="text-base text-primary-0 font-medium">
                      Thông tin tài khoản
                    </AccordionTitleText>
                    {isExpanded ? (
                      <AccordionIcon
                        as={ChevronUpIcon}
                        className="ml-3"
                        color={Colors.default.primary}
                      />
                    ) : (
                      <AccordionIcon
                        as={ChevronDownIcon}
                        className="ml-3"
                        color={Colors.default.primary}
                      />
                    )}
                  </HStack>
                );
              }}
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            <VStack className="gap-2">
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Tên đăng nhập
                </Text>
                <Text className=" flex-1 text-sm">jh6677</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Mật khẩu</Text>
                <Text className=" flex-1 text-sm">**********</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Trạng thái hoạt động
                </Text>
                <Text
                  className=" flex-1 text-sm"
                  style={{ color: StaffStatuses.hoatDong.color }}
                >
                  {StaffStatuses.hoatDong.name}
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Ngày hoạt động gần nhất
                </Text>
                <Text className=" flex-1 text-sm">18/01/2025 10:00</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Ngày tạo</Text>
                <Text className=" flex-1 text-sm">18/01/2025 10:00</Text>
              </HStack>
            </VStack>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <Accordion
        size="md"
        variant="unfilled"
        type="single"
        isCollapsible={true}
        isDisabled={false}
        className="border rounded-xl p-3"
      >
        <AccordionItem value="a">
          <AccordionHeader>
            <AccordionTrigger className="p-0">
              {({ isExpanded }) => {
                return (
                  <HStack className="gap-1">
                    <SvgIcon
                      name="user"
                      width={20}
                      height={20}
                      color={Colors.default.primary}
                    />
                    <AccordionTitleText className="text-base text-primary-0 font-medium">
                      Thông tin cá nhân
                    </AccordionTitleText>
                    {isExpanded ? (
                      <AccordionIcon
                        as={ChevronUpIcon}
                        className="ml-3"
                        color={Colors.default.primary}
                      />
                    ) : (
                      <AccordionIcon
                        as={ChevronDownIcon}
                        className="ml-3"
                        color={Colors.default.primary}
                      />
                    )}
                  </HStack>
                );
              }}
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent>
            <VStack className="gap-2">
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Họ và tên
                </Text>
                <Text className=" flex-1 text-sm">Hằng</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Giới tính
                </Text>
                <Text className=" flex-1 text-sm">Nữ</Text>
              </HStack>
              <HStack>
                <Text className="w-1/2 text-text-extra text-sm">Vai trò</Text>
                <Text className="w-fit text-sm px-2 py-1 bg-primary-0 rounded-lg text-white">
                  Chủ nhà
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Số điện thoại chính
                </Text>
                <Text className=" flex-1 text-sm">0985432188</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Số điện thoại phụ
                </Text>
                <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Email</Text>
                <Text className=" flex-1 text-sm">Linhthuy123@gmail.com</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Ngày sinh
                </Text>
                <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Số CCCD</Text>
                <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Địa chỉ</Text>
                <Text className=" flex-1 text-sm">
                  Số 12, đường Nguyễn Kế Bính, Phường 2, Quận 3, Hồ Chí Minh{" "}
                </Text>
              </HStack>
            </VStack>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </VStack>
  );
};
