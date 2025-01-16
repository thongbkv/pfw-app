import { TouchableOpacity, View } from "react-native";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from "./ui/form-control";
import { Text } from "./ui/text";
import { Button, ButtonText, Center, HStack, SvgIcon, Image, ButtonSpinner } from "./ui";
import { Colors } from "@/constants/Colors";
import { UploadSourceActionSheet } from "./upload";
import { useState } from "react";
import Carousel from "./gallery/Carousel";
import React from "react";
import * as ImagePicker from "expo-image-picker";
import { uploadMedia } from "@/api/main/uploader";
import useToast from "@/hooks/useToast";

type FormImageProps = {
  buttonLabel?: string;
  updateButtonLabel?: string;
  blankIcon?: string;
  blankText?: string;
  label?: string;
  onChange?: (value: ImagePicker.ImagePickerAsset | undefined) => any;
  placeholder?: string;
  isRequired?: boolean;
  value?: any;
  isReadOnly?: boolean;
  isDisabled?: boolean;
  className?: string;
  blankIconColor?: string;
  containerStyle?: any;
};

export default function FormImage(props: FormImageProps) {
  const {
    label,
    buttonLabel,
    blankIcon,
    blankText,
    onChange,
    isRequired,
    isReadOnly,
    isDisabled,
    value,
    className,
    updateButtonLabel,
    containerStyle,
  } = props;
  const [openUpload, setOpenUpload] = useState(false);
  const [openCarousel, setOpenCarousel] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { show: showToast } = useToast();

  const onSelectImage = async (asset: ImagePicker.ImagePickerAsset[]) => {
    setUploading(true);

    try {
      const response: any = await uploadMedia(asset[0]);
      setUploading(false);
      onChange?.(response.Urls[0].Url);
    } catch (error: any) {
      setUploading(false);
      showToast({message: error.message})
    }
  }

  return (
    <FormControl
      className={`${className || ""} gap-1`}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      isDisabled={isDisabled}
    >
      {!!label?.length && (
        <FormControlLabel>
          <FormControlLabelText className="text-sm">
            <Text className="text-sm font-normal">{label}</Text>
          </FormControlLabelText>
        </FormControlLabel>
      )}
      <View style={containerStyle} className="border rounded-xl relative p-2 h-[230px] border-base-color">
        <Center className="bg-bg-3 h-full rounded gap-[10px]">
          {value && (
            <Image source={value} alt="image" className="w-full h-full" />
          )}
          {!value && !!blankIcon && (
            <SvgIcon
              name={blankIcon}
              color={props.blankIconColor ?? Colors.default.disableText}
            />
          )}
          {!value && !!blankText && (
            <Text className="text-disabled-text">{blankText}</Text>
          )}
        </Center>
        {value && (
          <>
            <TouchableOpacity
              onPress={() => setOpenCarousel(true)}
              className="absolute rounded p-1 bg-white"
              style={{ bottom: 12, left: 12 }}
            >
              <SvgIcon name="fullScreen" color={Colors.default.primary} />
            </TouchableOpacity>
            {!isDisabled && <TouchableOpacity
              onPress={() => onChange?.(undefined)}
              className="absolute rounded p-1 bg-white"
              style={{ right: 12, bottom: 12 }}
            >
              <SvgIcon name="trash" color={Colors.default.primary} />
            </TouchableOpacity>}
          </>
        )}
      </View>
      {!isDisabled && <Button
        className="mt-2 w-full"
        action={value ? "primary" : "secondary"}
        variant={value ? "outline" : "solid"}
        onPress={() => setOpenUpload(true)}
        isDisabled={uploading}
      >
        <HStack className="gap-2 items-center">
          <ButtonText style={{color: value ? Colors.default.primary : 'white'}} className="font-medium">{value ? updateButtonLabel || 'Tải ảnh khác' : buttonLabel}</ButtonText>
          {uploading ? <ButtonSpinner color={value ? Colors.default.primary : 'white'}/> : <SvgIcon name="upload" color={value ? Colors.default.primary : 'white'} />}
        </HStack>
      </Button>}
      <Carousel
        open={openCarousel}
        // closePosition={rightHeaderPosition}
        onClose={() => setOpenCarousel(false)}
        disabledControl
        data={[{ type: "image", uri: value }]}
      />
      <UploadSourceActionSheet
        title="Tải ảnh lên"
        allowsEditing={false}
        show={openUpload}
        close={() => setOpenUpload(false)}
        onSelectImage={onSelectImage}
      />
    </FormControl>
  );
}
