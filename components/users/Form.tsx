import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import { FormContainer } from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCheckbox from "@/components/FormCheckbox";
import FormDate from "@/components/FormDate";
import FormImage from "@/components/FormImage";
import FormInput from "@/components/FormInput";
import FormPhone from "@/components/FormPhone";
import FormRadio from "@/components/FormRadio";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import {
  FormControl,
  FormControlLabel,
  HStack,
  VStack,
  Text,
  Button,
  ButtonText,
  SvgIcon,
  Avatar,
  AvatarImage,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useAddressV2 } from "@/hooks/useAddressV2";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "expo-image";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { UploadSourceActionSheet } from "@/components/upload";
import CommonActionSheet from "@/components/CommonActionSheet";
import { headerOptions } from "@/app/(private)/_layout";
import {
  formatDate,
  handleLoadBuildingsSelections,
  handleLoadStaffSelections,
  handleLoadStreetsSelections,
  handleLoadWardsSelections,
} from "@/utils";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import FormSearchableMultiSelect from "../FormSearchableMultiSelect";
import useFormUser from "@/hooks/useFormUser";
import { useDataSync } from "@/hooks/useDataSync";
import { loadAllData } from "@/hooks/utils";
import { getGroups } from "@/api/main/group";
import { loadTargetAreas } from "@/api/main/address";
import useAutoHideComponent from "@/hooks/useSuccess";
import { useAppContext } from "@/lib/app/Provider";

export default function UserForm(props: { type: "user" | "staff" }) {
  const { type } = props;
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const { profileData, isLoading } = useAppContext();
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
  } = useFormUser(params.username as string, { type });
  const { markOutdated } = useDataSync();
  const mode = !!params.id ? "edit" : "new";
  // const [item, setItem] = useState<any>({});
  const {
    cities,
    districts,
    fetchDistricts,
  } = useAddressV2();
  const navigation = useNavigation();
  const [showConfirmAvatar, setShowConfirmAvatar] = useState<any>();
  const [selectedImage, setSelectedImage] = useState<string | undefined>(
    undefined
  );
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [showConfirmDeleteAvatar, setShowConfirmDeleteAvatar] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { show: showToast } = useToast();
  const [officeOptionData, setOfficeOptionData] = useState<any>({
    loading: true,
  });
  const [groupOptionData, setGroupOptionData] = useState<any>({
    loading: false,
  });
  const [targetAreasData, setTargetAreasData] = useState<any>({
    loading: false,
  });
  const { show: showSucess } = useAutoHideComponent();

  useEffect(() => {
    if (item.CityId) {
      fetchDistricts(item.CityId);
    }
  }, [item.CityId]);

  const loadWardsSelections = useCallback((keyword?: string) => {
    if (!item.CityId) {
      return Promise.resolve([]);
    }
    return handleLoadWardsSelections(keyword, item.CityId, item.DistrictId);
  }, [item.CityId, item.DistrictId])

  const loadStreetsSelections = useCallback((keyword?: string) => {
    if (!item.CityId) {
      return Promise.resolve([]);
    }
    return handleLoadStreetsSelections(keyword, item.CityId, item.DistrictId);
  }, [item.CityId, item.DistrictId])

  useEffect(() => {
    loadAllData({
      params: { TypeId: 2 },
      fetchHandler: getGroups,
      listKey: "lstGroup",
    })
      .then((data: any[]) => {
        setOfficeOptionData({
          options: data.map((item) => ({ name: item.Name, value: item.Id })),
          loading: false,
        });
      })
      .catch((err) => {
        setOfficeOptionData({ loadError: err.message, loading: false });
      });
  }, []);

  useEffect(() => {
    if (item.OfficeId) {
      setGroupOptionData({ loading: true });
      loadAllData({
        params: { ParentId: item.OfficeId },
        fetchHandler: getGroups,
        listKey: "lstGroup",
      })
        .then((data: any[]) => {
          setGroupOptionData({
            options: data.map((item) => ({ name: item.Name, value: item.Id })),
            loading: false,
          });
        })
        .catch((err) => {
          setGroupOptionData({ loadError: err.message, loading: false });
        });
    } else {
      setGroupOptionData({ loading: false });
    }
  }, [item.OfficeId]);

  useEffect(() => {
    loadTargetAreas()
      .then((data: any) => {
        setTargetAreasData({
          options: data.map((item: any) => ({
            name: item.Name,
            value: item.Id.toString(),
          })),
          loading: false,
        });
      })
      .catch((err) => {
        setTargetAreasData({ loadError: err.message, loading: false });
      });
  }, []);

  useEffect(() => {
    if (type === "user" && params.is_import) {
      if (item.Id) {
        if (profileData?.UserName) {
          handleChange("Manager", profileData.UserName);
        }
      } else {
        if (profileData?.UserName) {
          const data = JSON.parse(params.data);
          item.Id = data.Id;
          item.FullName = data.FullName;
          item.PhoneNumber = data.PhoneNumber;
          item.TargetArea = data.TargetArea;
          item.Mobile = data.Mobile;
          item.RoleIds = data.RoleIds;
          item.SourceId = data.SourceId;
          handleChange("Manager", profileData.UserName);
        }
      }
    }
  }, [item.UserName, profileData?.UserName]);

  const handleDeleteAvatar = () => {
    setShowConfirmDeleteAvatar(false);
    setSelectedImage(undefined);
    handleChange("Avatar", null);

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
          handleChange("Avatar", response.Urls[0].Url);
        }
      })
      .catch((e) => {
        setUploading(false);
        showToast({ message: e.message });
      });
  };

  const onSubmit = () => {
    handleSubmit({
      extraData: { TypeId: type === "user" ? 1 : type === "staff" ? 2 : 0 },
      mode,
      onDone: (res) => {
        console.log("Submit response:", res);
        showSucess({
          onAutoClose: () => {
            router.back();
          },
        });
        markOutdated(`${type}-list`);
        markOutdated(`user-import-list`);
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: true,
    });
  };

  const handleCancel = () => {
    router.back();
  };

  const rolesOptions = useMemo(
    () =>
      (item.Roles || []).map((role: any) => ({
        name: role.Text,
        value: role.Value,
        disabled: role.Disabled,
      })),
    [item.Roles]
  );

  const gendersOptions = useMemo(
    () =>
      (item.Genders || []).map((gender: any) => ({
        name: gender.Text,
        value: gender.Value,
        disabled: gender.Disabled,
      })),
    [item.Genders]
  );

  const sourceOptions = useMemo(
    () =>
      (item.SourceTypes || []).map((source: any) => ({
        name: source.Name,
        value: source.Id,
      })),
    [item.SourceTypes]
  );

  const isEditing = !!params.username;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;
  const isAdmin = profileData?.RoleIds?.includes("Admin");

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
    <FormContainer loading={loading || uploading}>
      <KeyboardAvoidingView
        enabled={Platform.OS === "ios"}
        keyboardVerticalOffset={110}
        behavior="padding"
        style={{ flex: 1 }}
      >
        <ContentContainer
          className="flex-grow"
          onRefresh={isEditing ? reload : undefined}
          refreshing={loading}
        >
          <VStack className="gap-6">
            <CommonAccordion title={"Thông tin cá nhân"}>
              <Container className="py-6">
                <VStack className="gap-6">
                  <FormInput
                    label="Họ và tên"
                    isRequired
                    value={item.FullName}
                    onChange={(value) => handleChange("FullName", value)}
                  />
                  <FormCheckbox
                    isRequired
                    label="Vai trò"
                    value={item.RoleIds}
                    onChange={(values) => handleChange("RoleIds", values)}
                    selections={rolesOptions}
                  />
                  {type === "staff" && (
                    <>
                      <FormSelect
                        label="Văn phòng"
                        value={item.OfficeId}
                        isRequired
                        placeholder="Chọn văn phòng"
                        clearable
                        selections={officeOptionData.options || []}
                        loading={officeOptionData.loading}
                        loadError={officeOptionData.loadError}
                        onChange={(selected) =>
                          handleChange("OfficeId", selected?.value)
                        }
                      />
                      <FormSelect
                        label="Nhóm"
                        isRequired
                        value={item.TeamId}
                        clearable
                        placeholder="Chọn nhóm"
                        selections={groupOptionData.options || []}
                        loading={groupOptionData.loading}
                        loadError={groupOptionData.loadError}
                        onChange={(selected) =>
                          handleChange("TeamId", selected?.value)
                        }
                      />
                    </>
                  )}
                  {type === "user" && (
                    <>
                      {item.RoleIds?.includes("Management") && (
                        <>
                          <VStack className="gap-2">
                            {/* <FormSearchableSelect
                        label="Chủ nhà/Chủ đầu tư"
                        onChange={(selected) => {
                          item.owner = item.owner || [];
                          item.owner.push(selected);
                          // setItem({...item, owner: [...item.owner]zz})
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
                      </HStack>)} */}
                          </VStack>
                          <VStack className="gap-2">
                            <FormSearchableSelect
                              label="Toà nhà quản lý"
                              onChange={(selected) => {
                                item.BuildingIds = item.BuildingIds || [];
                                item.BuildingIds.push(selected.value);
                                item.Buildings = item.Buildings || [];
                                item.Buildings.push({
                                  Id: selected.value,
                                  Name: selected.name,
                                });
                                handleChange("BuildingIds", item.BuildingIds);
                              }}
                              loadSelections={handleLoadBuildingsSelections}
                              className="flex-1"
                              placeholder="Tìm tòa nhà theo tên, địa chỉ"
                              clearable
                            />
                            {item.Buildings?.map((o: any, index: number) => (
                              <HStack
                                key={index}
                                className="justify-between rounded p-2 bg-primary-0"
                              >
                                <Text className="text-white">{o.Name}</Text>
                                <TouchableOpacity
                                  onPress={() => {
                                    item.BuildingIds = item.BuildingIds.filter(
                                      (id: number) =>
                                        id.toString() !== o.Id.toString()
                                    );
                                    item.Buildings = item.Buildings.filter(
                                      (b: any) =>
                                        b.Id.toString() !== o.Id.toString()
                                    );
                                    handleChange(
                                      "BuildingIds",
                                      item.BuildingIds
                                    );
                                  }}
                                >
                                  <SvgIcon name="close" color={"white"} />
                                </TouchableOpacity>
                              </HStack>
                            ))}
                          </VStack>
                        </>
                      )}
                    </>
                  )}
                  <FormPhone
                    label="Số điện thoại chính"
                    value={item.PhoneNumber}
                    isRequired
                    onChange={(value) => handleChange("PhoneNumber", value)}
                  />
                  <FormPhone
                    label="Số điện thoại phụ"
                    value={item.Mobile}
                    onChange={(value) => handleChange("Mobile", value)}
                  />
                  <FormInput
                    label="Email"
                    keyboardType="email-address"
                    value={item.Email}
                    onChange={(value) => handleChange("Email", value)}
                  />
                  <FormDate
                    type="date"
                    label="Ngày sinh"
                    value={item.BirthDay ? formatDate(item.BirthDay) : null}
                    onChange={(value) =>
                      handleChange(
                        "BirthDay",
                        formatDate(value, {
                          valueFormat: DATE_FORMAT,
                          outputFormat: UPDATE_DATE_FORMAT,
                        })
                      )
                    }
                  />
                  <FormRadio
                    label="Giới tính"
                    isRequired
                    value={item.GenderId?.toString()}
                    onChange={(value) => handleChange("GenderId", value)}
                    selections={gendersOptions}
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
                      item.StreetId = null;
                      handleChange("CityId", item.CityId);
                    }}
                    value={item.CityId}
                  />
                  <FormSearchableSelect
                    label="Quận/Huyện"
                    value={item.DistrictId}
                    clearable
                    selections={districts.map(
                      (district: any) => ({
                        name: district.Name,
                        value: district.Id,
                      })
                    )}
                    onChange={(selected) => {
                      item.DistrictId = selected?.value;
                      item.WardId = null;
                      item.StreetId = null;
                      handleChange("DistrictId", item.DistrictId);
                    }}
                  />
                  <FormSearchableSelect
                    label="Phường/Xã"
                    value={item.WardId ? { name: item.WardName, value: item.WardId } : undefined}
                    loadSelections={loadWardsSelections}
                    onChange={(selected) => {
                      console.log("selected", selected);
                      item.WardId = selected?.value;
                      item.WardName = selected?.name;
                      item.StreetId = null;
                      handleChange("WardId", item.WardId);
                    }}
                    clearable
                  />
                  <FormSearchableSelect
                    label="Đường/Phố"
                    value={item.StreetId ? { name: item.StreetName, value: item.StreetId } : undefined}
                    loadSelections={loadStreetsSelections}
                    clearable
                    onChange={(selected) => {
                      item.StreetId = selected?.value;
                      item.StreetName = selected?.name;
                      handleChange("StreetId", item.StreetId);
                    }}
                  />
                  <FormInput
                    label="Số nhà"
                    value={item.StreetNumber}
                    onChange={(value) => handleChange("StreetNumber", value)}
                  />
                  <FormInput
                    label="Số CCCD"
                    value={item.CCCD}
                    onChange={(value) => handleChange("CCCD", value)}
                  />
                  <FormDate
                    label="Ngày cấp"
                    type="date"
                    value={item.DateOfCCCD ? formatDate(item.DateOfCCCD) : null}
                    onChange={(value) =>
                      handleChange(
                        "DateOfCCCD",
                        formatDate(value, {
                          valueFormat: DATE_FORMAT,
                          outputFormat: UPDATE_DATE_FORMAT,
                        })
                      )
                    }
                  />
                  <FormInput
                    label="Nơi cấp"
                    value={item.PlaceOfCCCD}
                    onChange={(value) => handleChange("PlaceOfCCCD", value)}
                  />
                  <FormImage
                    value={item.FrontOfCCCD}
                    onChange={(value) => handleChange("FrontOfCCCD", value)}
                    label="Ảnh CCCD Mặt trước"
                    blankIcon="identity"
                    buttonLabel="Tải ảnh lên"
                  />
                  <FormImage
                    value={item.BackOfCCCD}
                    onChange={(value) => handleChange("BackOfCCCD", value)}
                    label="Ảnh CCCD Mặt sau"
                    blankIcon="identity"
                    buttonLabel="Tải ảnh lên"
                  />
                  {profileData?.RoleIds?.includes("Admin") ? (
                    <>
                      <FormSearchableSelect
                        label="Người giới thiệu (Affiliate)"
                        loadSelections={handleLoadStaffSelections}
                        defaultLoadSelection
                        value={
                          item.AffiliateName
                            ? {
                              name: item.AffiliateName,
                              value: item.AffiliateName,
                            }
                            : null
                        }
                        placeholder="Tìm theo họ tên, tên đăng nhập"
                        clearable
                        onChange={(selected) =>
                          handleChange("AffiliateName", selected?.value)
                        }
                      />

                      <FormSearchableSelect
                        label="Nhân viên quản lý"
                        loadSelections={handleLoadStaffSelections}
                        defaultLoadSelection
                        value={
                          item.Manager
                            ? { name: item.Manager, value: item.Manager }
                            : null
                        }
                        placeholder="Tìm theo họ tên, tên đăng nhập"
                        clearable
                        onChange={(selected) =>
                          handleChange("Manager", selected?.value)
                        }
                      />
                    </>
                  ) : (
                    <>
                      <FormInput
                        label="Người giới thiệu (Affiliate)"
                        value={item.AffiliateName}
                        isDisabled
                      />
                      <FormInput
                        label="Nhân viên quản lý"
                        value={item.Manager}
                        isDisabled
                      />
                    </>
                  )}
                  <FormSearchableMultiSelect
                    value={(item.TargetArea || "")
                      .split(",")
                      .filter((id: string) => id.length)}
                    onChange={(selected) =>
                      handleChange(
                        "TargetArea",
                        selected.map((it: any) => it.value).join(",")
                      )
                    }
                    selections={targetAreasData.options}
                    label="Khu vực quan tâm"
                    isRequired
                  />
                  <FormSelect
                    isRequired
                    label="Nguồn"
                    selections={sourceOptions}
                    value={item.SourceId}
                    placeholder="Chọn nguồn"
                    isDisabled={
                      isEditing &&
                      [1, 2, 3, 4, 7, 8, 9, 10].includes(
                        originalItem?.SourceId || 0
                      ) &&
                      !isAdmin
                    }
                    clearable
                    onChange={(selected) =>
                      handleChange("SourceId", selected?.value)
                    }
                  />
                </VStack>
              </Container>
            </CommonAccordion>
            <CommonAccordion title={"Thông tin tài khoản"}>
              <Container className="py-6">
                <VStack className="gap-6">
                  <FormInput
                    label="Tên đăng nhập"
                    isRequired
                    isDisabled={isEditing || !isAdmin}
                    value={item.UserName}
                    onChange={(value) => handleChange("UserName", value)}
                  />
                  <FormInput
                    type="password"
                    label="Mật khẩu"
                    isRequired
                    isDisabled={isEditing || !isAdmin}
                    value={item.Password}
                    onChange={(value) => handleChange("Password", value)}
                  />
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
                        {item.Avatar ? (
                          <HStack className="justify-between">
                            <Image
                              source={item.Avatar}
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
                                <ButtonText className="underline">
                                  Xoá
                                </ButtonText>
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
                    isDisabled={isAdmin ? false : true}
                    value={item.IsActive ? "active" : "blocked"}
                    onChange={(value) =>
                      handleChange(
                        "IsActive",
                        value === "active" ? true : false
                      )
                    }
                    selections={[
                      {
                        name: "Hoạt động",
                        value: "active",
                      },
                      {
                        name: "Đã khoá",
                        value: "blocked",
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
        <ConfirmDeleteContent currentAvatarUri={{ uri: item.Avatar }} />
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
              <Button
                className="flex-1 py-3"
                disabled={!canSubmit}
                onPress={onSubmit}
                action={canSubmit ? "primary" : "disabled"}
              >
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button
                onPress={handleCancel}
                variant="outline"
                className="flex-1 py-3"
              >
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
