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
import { UserRoles, UserSources } from "@/constants/user";
import { useAddress } from "@/hooks/useAddress";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { useNavigation } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { headerOptions } from "@/app/(private)/_layout";
import { StaffRoles } from "@/constants/staff";
import { formatDate } from "@/utils";
import { DATE_FORMAT, DATETIME_FORMAT } from "@/constants/formats";
import FormSearchableMultiSelect from "../FormSearchableMultiSelect";
import { buildings, staffs, users } from "@/api/sampleData";

export default function UserForm(props: { type: "tenant" | "staff" }) {
  const { type } = props;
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
      <KeyboardAvoidingView enabled={Platform.OS === 'ios'} keyboardVerticalOffset={110} behavior="padding" style={{ flex: 1 }}>
      <ContentContainer className="flex-grow">
        <VStack className="gap-6">
          <CommonAccordion title={"Thông tin cá nhân"}>
            <Container className="py-6">
              <VStack className="gap-6">
                <FormInput label="Họ và tên" isRequired />
                {type === "staff" && (
                  <>
                    <FormCheckbox
                      isRequired
                      label="Vai trò"
                      value={item.roles}
                      onChange={(values) => setItem({ ...item, roles: values })}
                      selections={Object.keys(StaffRoles).map((key) => ({
                        name: StaffRoles[key].name,
                        value: key,
                      }))}
                    />
                    <FormSelect
                      label="Văn phòng"
                      selections={[{ name: "Bình Thạnh", value: "Bình Thạnh" }]}
                      value={item.office}
                      placeholder="Chọn văn phòng"
                      clearable
                      isRequired
                      onChange={(selected) => {
                        const newItem = {
                          ...item,
                          office: selected?.value,
                        };
                        setItem(newItem);
                      }}
                    />
                    <FormSelect
                      label="Nhóm"
                      selections={[{ name: "Ngân Hà", value: "nh" }]}
                      value={item.source}
                      placeholder="Chọn nhóm"
                      clearable
                      isRequired
                      onChange={(selected) => {
                        const newItem = {
                          ...item,
                          source: selected?.value,
                        };
                        setItem(newItem);
                      }}
                    />
                  </>
                )}
                {type === "tenant" && (
                  <>
                    <FormCheckbox
                      isRequired
                      label="Vai trò"
                      value={item.roles}
                      onChange={(values) => setItem({ ...item, roles: values })}
                      selections={Object.keys(UserRoles).map((key) => ({
                        name: UserRoles[key].name,
                        value: key,
                      }))}
                    />
                    {(item.roles?.includes('chuDauTu') || item.roles?.includes('quanLyToaNha')) && <><VStack className="gap-2">
                      <FormSearchableSelect
                        label="Chủ nhà/Chủ đầu tư"
                        onChange={(selected) => {
                          item.owner = item.owner || [];
                          item.owner.push(selected);
                          setItem({...item, owner: [...item.owner]})
                        }}
                        selections={users.map((user) => ({
                          name: `${user.FullName} - ${user.PhoneNumber}`,
                          value: user.UserName,
                        }))}
                        className="flex-1"
                        placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                        clearable
                      />
                      {item.owner?.map((o: any, index: number) => <HStack key={index} className="justify-between rounded p-2 bg-secondary-0">
                        <Text className="text-white">{o.name}</Text>
                        <TouchableOpacity onPress={() => setItem({...item, owner: item.owner.filter((io: any) => o.value !== io.value)})}><SvgIcon name="close" color={'white'}/></TouchableOpacity>
                      </HStack>)}
                    </VStack>
                    <VStack className="gap-2">
                      <FormSearchableSelect
                        label="Toà nhà quản lý"
                        onChange={(selected) => {
                          item.buildings = item.buildings || [];
                          item.buildings.push(selected);
                          setItem({...item, buildings: [...item.buildings]})
                        }}
                        selections={buildings.map((building) => ({
                          name: `${building.Name}`,
                          value: building.Id.toString(),
                        }))}
                        className="flex-1"
                        placeholder="Tìm tòa nhà theo tên, địa chỉ"
                        clearable
                      />
                      {item.buildings?.map((o: any, index: number) => <HStack key={index} className="justify-between rounded p-2 bg-primary-0">
                        <Text className="text-white">{o.name}</Text>
                        <TouchableOpacity onPress={() => {setItem({...item, buildings: item.buildings.filter((io: any) => o.value !== io.value)})}}><SvgIcon name="close" color={'white'}/></TouchableOpacity>
                      </HStack>)}
                    </VStack></>}
                  </>
                )}
                <FormPhone label="Số điện thoại chính" isRequired />
                <FormPhone label="Số điện thoại phụ" />
                <FormInput label="Email" keyboardType="email-address" />
                <FormDate
                  value={item.birthday}
                  type="date"
                  label="Ngày sinh" onChange={(time) => setItem({...item, birthday: time})} />
                <FormRadio
                  label="Giới tính"
                  isRequired
                  selections={[
                    {
                      name: "Nam",
                      value: "nam",
                    },
                    {
                      name: "Nữ",
                      value: "nu",
                    },
                    {
                      name: "Khác",
                      value: "khac",
                    },
                  ]}
                />
                <FormSearchableSelect
                  isRequired
                  label="Tỉnh/TP"
                  selections={cities.map((city: any) => ({
                    name: city.Name,
                    value: city.Id,
                  }))}
                  clearable
                  onChange={(selected) => {
                    item.CityId = selected?.value;
                    item.DistrictId = null;
                    item.WardId = null;
                    setItem({ ...item });
                  }}
                  value={item.CityId}
                />
                <FormSearchableSelect
                  label="Quận/Huyện"
                  value={item.DistrictId}
                  clearable
                  selections={idToCity[item.CityId]?.districts?.map(
                    (district: any) => ({
                      name: district.Name,
                      value: district.Id,
                    })
                  )}
                  onChange={(selected) => {
                    item.DistrictId = selected?.value;
                    item.WardId = null;
                    setItem({ ...item });
                  }}
                />
                <FormSearchableSelect
                  label="Phường/Xã"
                  value={item.WardId}
                  selections={idToDistrict[item.DistrictId]?.wards?.map(
                    (ward: any) => ({ name: ward.Name, value: ward.Id })
                  )}
                  onChange={(selected) => {
                    setItem({ ...item, WardId: selected?.value });
                  }}
                  clearable
                />
                <FormSearchableSelect
                  label="Đường/Phố"
                  value={item.WardId}
                  selections={idToDistrict[item.DistrictId]?.wards?.map(
                    (ward: any) => ({ name: ward.Name, value: ward.Id })
                  )}
                  clearable
                  onChange={(selected) => {
                    setItem({ ...item, WardId: selected?.value });
                  }}
                />
                <FormInput label="Số nhà" />
                <FormInput label="Số CCCD" />
                <FormDate label="Ngày cấp" type="date"/>
                <FormInput label="Nơi cấp" />
                <FormImage
                  value={item.CCCC1}
                  onChange={(value) => setItem({ ...item, CCCC1: value })}
                  label="Ảnh CCCD Mặt trước"
                  blankIcon="identity"
                  buttonLabel="Tải ảnh lên"
                />
                <FormImage
                  value={item.CCCC2}
                  onChange={(value) => setItem({ ...item, CCCC2: value })}
                  label="Ảnh CCCD Mặt sau"
                  blankIcon="identity"
                  buttonLabel="Tải ảnh lên"
                />
                <FormSearchableMultiSelect
                  value={item.staffs}
                  onChange={(selected) => setItem({...item, staffs: selected.map((sel: any) => sel.value)})}
                  selections={staffs.map(staff => ({name: `${staff.UserName}`, value: staff.UserName}))}
                  label="Nhân viên quản lý"
                  isRequired
                />
                <FormSelect
                  isRequired
                  label="Nguồn"
                  selections={Object.keys(UserSources).map((key) => {
                    return {
                      value: key,
                      name: UserSources[key].name,
                    };
                  })}
                  value={item.source}
                  placeholder="Chọn nguồn"
                  clearable
                  onChange={(selected) => {
                    const newItem = {
                      ...item,
                      source: selected?.value,
                    };
                    setItem(newItem);
                  }}
                />
              </VStack>
            </Container>
          </CommonAccordion>
          <CommonAccordion title={"Thông tin tài khoản"}>
            <Container className="py-6">
              <VStack className="gap-6">
                <FormInput label="Tên đăng nhập" isRequired />
                <FormInput type="password" label="Mật khẩu" isRequired />
                <FormControl className={`gap-1 `}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <FormControlLabel
                      style={{
                        width: "28%",
                      }}
                    >
                      <Text className="text-sm">Ảnh đại diện</Text>
                    </FormControlLabel>
                    <View
                      style={{
                        width: "70%",
                      }}
                    >
                      {item.avatar ? (
                        <HStack className="justify-between">
                          <Image
                            source={item.avatar}
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 12,
                            }}
                          />
                          <HStack className="gap-6">
                            <Button
                              variant="link"
                              onPress={() => setShowActionSheet(true)}
                            >
                              <ButtonText className="underline">
                                Tải ảnh khác
                              </ButtonText>
                            </Button>
                            <Button
                              onPress={() => setShowConfirmDeleteAvatar(true)}
                              action="negative"
                              variant="link"
                            >
                              <ButtonText className="underline">Xoá</ButtonText>
                            </Button>
                          </HStack>
                        </HStack>
                      ) : (
                        <Button
                          variant="outline"
                          className="flex-1 py-3"
                          onPress={() => setShowActionSheet(true)}
                        >
                          <ButtonText className="font-medium">
                            Tải ảnh lên
                          </ButtonText>
                          <SvgIcon
                            name="upload"
                            color={Colors.default.primary}
                          />
                        </Button>
                      )}
                    </View>
                  </View>
                </FormControl>
                <FormRadio
                  label="Trạng thái hoạt động"
                  isRequired
                  selections={[
                    {
                      name: "Hoạt động",
                      value: "active",
                    },
                    {
                      name: "Đã khoá",
                      value: "locked",
                    },
                  ]}
                />
              </VStack>
            </Container>
          </CommonAccordion>
        </VStack>
      </ContentContainer>
      </KeyboardAvoidingView>
      <UploadSourceActionSheet
        show={showActionSheet}
        close={() => setShowActionSheet(false)}
        onSelectImage={(image) => {
          handleShowConfirmAvatar(image[0]);
        }}
        title="Tải ảnh lên"
      />
      <CommonActionSheet
        actionType="negative"
        icon={"redTrash"}
        isOpen={showConfirmDeleteAvatar}
        onClose={() => setShowConfirmDeleteAvatar(false)}
        actionContent="Xoá"
        onActionPress={handleDeleteAvatar}
      >
        <ConfirmDeleteContent currentAvatarUri={{ uri: item.avatar }} />
      </CommonActionSheet>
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
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}

const ConfirmDeleteContent = (props: any) => {
  return (
    <VStack className="justify-center w-full gap-7">
      <HStack className="items-center justify-center gap-4">
        <Avatar size="xl" className="rounded-3xl">
          <AvatarImage
            alt="avatar"
            source={props.currentAvatarUri}
            resizeMode="stretch"
            className="rounded-3xl"
          />
        </Avatar>
        <SvgIcon name="next" color={Colors.default.primary} />

        <Avatar size="xl" className="rounded-3xl">
          <AvatarImage
            alt="avatar"
            source={require("assets/images/default-avatar.png")}
            resizeMode="stretch"
            className="rounded-3xl"
          />
        </Avatar>
      </HStack>
      <Text className="text-base">
        Bạn có chắc chắn muốn xóa ảnh đại diện hiện tại? Ảnh đại diện mới của
        bạn sẽ là ảnh đại diện mặc định của Phòngtốt.
      </Text>
    </VStack>
  );
};
