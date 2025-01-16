import {
  View,
  StyleSheet,
  Pressable,
  Dimensions,
  TouchableOpacity,
  Image,

} from "react-native";
import React, { useState } from "react";
import {
  VStack,
  SvgIcon,
  Button,
  ButtonText,
  HStack,
} from "@/components/ui";
import { UploadSourceActionSheet } from "../upload";

export default function ConfirmAvatar(props: any) {
  const [openUploadActionSheet, setOpenUploadActionSheet] = useState(false);
  const [imageAsset, setImageAsset] = useState(props.imageAsset);

  const handleSubmit = () => {
    props.onSubmit?.(imageAsset)
  };

  const handleReSelect = () => {
    setOpenUploadActionSheet(true);
  };

  return (
    <View style={styles.container} className="bg-white">
      <HStack className="absolute z-50 w-full mt-24 justify-end ">
        <TouchableOpacity onPress={() => props.onClose?.()} className="p-4 mr-2">
          <SvgIcon name="close" width={28} height={28} color={"white"} />
        </TouchableOpacity>
      </HStack>
      <View style={styles.containerr}>
        <View style={styles.backgroundOverlay} className="absolute aspect-square">
          <Image
            style={styles.backgroundImage}
            alt="Image"
            resizeMode="cover"
            className="aspect-square w-full h-full "
            source={imageAsset}
          />
        </View>
        <View style={styles.circleContainer} className="aspect-square">
          <Image
            style={styles.circleImage}
            alt="Image"
            resizeMode="cover"
            className="aspect-square w-full h-full "
            source={imageAsset}
          />
        </View>
      </View>

      <View style={styles.footer} className="bg-bg-1 px-4 py-6 rounded-[12px]">
        <VStack className="mx-auto gap-2 w-full">
          <Button className="mt-1 py-3" onPress={handleSubmit}>
            <ButtonText>Xác nhận</ButtonText>
          </Button>
          <Button
            className="mt-1 py-3"
            variant="outline"
            onPress={handleReSelect}
          >
            <ButtonText className="font-medium">Chọn ảnh khác</ButtonText>
          </Button>
        </VStack>
      </View>
      <UploadSourceActionSheet
        show={openUploadActionSheet}
        close={() => setOpenUploadActionSheet(false)}
        onSelectImage={(image) => {
          setImageAsset(image[0])
        }}
        title="Tải ảnh lên"
      />
    </View>
  );
}

const { width } = Dimensions.get("window");
const circleSize = width;
const styles = StyleSheet.create({
  footer: {
    marginTop: "auto",
    alignItems: "center",
  },
  container: {
    flex: 1,
  },
  containerr: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  backgroundOverlay: {
    opacity: 0.5,
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
  },
  circleContainer: {
    width: circleSize,
    height: circleSize,
    borderRadius: circleSize / 2,
    overflow: "hidden",
  },
  circleImage: {
    width: "100%",
    height: "100%",
  },
});
