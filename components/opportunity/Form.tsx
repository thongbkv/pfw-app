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
import { useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { useNavigation } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { buildings, users } from "@/api/sampleData";
import { opportunityLevels } from "@/constants/opportunity";
import { headerOptions } from "@/app/(private)/_layout";

export default function OpportunityForm(props: { mode: "edit" | "detail" }) {
  const [item, setItem] = useState<any>({});
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();
  const navigation = useNavigation();
  const [showConfirmAvatar, setShowConfirmAvatar] = useState<any>();
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined
  );
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [showConfirmDeleteAvatar, setShowConfirmDeleteAvatar] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { show: showToast } = useToast();
  const isViewing = props.mode === "detail";

  const handleDeleteAvatar = () => {
    setShowConfirmDeleteAvatar(false);
    setSelectedImage(undefined);
    setItem({ ...item, avatar: null });
    // handleUpdate({done: () => {
    //   // reload();
    // }})
  };

  const handleShowConfirmAvatar = (image: any) => {
    navigation.setOptions({
      ...headerOptions,
      headerShown: false,
    });
    setShowConfirmAvatar(image);
  };

  const handleCloseConfirmAvatar = () => {
    navigation.setOptions({
      ...headerOptions,
      headerShown: true,
    });
    setShowConfirmAvatar(null);
  };

  const handleSubmitConfirmAvatar = (image: any) => {
    setSelectedImage(image);
    handleCloseConfirmAvatar();
    setUploading(true);
    uploadMedia(image)
      .then((response: any) => {
        setUploading(false);
        if (response.Urls[0]) {
          setItem({ ...item, avatar: response.Urls[0].Url });
          // handleChange('Avatar', response.Urls[0].Url);
          // handleUpdate({done: () => {
          //   // reload();
          // }})
        }
      })
      .catch((e) => {
        setUploading(false);
        showToast({ message: e.message });
      });
  };

  if (showConfirmAvatar) {
    return (
      <ConfirmAvatar
        imageAsset={showConfirmAvatar}
        onClose={handleCloseConfirmAvatar}
        onSubmit={(image: any) => handleSubmitConfirmAvatar(image)}
      />
    );
  }

  return (
    <FormContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <CommonAccordion title={"Thông tin cơ hội"}>
            <Container className="py-6">
              <VStack className="gap-6">
                <FormInput label="Mã cơ hội" isDisabled value={"CH000102"} />
                <FormSearchableSelect
                  label="Người dùng"
                  selections={users.map((user: any) => ({
                    name: `${user.FullName} - ${user.PhoneNumber}`,
                    value: user.UserName,
                  }))}
                  clearable
                  isRequired
                  isDisabled={isViewing}
                  placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                  onChange={(selected) => {
                    setItem({ ...item, userName: selected?.value });
                  }}
                  value={item.userName}
                />
                <FormSelect
                  label="Giai đoạn cơ hội"
                  selections={Object.keys(opportunityLevels).map((key) => {
                    return {
                      value: key,
                      name: opportunityLevels[key].name,
                    };
                  })}
                  value={item.levelOpp}
                  placeholder="Chọn giai đoạn"
                  clearable
                  isDisabled={isViewing}
                  isRequired
                  onChange={(selected) => {
                    const newItem = {
                      ...item,
                      levelOpp: selected?.value,
                    };
                    setItem(newItem);
                  }}
                />
                {item.levelOpp === "thatBai" && (
                  <FormSelect
                    label="Lý do thất bại"
                    selections={[
                      { name: "Khách tìm được phòng qua bên khác", value: "1" },
                    ]}
                    value={item.reason}
                    placeholder="Chọn lý do"
                    clearable
                    isDisabled={isViewing}
                    isRequired
                    onChange={(selected) => {
                      const newItem = {
                        ...item,
                        reason: selected?.value,
                      };
                      setItem(newItem);
                    }}
                  />
                )}
                <FormInput
                  isRequired
                  label="Giá trị cơ hội"
                  value={item.oppValue}
                  className="flex-1"
                  isDisabled={isViewing}
                  type="number"
                  onChange={(value) => setItem({ ...item, oppValue: value })}
                  rightSlot={
                    <SvgIcon name="vnd" color={isViewing ? Colors.default.disableText : Colors.default.primary} />
                  }
                />
                <FormDate
                  label="Ngày thu tiền dự kiến"
                  isDisabled={isViewing}
                  isRequired
                />
                <FormInput label="Mã tiền thu" isRequired isDisabled value={"TT000016"} />
                {isViewing && <FormInput
                  isRequired
                  label="Giá trị tiền thu"
                  value={100000}
                  className="flex-1"
                  isDisabled={isViewing}
                  type="number"
                  rightSlot={
                    <SvgIcon name="vnd" color={isViewing ? Colors.default.disableText : Colors.default.primary} />
                  }
                />}
                {isViewing && <FormDate
                  label="Ngày thu tiền thực tế"
                  isDisabled={isViewing}
                  isRequired
                />}
                { isViewing &&
                  <FormSearchableSelect
                    isRequired
                    label={"Toà nhà"}
                    selections={buildings.map((item: any) => ({
                      name: item.Name,
                      value: item.Id,
                    }))}
                    isDisabled
                    clearable
                    onChange={(selected) => {
                      setItem({ ...item, buildingId: selected?.value });
                    }}
                    value={1}
                  />
                }
                { isViewing &&
                  <FormSearchableSelect
                    isRequired
                    label={"Tên phòng"}
                    isDisabled
                    clearable
                  />
                }
                <FormInput label="Nhân viên" isRequired isDisabled value={"trangvm"} />
              </VStack>
            </Container>
          </CommonAccordion>
          <CommonAccordion title={"Nhu cầu người dùng"}>
            <Container className="py-6">
              <VStack className="gap-6">
                <FormSelect
                  label="Số người ở"
                  isDisabled={isViewing}
                  selections={[1, 2, 3, 4, 5, 6].map((key) => {
                    return {
                      value: key.toString(),
                      name: key.toString(),
                    };
                  })}
                />
                <FormInput label="Khu vực" isRequired isDisabled={isViewing} />
                <FormInput label="Thông tin khác" isDisabled={isViewing} />
              </VStack>
            </Container>
          </CommonAccordion>
        </VStack>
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
            <HStack>
              <Button variant="link" action="negative" className="flex-1 mt-4">
                <ButtonText className="font-medium text-base underline">
                  Xoá
                </ButtonText>
              </Button>
            </HStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
