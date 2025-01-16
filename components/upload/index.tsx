import { View, StyleSheet, Pressable, Linking } from "react-native";
import React, { useEffect, useState } from "react";
import {
  Text,
  VStack,
  SvgIcon,
  Button,
  ButtonText,
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  HStack,
  Center,
  ActionsheetItem,
  ActionsheetItemText,
  Heading,
  Avatar,
  AvatarImage,
  Modal,
  ModalContent,
  ModalBody,
  ModalBackdrop,
} from "@/components/ui";
import { router, useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { Colors } from "@/constants/Colors";
import * as ImagePicker from "expo-image-picker";

export const UploadSourceActionSheet = (props: {
  show?: boolean;
  close: () => void;
  aspect?: [number, number];
  allowsEditing?: boolean;
  title?: string;
  onSelectImage?: (asset: ImagePicker.ImagePickerAsset[]) => void;
  multiple?: boolean;
}) => {
  const { show = false, close, onSelectImage, aspect = [1, 1], allowsEditing = true, title, multiple } = props;
  const [showCameraPermissionRequest, setShowCameraPermissionRequest] =
    useState(false);

  const [cameraPermission, requestCameraPermission] =
    ImagePicker.useCameraPermissions();

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: multiple,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: multiple ? false : allowsEditing,
      quality: 1,
      aspect,
    });

    if (!result.canceled) {
      onSelectImage && onSelectImage(result.assets);
    }
  };

  const checkCameraPermissionAndLaunchCamera = () => {
    if (cameraPermission?.granted) {
      launchCamera();
      
    } else {
      setShowCameraPermissionRequest(true);
    }
  };

  const checkCameraPermission = () => {
    if (!cameraPermission?.granted) {
      setShowCameraPermissionRequest(true);
      return false;
    }

    return true;
  };

  const launchCamera = async () => {
    close();
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing,
      cameraType: ImagePicker.CameraType.front,
      aspect,
    });

    if (!result.canceled) {
      onSelectImage && onSelectImage(result.assets);
    }
  };

  return (
    <Actionsheet isOpen={show} onClose={close} trapFocus>
      <ActionsheetBackdrop />
      <ActionsheetContent className="pt-8 px-3 pb-16">
        <HStack className="justify-between w-full px-5">
          <VStack>
            <Text className="text-base text-primary-0 font-medium">{title}</Text>
          </VStack>
          <Pressable onPress={close}>
            <SvgIcon name="close" width={28} height={28} color={Colors.default.primary} />
          </Pressable>
        </HStack>
        <VStack className="justify-center w-full mt-3">
          <ActionsheetItem
            onPressOut={close}
            className="px-5"
            onPress={pickImageAsync}
          >
            <SvgIcon name="image" width={20} height={20} />
            <ActionsheetItemText className="ml-2">
              <Text className="color-primary">
                Chọn ảnh từ thư viện
              </Text>
            </ActionsheetItemText>
          </ActionsheetItem>
          <ActionsheetItem
            onPress={checkCameraPermissionAndLaunchCamera}
            className="px-5"
            // onPressOut={close}
          >
            <SvgIcon name="camera" width={20} height={20} />
            <ActionsheetItemText className="ml-2">
              <Text className="color-primary">Chụp ảnh mới</Text>
            </ActionsheetItemText>
          </ActionsheetItem>
        </VStack>
      </ActionsheetContent>
      <CameraPermissionRequest
        permission={cameraPermission}
        show={showCameraPermissionRequest}
        onClose={() => setShowCameraPermissionRequest(false)}
        requestPermission={requestCameraPermission}
        launchCamera={launchCamera}
      />
    </Actionsheet>
  );
};

const CameraPermissionRequest = (props: any) => {
  const { show, onClose, requestPermission, permission, launchCamera } = props;

  const permissionHandler = async () => {
    if (permission) {
      if (
        permission.status === ImagePicker.PermissionStatus.DENIED &&
        !permission.canAskAgain
      ) {
        await Linking.openSettings();
      } else if (permission.status === ImagePicker.PermissionStatus.DENIED ||  permission.status === ImagePicker.PermissionStatus.UNDETERMINED) {
        const requestResult = await requestPermission();
        if (requestResult.granted) {
          launchCamera();
        }
      } else {
        launchCamera();
      }
    }

    onClose();
  };

  return (
    <Modal isOpen={show} onClose={onClose} size="md">
      <ModalBackdrop />
      <ModalContent>
        <ModalBody>
          <VStack className="gap-6">
            <Text style={{ textAlign: "center" }}>
              Tính năng cần sử dụng máy ảnh
            </Text>
            <Button className="w-fit block" onPress={permissionHandler}>
              <ButtonText>Cho phép</ButtonText>
            </Button>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};