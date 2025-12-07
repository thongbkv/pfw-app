import { getLastUserStatus } from "@/api/main/job";
import { uploadMedia } from "@/api/main/uploader";
import CommonActionSheet from "@/components/CommonActionSheet";
import Container from "@/components/commons/Container";
import {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCustom from "@/components/FormCustom";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import CurrentLocationActionSheet from "@/components/location/CurrentLocationActionSheet";
import {
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  VStack,
  Text,
  Grid,
  GridItem,
  Image,
  ButtonSpinner,
} from "@/components/ui";
import { UploadSourceActionSheet } from "@/components/upload";
import { Colors } from "@/constants/Colors";
import { IdToJobType, JobStatuses, JobTypes } from "@/constants/job";
import { UserStatuses, UserStatusIdMap } from "@/constants/user";
import { useDataSync } from "@/hooks/useDataSync";
import useFormJob from "@/hooks/useFormJob";
import useAutoHideComponent from "@/hooks/useSuccess";
import useToast from "@/hooks/useToast";
import { useAppContext } from "@/lib/app/Provider";
import { ConfirmDeleteButton, formatDate, handleLoadApartmentsSelectionsByBuilding, handleLoadBuildingsSelections, handleLoadUserSelections } from "@/utils";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";

import React, { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import FormDate from "../FormDate";
import { DATETIME_FORMAT, UPDATE_DATETIME_FORMAT } from "@/constants/formats";

export default function JobForm(props: { type: "job" | "reminder" }) {
  const { type } = props;
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [openCarousel, setOpenCarousel] = useState<string | null> ();
  const [openLocation, setOpenLocation] = useState(false);
  const [showDeleteImageConfirm, setShowDeleteImageConfirm] = useState<number | null>(null);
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
    originalItem,
  } = useFormJob(params.id as string);
  const { show: showToast } = useToast();
  const { markOutdated } = useDataSync();
  const mode = !!params.id ? "edit" : "new";
  const { show: showSucess } = useAutoHideComponent();
  const { profileData, isLoading } = useAppContext();
  const [apartmentOptions, setApartmentOptions] = useState<any[]>([]);
  const [subLoading, setSubLoading] = useState(false);


  const handleCancel = () => {
    router.back();
  };

  const onDelete = () => {
    handleDelete({
      done: () => {
        router.back();
        markOutdated("jobs-list");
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
        markOutdated("jobs-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };
  
  useEffect(() => {
    if (mode === "new") {
      if (params.userName) {
        item.UserName = params.userName;
        item.User = {
          FullName: params.fullName || '',
          PhoneNumber: params.mobile || '',
        };
        handleLoadLastUserStatus(item.UserName);
      }

      if (params.employeeName) {
        item.Employee = params.employeeName;
      } else {
        item.Employee = profileData?.UserName || '';
      }

      if (params.typeId) {
        item.TypeId = params.typeId;

        if (params.buildingId) {
          item.BuildingId = params.buildingId;
          item.BuildingName = params.buildingName || '';

          if (params.roomId) {
            item.RoomId = params.roomId;
            item.RoomName = params.roomName || '';
          }
        }
      }

      item.StatusId = type === "job" ? JobStatuses.completed.id : JobStatuses.pending.id;

      handleChange("Employee",item.Employee);
    } else {
      if (params.statusId) {
        handleChange("StatusId", params.statusId);
      }
    }
  }, [item.Id, profileData?.UserName]);


  useEffect(() => {
    if (item.BuildingId) {
      handleLoadApartmentsSelectionsByBuilding(item.BuildingId).then(options => {
        setApartmentOptions(options)
    })} else {
      setApartmentOptions([]);
    }
  }, [item.BuildingId]);

  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;

  const onSelectImage = async (assets: ImagePicker.ImagePickerAsset[]) => {
    setUploading(true);

    try {
      const response: any = await uploadMedia(assets);
      setUploading(false);
      handleChange("Urls", [...response.Urls.map((image: any) => image.Url), ...item.Urls || []]);
    } catch (error: any) {
      setUploading(false);
      showToast({ message: error.message });
    }
  };

  const onDeleteImage = () => {
    handleChange("Urls", item.Urls.filter((img: any, index: number) => index !== showDeleteImageConfirm));
    setShowDeleteImageConfirm(null)
  }

  const handleLoadLastUserStatus = (username: string | null) => {
    if (!username) return;

    setSubLoading(true)
    getLastUserStatus(username).then((response: any) => {
      const statusId = response.Data.StatusId;
      handleChange("BeforeStatusId", statusId);
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setSubLoading(false);
    });
  }
  return (
    <FormContainer
      loading={loading || subLoading}
    >
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Loại công việc"
              selections={Object.keys(JobTypes).map((key) => {
                return {
                  value: JobTypes[key].id,
                  name: JobTypes[key].name,
                };
              })}
              value={item.TypeId}
              placeholder="Chọn loại công việc"
              isRequired
              onChange={(selected) => {
                if (selected?.value && IdToJobType[selected?.value]?.code === 'dangTin') {
                  item.UserName = null;
                  item.User = null;
                }
                handleChange("TypeId", selected?.value);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Trạng thái xử lý"
              selections={Object.keys(JobStatuses).map((key) => {
                return {
                  value: JobStatuses[key].id,
                  name: JobStatuses[key].name,
                };
              })}
              value={item.StatusId}
              placeholder="Chọn trạng thái xử lý"
              isRequired
              isDisabled={mode === "edit" && (originalItem.StatusId === JobStatuses.completed.id || originalItem.StatusId === JobStatuses.cancelled.id)}
              onChange={(selected) => {
                if (mode === "new") {
                  handleChange("DueDate", undefined);
                }
                handleChange("StatusId", selected?.value);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
              selectedBorderColor={mode === "edit" && (originalItem.StatusId === JobStatuses.completed.id || originalItem.StatusId === JobStatuses.cancelled.id) ? "transparent" : undefined}
            />
            {((mode === "edit" && item.DueDate?.length > 0) || (JobStatuses.pending.id === item.StatusId)) && <FormDate
              isRequired
              bgColor="white"
              label="Hạn hoàn thành"
              value={item.DueDate ? formatDate(item.DueDate, {valueFormat: UPDATE_DATETIME_FORMAT, outputFormat: DATETIME_FORMAT}) : null}
              onChange={(value) =>
                handleChange(
                  "DueDate",
                  formatDate(value, {
                    valueFormat: DATETIME_FORMAT,
                    outputFormat: UPDATE_DATETIME_FORMAT,
                  })
                )
              }
              />}
            {['danKhachXemPhong', 'khaoSatPhong'].includes(IdToJobType[item.TypeId]?.code) &&  (<>
              <FormSearchableSelect
                isRequired
                label={"Toà nhà"}
                loadSelections={handleLoadBuildingsSelections}
                clearable
                onChange={(selected) => {
                  item.RoomId = null;
                  item.RoomName = null;

                  item.BuildingName = selected?.name;

                  handleChange("BuildingId", selected?.value);
                }}
                value={item.BuildingId ? { value: item.BuildingId, name: item.BuildingName } : undefined}
                selectedBackgroundColor="white"
                inputBackgroundColor="white"
              />
              <FormSearchableSelect
                label={"Tên phòng"}
                clearable
                selections={apartmentOptions}
                onChange={(selected) => {
                  item.ApartmentName = selected?.name;
                  handleChange('ApartmentId', selected?.value);
                }}
                value={item.ApartmentId ? { value: item.ApartmentId, name: item.ApartmentName } : undefined}
                selectedBackgroundColor="white"
                inputBackgroundColor="white"
              /></>
            )}
            <FormInput multiline label="Nội dung" bgColor="white" value={item.Note} onChange={(text) => handleChange("Note", text)} />
            <FormCustom label="Hình ảnh" isRequired={item.StatusId !== JobStatuses.pending.id}>
              {uploading ? <HStack className="gap-1 items-center">
                  <ButtonSpinner size="small" color={Colors.default.disableText}/>
                  <Text
                    style={{
                      color: Colors.default.disableText,
                    }}
                    className="text-secondary-0 underline font-medium text-base"
                  >
                    Đang tải ảnh lên...
                  </Text>
                </HStack> : <TouchableOpacity onPress={() => setShowActionSheet(true)}>
                <HStack className="gap-1 items-center">
                  <SvgIcon
                    name="upload"
                    color={
                      item.Urls?.length
                        ? Colors.default.primary
                        : Colors.default.secondary
                    }
                  />
                  <Text
                    style={{
                      color: item.Urls?.length
                        ? Colors.default.primary
                        : Colors.default.secondary,
                    }}
                    className="text-secondary-0 underline font-medium text-base"
                  >
                    {!item.Urls?.length
                      ? "Nhấp vào đây để đăng ảnh"
                      : "Đăng thêm ảnh"}
                  </Text>
                </HStack>
              </TouchableOpacity>}
            </FormCustom>
            {!!item.Urls?.length && (
              <Grid
                className="gap-2"
                _extra={{
                  className: "grid-cols-3",
                }}
              >
                {item.Urls?.map((image: any, index: number) => (
                  <GridItem
                    key={index}
                    className="relative"
                    _extra={{
                      className: "col-span-1",
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => setOpenCarousel(image)}
                      className="absolute z-10 rounded p-1 bg-white"
                      style={{ bottom: 12, left: 12 }}
                    >
                      <SvgIcon
                        name="fullScreen"
                        color={Colors.default.primary}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setShowDeleteImageConfirm(index)}
                      className="absolute z-10 rounded p-1 bg-white"
                      style={{ right: 12, bottom: 12 }}
                    >
                      <SvgIcon name="trash" color={Colors.default.primary} />
                    </TouchableOpacity>
                    <Image
                      className="aspect-square w-full rounded-lg"
                      size="none"
                      alt="job image"
                      source={{ uri: image }}
                    />
                  </GridItem>
                ))}
              </Grid>
            )}

            {['danKhachXemPhong', 'khaoSatPhong'].includes(IdToJobType[item.TypeId]?.code) && (
              <FormCustom vCenter label="Check-in" isRequired>
                <TouchableOpacity onPress={() => setOpenLocation(true)}>
                  <Text
                    style={{
                      color: item.checkinAddress
                        ? Colors.default.primary
                        : Colors.default.secondary,
                    }}
                    className="text-secondary-0 underline font-medium text-base"
                  >
                    {!item.checkinAddress ? "Nhấp vào đây" : item.checkinAddress}
                  </Text>
                </TouchableOpacity>
                <CurrentLocationActionSheet
                  title="Check-in"
                  actionLabel="Check-in"
                  onChange={({location, address}) => {
                    item.Long = location.long;
                    item.checkinAddress = address;
                    handleChange("Lat", location.lat);
                  }}
                  isOpen={openLocation}
                  onClose={() => setOpenLocation(false)}
                />
              </FormCustom>
            )}
            
            {IdToJobType[item.TypeId]?.code !== 'dangTin' &&  (
              <>
                <FormSearchableSelect
                  isRequired
                  label="Người dùng"
                  loadSelections={handleLoadUserSelections}
                  defaultLoadSelection
                  clearable
                  placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                  onChange={(selected) => {
                    item.User = selected ? {
                      FullName: selected.data.FullName,
                      PhoneNumber: selected.data.PhoneNumber,
                    } : null;
                    handleChange('UserName', selected?.value)
                    handleLoadLastUserStatus(selected?.value);
                  }}
                  value={item.UserName ? {
                    name: `${item.User?.FullName || item.UserName} - ${item.User?.PhoneNumber || ''}`,
                    value: item.UserName,
                  } : undefined}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormCustom vCenter label="Trạng thái người dùng" isRequired>
                  <HStack className="gap-2 items-center">
                    <Image
                      size="none"
                      className="h-[90px] w-5" 
                      alt="user avatar"
                      resizeMode="cover"
                      source={require("@/assets/images/change-status.png")}
                    />
                    <VStack className="gap-5 flex-1">
                      <Text style={{
                        color: UserStatuses[UserStatusIdMap[item.BeforeStatusId]]?.color,
                      }} className="tpx-3 text-sm">
                        {UserStatuses[UserStatusIdMap[item.BeforeStatusId]]?.name || "--"}
                      </Text>
                      <FormSelect
                        selections={Object.keys(UserStatuses).map((key) => ({
                          value: UserStatuses[key].id,
                          name: UserStatuses[key].name,
                          icon: "dot",
                          iconColor: UserStatuses[key].color,
                          color: UserStatuses[key].color,
                        }))}
                        className="flex-1"
                        value={item.AfterStatusId}
                        placeholder="Chọn trạng thái"
                        onChange={(selected) => {
                          handleChange("AfterStatusId", selected?.value)
                        }}
                        selectedBackgroundColor="#FFF7ED"
                        selectedBorderColor="transparent"
                        
                      />
                    </VStack>
                  </HStack>
                </FormCustom>
              </>
            )}
            <FormInput label="Nhân viên" isRequired isDisabled value={item.Employee} bgColor="white"/>

          </VStack>
        </Container>
      </ContentContainer>
      <UploadSourceActionSheet
        show={showActionSheet}
        multiple
        close={() => setShowActionSheet(false)}
        onSelectImage={onSelectImage}
        title="Tải ảnh lên"
        allowsEditing={false}
      />
      <Carousel
        open={!!openCarousel}
        // closePosition={rightHeaderPosition}
        onClose={() => setOpenCarousel(null)}
        disabledControl
        data={(item.Urls || []).map((url: string) => ({
          uri: url,
          type: "image",
        }))}
      />
      <CommonActionSheet
        actionType="negative"
        icon={"redTrash"}
        isOpen={showDeleteImageConfirm !== null}
        onClose={() => setShowDeleteImageConfirm(null)}
        actionContent={'Xoá'}
        onActionPress={onDeleteImage}
      >
        <Container >
          <VStack className="gap-6">
            <Text>Bạn có chắc chắn muốn xóa hình ảnh này?</Text>
            <Image
              className="aspect-square w-full"
              size="none"
              alt="job image"
              source={showDeleteImageConfirm !== null && item.Urls && {uri: item.Urls[showDeleteImageConfirm]}}
            />
          </VStack>
        </Container>
      </CommonActionSheet>
      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container>
            <VStack className="gap-2">
              <HStack className="w-full gap-2">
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
              <HStack className="justify-center">
                <ConfirmDeleteButton
                  onConfirm={onDelete}
                  disabled={isNew}
                  message="Bạn có chắc chắn muốn xóa công việc này?"
                />
              </HStack>
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
