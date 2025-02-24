import { uploadMedia } from "@/api/main/uploader";
import { buildings, staffs, users } from "@/api/sampleData";
import CommonActionSheet from "@/components/CommonActionSheet";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCustom from "@/components/FormCustom";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import FormTextarea from "@/components/FormTextarea";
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
} from "@/components/ui";
import { UploadSourceActionSheet } from "@/components/upload";
import { Colors } from "@/constants/Colors";
import { JobTypes } from "@/constants/job";
import useToast from "@/hooks/useToast";
import { ConfirmDeleteButton, handleLoadBuildingsSelections } from "@/utils";
import * as ImagePicker from "expo-image-picker";

import React, { useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function NewJob() {
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [item, setItem] = useState<any>({});
  const [uploading, setUploading] = useState(false);
  const { show: showToast } = useToast();
  const [openCarousel, setOpenCarousel] = useState<string>();
  const [openLocation, setOpenLocation] = useState(false);
  const [showDeleteImageConfirm, setShowDeleteImageConfirm] = useState<number | null>(null);

  const onSelectImage = async (assets: ImagePicker.ImagePickerAsset[]) => {
    setUploading(true);

    try {
      const response: any = await uploadMedia(assets);
      setUploading(false);
      setItem({ ...item, images: response.Urls });
    } catch (error: any) {
      setUploading(false);
      showToast({ message: error.message });
    }
  };

  const onDeleteImage = () => {
    item.images = item.images.filter((img: any, index: number) => index !== showDeleteImageConfirm);
    setItem({...item});
    setShowDeleteImageConfirm(null)
  }

  return (
    <FormContainer>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Loại công việc"
              selections={Object.keys(JobTypes).map((key) => {
                return {
                  value: key,
                  name: JobTypes[key].name,
                };
              })}
              value={item.jobType}
              placeholder="Chọn loại công việc"
              isRequired
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  jobType: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            {item.jobType === "khaoSatPhong" && (
              <FormSearchableSelect
                isRequired
                label={"Toà nhà"}
                loadSelections={handleLoadBuildingsSelections}
                clearable
                onChange={(selected) => {
                  setItem({ ...item, buildingId: selected?.value });
                }}
                value={item.buildingId}
                selectedBackgroundColor="white"
                inputBackgroundColor="white"
              />
            )}
            <FormInput multiline label="Nội dung" bgColor="white" />
            <FormCustom label="Hình ảnh" isRequired>
              <TouchableOpacity onPress={() => setShowActionSheet(true)}>
                <HStack className="gap-1 items-center">
                  <SvgIcon
                    name="upload"
                    color={
                      item.images?.length
                        ? Colors.default.primary
                        : Colors.default.secondary
                    }
                  />
                  <Text
                    style={{
                      color: item.images?.length
                        ? Colors.default.primary
                        : Colors.default.secondary,
                    }}
                    className="text-secondary-0 underline font-medium text-base"
                  >
                    {!item.images?.length
                      ? "Nhấp vào đây để đăng ảnh"
                      : "Đăng thêm ảnh"}
                  </Text>
                </HStack>
              </TouchableOpacity>
            </FormCustom>
            {!!item.images?.length && (
              <Grid
                className="gap-2"
                _extra={{
                  className: "grid-cols-3",
                }}
              >
                {item.images?.map((image: any, index: number) => (
                  <GridItem
                    key={index}
                    className="relative"
                    _extra={{
                      className: "col-span-1",
                    }}
                  >
                    <TouchableOpacity
                      onPress={() => setOpenCarousel(image.Url)}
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
                      source={{ uri: image.Url }}
                    />
                  </GridItem>
                ))}
              </Grid>
            )}

            {item.jobType === "khaoSatPhong" && (
              <FormCustom vCenter label="Check-in" isRequired>
                <TouchableOpacity onPress={() => setOpenLocation(true)}>
                  <Text
                    style={{
                      color: item.address
                        ? Colors.default.primary
                        : Colors.default.secondary,
                    }}
                    className="text-secondary-0 underline font-medium text-base"
                  >
                    {!item.address ? "Nhấp vào đây" : item.address}
                  </Text>
                </TouchableOpacity>
                <CurrentLocationActionSheet
                  title="Check-in"
                  actionLabel="Check-in"
                  onChange={(address) => setItem({ ...item, address })}
                  isOpen={openLocation}
                  onClose={() => setOpenLocation(false)}
                />
              </FormCustom>
            )}
            <FormSearchableSelect
              isRequired
              label="Người dùng"
              selections={users.map((user: any) => ({
                name: `${user.FullName} - ${user.PhoneNumber}`,
                value: user.UserName,
              }))}
              clearable
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              onChange={(selected) => {
                setItem({ ...item, userId: selected?.value });
              }}
              value={item.userId}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormInput
              label="Nhân viên"
              bgColor="white"
              isDisabled
              isRequired
              value={"trangvm"}
            />
          </VStack>
        </Container>
      </ContentContainer>
      <UploadSourceActionSheet
        show={showActionSheet}
        multiple
        close={() => setShowActionSheet(false)}
        onSelectImage={onSelectImage}
        title="Tải ảnh lên"
      />
      <Carousel
        open={!!openCarousel}
        // closePosition={rightHeaderPosition}
        onClose={() => setOpenCarousel(null)}
        disabledControl
        data={[{ type: "image", uri: openCarousel || "" }]}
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
              source={showDeleteImageConfirm !== null && item.images && {uri: item.images[showDeleteImageConfirm]?.Url}}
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
                <Button className="flex-1 py-3">
                  <ButtonText className="font-medium">Lưu</ButtonText>
                </Button>
                <Button variant="outline" className="flex-1 py-3">
                  <ButtonText className="font-medium">Huỷ</ButtonText>
                </Button>
              </HStack>
              <HStack className="justify-center">
                <ConfirmDeleteButton
                  // onConfirm={onDelete}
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
