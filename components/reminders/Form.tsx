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
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { buildings, users } from "@/api/sampleData";
import { JobTypes } from "@/constants/job";
import { IdToReminderType, ReminderStatuses, ReminderTypes } from "@/constants/reminder";
import useFormReminder from "@/hooks/useFormReminder";
import { useDataSync } from "@/hooks/useDataSync";
import useAutoHideComponent from "@/hooks/useSuccess";
import { ConfirmDeleteButton, formatDate, handleLoadBuildingsSelections, handleLoadUserSelections } from "@/utils";
import { DATE_FORMAT, DATETIME_FORMAT, UPDATE_DATE_FORMAT, UPDATE_DATETIME_FORMAT } from "@/constants/formats";
import { useAppContext } from "@/lib/app/Provider";

export default function ReminderForm() {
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
  const { profileData, isLoading } = useAppContext();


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
  
  useEffect(() => {
    if (mode === "new") {
      handleChange("Employee", profileData?.UserName || '');
    }
  }, [item.Id, profileData?.UserName]);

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
              selections={Object.keys(ReminderTypes).map((key) => {
                return {
                  value: ReminderTypes[key].id,
                  name: ReminderTypes[key].name,
                };
              })}
              value={item.TypeId}
              placeholder="Chọn loại công việc"
              onChange={(selected) => {
                handleChange("TypeId", selected?.value)
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            {['danKhachXemPhong', 'khaoSatPhong'].includes(IdToReminderType[item.TypeId]?.code) && <FormSearchableSelect
              isRequired
              label={"Toà nhà"}
              clearable
              onChange={(selected) => {
                item.BuildingName = selected?.name;
                handleChange('BuildingId', selected?.value);
                // setItem({ ...item, buildingId: selected?.value });
              }}
              value={item.BuildingId ? { value: item.BuildingId, name: item.BuildingName } : undefined}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
              loadSelections={handleLoadBuildingsSelections}
            />}
            <FormInput label="Nội dung" bgColor="white" value={item.Contents} onChange={(value) => handleChange('Contents', value)}/>
            <FormDate
              isRequired
              bgColor="white"
              label="Hạn hoàn thành"
              value={item.Dateline ? formatDate(item.Dateline, {valueFormat: UPDATE_DATETIME_FORMAT, outputFormat: DATETIME_FORMAT}) : null}
              onChange={(value) =>
                handleChange(
                  "Dateline",
                  formatDate(value, {
                    valueFormat: DATETIME_FORMAT,
                    outputFormat: UPDATE_DATETIME_FORMAT,
                  })
                )
              }
              />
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
              value={item.IsDone == null ? null : item.IsDone  ? 'daXuLy' : 'chuaXuLy'}
              placeholder="Chọn trạng thái"
              onChange={(selected) => {
                if (!selected) return;
                handleChange('IsDone', selected.value === 'daXuLy');
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSearchableSelect
              isRequired
              label="Người dùng"
              loadSelections={handleLoadUserSelections}
              defaultLoadSelection
              clearable
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              onChange={(selected) => handleChange('UserName', selected?.value)}
              value={item.UserName}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormInput label="Nhân viên" isRequired isDisabled value={item.Employee} bgColor="white"/>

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
          <Container className="gap-4">
            <HStack className="gap-2 w-full">
              <Button className="flex-1 py-3"
                disabled={!canSubmit}
                onPress={onSubmit}
                action={canSubmit ? "primary" : "disabled"}
              >
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button variant="outline" className="flex-1 py-3"
                onPress={handleCancel}
              >
                <ButtonText className="font-medium">Huỷ</ButtonText>
              </Button>
            </HStack>
            <ConfirmDeleteButton
              onConfirm={onDelete}
              disabled={isNew}
              message="Bạn có chắc chắn muốn xóa nhắc lịch này?"
            />
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
