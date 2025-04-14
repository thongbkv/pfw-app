import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCheckbox from "@/components/FormCheckbox";
import FormDate from "@/components/FormDate";
import FormImage from "@/components/FormImage";
import FormInput from "@/components/FormInput";
import FormPhone from "@/components/FormPhone";
import FormRadio from "@/components/FormRadio";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import FormTagInput from "@/components/FormTagInput";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  FormControl,
  FormControlLabel,
  HStack,
  VStack,
  Text,
  ButtonGroup,
  Button,
  ButtonText,
  SvgIcon,
  Avatar,
  AvatarImage,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { UserSources } from "@/constants/user";
import { useAddress } from "@/hooks/useAddress";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { headerOptions } from "./_layout";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { buildings, users } from "@/api/sampleData";
import { JobTypes } from "@/constants/job";
import { ReminderStatuses } from "@/constants/reminder";
import useFormReminder from "@/hooks/useFormReminder";
import { useDataSync } from "@/hooks/useDataSync";
import useAutoHideComponent from "@/hooks/useSuccess";

export default function NewReminder() {
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const {
    item,
    loading,
    handleChange,
    changed,
    handleDelete,
    handleSubmit,
    reload,
    isValid,
  } = useFormReminder(params.id as string);
  const { show: showToast } = useToast();
  const { markOutdated } = useDataSync();
  const mode = !!params.id ? "edit" : "new";
  const { show: showSucess } = useAutoHideComponent();


  const handleCancel = () => {
    router.back();
  };

  const onDelete = () => {
    handleDelete({
      done: () => {
        router.back();
        markOutdated("reminders-list");
      },
      errorCallback: (error) => {
        showToast({ message: error.message });
      },
    });
  };

  const onSubmit = () => {


    handleSubmit({
      mode,
      onDone: () => {
        showSucess({onAutoClose: () => {
          router.back();
        }})
        markOutdated("reminders-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };

  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;

  return (
    <FormContainer
      loading={loading}
    >
      <ContentContainer
        onRefresh={reload}
        refreshing={loading}>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Loại công việc"
              isRequired
              selections={Object.keys(JobTypes).map((key) => {
                return {
                  value: key,
                  name: JobTypes[key].name,
                };
              })}
              value={item.jobType}
              placeholder="Chọn loại công việc"
              onChange={(selected) => {
                const newSearchParams = {
                  ...item,
                  jobType: selected?.value,
                };
                // setItem(newSearchParams);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            {item.jobType === 'danKhachXemPhong' && <FormSearchableSelect
              isRequired
              label={"Toà nhà"}
              selections={buildings.map((item: any) => ({
                name: item.Name,
                value: item.Id,
              }))}
              clearable
              onChange={(selected) => {
                // setItem({ ...item, buildingId: selected?.value });
              }}
              value={item.buildingId}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />}
            <FormInput label="Nội dung" bgColor="white"/>
            <FormDate
              isRequired
              bgColor="white"
            label="Hạn hoàn thành" />
            <FormSelect
              isRequired
              label="Trạng thái xử lý"
              selections={Object.keys(ReminderStatuses).map((key) => {
                return {
                  value: key,
                  name: ReminderStatuses[key].name,
                  icon: "dot",
                  iconColor: ReminderStatuses[key].color,
                };
              })}
              value={item.status}
              placeholder="Chọn trạng thái"
              onChange={(selected) => {
                const newSearchParams = {
                  ...item,
                  status: selected?.value,
                };
                // setItem(newSearchParams);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSearchableSelect
              isRequired
              label="Người dùng"
              selections={users.map((user: any) => ({
                name: user.FullName,
                value: user.UserName,
              }))}
              clearable
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              onChange={(selected) => handleChange('UserName', selected?.value)}
              value={item.userId}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormInput label="Nhân viên" isRequired isDisabled value={'trangvm'} bgColor="white"/>

          </VStack>
        </Container>
      </ContentContainer>

      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container>
            <HStack className="gap-2 w-full">
              <Button className="flex-1 py-3">
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button variant="outline" className="flex-1 py-3">
                <ButtonText className="font-medium">Huỷ</ButtonText>
              </Button>
            </HStack>
            <Button action="negative" className="mt-4" variant="link">
              <ButtonText className="font-medium underline">Xoá</ButtonText>
            </Button>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
