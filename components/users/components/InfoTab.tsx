import { jobData, mediaData, reactData, staffs } from "@/api/sampleData";
import DropdownSelect from "@/components/commons/DropdownSelect";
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
  Input,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import { opportunityLevels } from "@/constants/opportunity";
import { StaffStatuses } from "@/constants/staff";
import { UserLevels, UserSources, UserStatuses } from "@/constants/user";
import { useSession } from "@/lib/session/Provider";
import { openLink, share } from "@/utils";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";
import Constants from "expo-constants";

const appVersion = Constants.expoConfig?.version;
export const InfoTab = (props: {type: 'user' | 'staff'}) => {
  const { signOut } = useSession();
  return (
    <VStack className="w-full gap-6">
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
              {props.type === 'user' && <HStack className="gap-3 items-center">
                <Text className="flex-1 text-text-extra text-sm">Nguồn</Text>
                <View className="flex-1">
                  <CustomSelect
                    selected={UserSources["goiHotline"]}
                    selections={Object.keys(UserSources).map((key) => ({
                      name: UserSources[key].name,
                      value: key,
                    }))}
                    triggerOptions={{
                      bgColor: '#E7EDEF'
                    }}
                    onSelect={() => {}}
                  />
                </View>
              </HStack>}
              {props.type === 'user' && <HStack className="gap-3 items-center">
                <Text className="flex-1 text-text-extra text-sm">Giai đoạn</Text>
                <View className="flex-1">
                  <CustomSelect
                    selected={UserLevels["quanTam"]}
                    selections={Object.keys(UserLevels).map((key) => ({
                      name: UserLevels[key].name,
                      value: key,
                      color: UserLevels[key].color
                    }))}
                    triggerOptions={{
                      bgColor: '#EBF5FF'
                    }}
                    onSelect={() => {}}
                  />
                </View>
              </HStack>}
              {props.type === 'user' && <HStack className="gap-3 items-center">
                <Text className="flex-1 text-text-extra text-sm">Trạng thái</Text>
                <View className="flex-1">
                  <CustomSelect
                    selected={UserStatuses["chuaLienHeDuoc"]}
                    selections={Object.keys(UserStatuses).map((key) => ({
                      name: UserStatuses[key].name,
                      value: key,
                      color: UserStatuses[key].color
                    }))}
                    triggerOptions={{
                      bgColor: '#FFF7ED'
                    }}
                    onSelect={() => {}}
                  />
                </View>
              </HStack>}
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
                  className=" flex-1 text-sm font-medium"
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

      <VStack className="gap-3">
        <Text className="text-primary-0 font-medium">Về Phongtot.com</Text>
        <TouchableOpacity onPress={() => openLink("https://phongtot.com/")}>
          <HStack className="flex-1 justify-between items-center">
            <Text className="text-text-extra">Giới thiệu</Text>
            <SvgIcon name="arrowRight" color={Colors.default.primary}/>
          </HStack>
        </TouchableOpacity>
        <TouchableOpacity>
          <HStack className="flex-1 justify-between items-center">
            <Text className="text-text-extra">Báo chí nói về Phòngtốt</Text>
            <SvgIcon name="arrowRight" color={Colors.default.primary}/>
          </HStack>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            share({ content: { message: "https://phongtot.com/" } })
          }
        >
          <HStack className="flex-1 justify-between items-center">
            <Text className="text-text-extra">Chia sẻ ứng dụng</Text>
            <SvgIcon width={20} height={20} name="share"/>
          </HStack>
        </TouchableOpacity>
        <TouchableOpacity>
          <HStack className="flex-1 justify-between items-center">
            <Text className="text-text-extra">Phiên bản ứng dụng</Text>
            <Text>{appVersion}</Text>
          </HStack>
        </TouchableOpacity>
        <TouchableOpacity onPress={signOut}>
          <HStack className="flex-1 justify-between items-center">
            <Text className="text-text-extra">Đăng xuất</Text>
          </HStack>
        </TouchableOpacity>
      </VStack>
    </VStack>
  );
};

function CustomSelect(props: {
  selected: { name: string; value: string; color?: string };
  selections: { name: string; value: string; color?: string }[];
  onSelect: (selected: any) => any;
  className?: string;
  menuAutoWidth?: boolean;
  showActiveTrigger?: boolean;
  textClassName?: string;
  triggerOptions?: {
    textClassName?: string;
    bgColor?: string;
  };
}) {
  const {
    selected,
    onSelect,
    selections,
    menuAutoWidth,
    triggerOptions,
    textClassName,
    showActiveTrigger,
  } = props;

  return (
    <DropdownSelect
      items={selections}
      clearable={false}
      onSelect={onSelect}
      textClassName={textClassName}
      showBackdrop={true}
      menuAutoWidth={menuAutoWidth}
      showActiveTrigger={showActiveTrigger}
      trigger={({ containerProps }) => (
        <Input {...containerProps} className="border-0">
          <HStack
            className={"justify-between rounded-xl items-center p-2"}
            style={{
              backgroundColor: triggerOptions?.bgColor,
            }}
          >
            <Text
              className={"text-sm text-white font-medium"}
              style={{ color: selected?.color || Colors.default.text }}
            >
              {selected?.name}
            </Text>
            <SvgIcon name="dropdown" color={selected?.color || Colors.default.text} />
          </HStack>
        </Input>
      )}
      renderIcon={({ item }) => (
        item.color && <SvgIcon name="dot" color={item.color} />
      )}
    />
  );
}
