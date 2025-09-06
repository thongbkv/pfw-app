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
import { StaffRoles, StaffRolesIdMap, StaffStatuses } from "@/constants/staff";
import { UserLevelIdMap, UserLevels, UserRoleIdMap, UserRoles, UserSources, UserSourcesIdMap, UserStatuses, UserStatusIdMap } from "@/constants/user";
import { useSession } from "@/lib/session/Provider";
import { openLink, share } from "@/utils";
import { useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";
import Constants from "expo-constants";
import { useLocalSearchParams } from "expo-router";

const appVersion = Constants.expoConfig?.version;
export const InfoTab = (props: {type: 'user' | 'staff', item: any}) => {
  const { signOut } = useSession();
  const params: any = useLocalSearchParams();
  const { item } = props;
  console.log(props.type);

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
        defaultValue={["a"]}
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
                <HStack className="flex-1">
                  <Text className="px-2 py-1 w-fit text-sm font-medium bg-[#E7EDEF] rounded-lg">{item.SourceStr}</Text>
                </HStack>
              </HStack>}
              {props.type === 'user' && <HStack className="gap-3 items-center">
                <Text className="flex-1 text-text-extra text-sm">Giai đoạn</Text>
                <HStack className="flex-1">
                  <Text className="px-2 py-1 w-fit text-sm font-medium bg-[#EBF5FF] rounded-lg" style={{color: UserLevels[UserLevelIdMap[item.StageId]]?.color }}>{item.StageStr}</Text>
                </HStack>
              </HStack>}
              {props.type === 'user' && <HStack className="gap-3 items-center">
                <Text className="flex-1 text-text-extra text-sm">Trạng thái</Text>
                <HStack className="flex-1">
                  <Text className="px-2 py-1 w-fit text-sm font-medium bg-[#FFF7ED] rounded-lg" style={{color: UserStatuses[UserStatusIdMap[item.LastJobStatusId]]?.color }}>{item.LastJobStatusStr}</Text>
                </HStack>
              </HStack>}
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Tên đăng nhập
                </Text>
                <Text className=" flex-1 text-sm">{item.UserName}</Text>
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
                  style={{ color: StaffStatuses[item.IsActive ? 'hoatDong' : 'daKhoa']?.color }}
                >
                  {item.ActiveStr}
                </Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Ngày hoạt động gần nhất
                </Text>
                <Text className=" flex-1 text-sm">{item.UpdatedDateStr}</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Ngày tạo</Text>
                <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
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
        defaultValue={["a"]}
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
                <Text className=" flex-1 text-sm">{item.FullName}</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Giới tính
                </Text>
                <Text className=" flex-1 text-sm">{item.GenderStr}</Text>
              </HStack>
              <HStack>
                <Text className="w-1/2 text-text-extra text-sm">Vai trò</Text>
                {props.type === 'user' && <HStack className="gap-2 flex-wrap flex-1">
                  {(item.Roles || []).map((roleId: string, index: number) => <Text key={index} style={{backgroundColor: UserRoles[UserRoleIdMap[roleId]]?.color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
                      {UserRoles[UserRoleIdMap[roleId]]?.name}
                    </Text>)}
                </HStack>}
                {props.type === 'staff' && <HStack className="gap-2 flex-wrap flex-1">
                   <Text className="ml-1 flex-1 text-sm font-medium text-secondary-0">{(item.Roles || []).join(', ')}</Text>
                  </HStack>}
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Số điện thoại chính
                </Text>
                <Text className=" flex-1 text-sm">{item.PhoneNumber}</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Số điện thoại phụ
                </Text>
                {item.Mobile ? <Text className=" flex-1 text-sm">{item.Mobile}</Text> : <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>}
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Email</Text>
                {item.Email ? <Text className=" flex-1 text-sm">{item.Email}</Text> : <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>}
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">
                  Ngày sinh
                </Text>
                {item.BirthDay ? <Text className=" flex-1 text-sm">{item.BirthDay}</Text> : <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>}
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Số CCCD</Text>
                {item.CCCD ? <Text className=" flex-1 text-sm">{item.CCCD}</Text> : <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>}
              </HStack>
              <HStack className="gap-3">
                <Text className="flex-1 text-text-extra text-sm">Địa chỉ</Text>
                {item.Address ? <Text className=" flex-1 text-sm">
                  {item.Address}
                </Text> : <Text className=" flex-1 text-sm text-text-extra">
                  Chưa cập nhật
                </Text>}
              </HStack>
            </VStack>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {props.type === 'staff' && params.me &&<VStack className="gap-3">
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
      </VStack>}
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
