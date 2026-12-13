import { useEffect, useRef, useState } from "react";
import {
  View,
  ScrollView,
  type ScrollViewInstance,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Pressable,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
import {
  Image,
  Heading,
  HStack,
  SvgIcon,
  VStack,
  Text,
  Modal,
  ModalContent,
  ModalBody,
  ModalBackdrop,
  ModalFooter,
  ModalHeader,
  ModalCloseButton,
  Center,
  ButtonText,
  Button,
} from "@/components/ui";
import React from "react";
import { measureSize } from "@/utils";
import { useEvent } from "expo";
import { useVideoPlayer, VideoView as ExpoVideoView } from "expo-video";
import { Colors } from "@/constants/Colors";
import { headerPosition } from "../commons/ScreenHeader";
import * as ImagePicker from "expo-image-picker";
import { Linking } from "react-native";

type CarouselProps = {
  open?: boolean;
  onClose?: () => void;
  closePosition?: {
    x: number;
    y: number;
  };
  activeMediaIndex?: null | number;
  disabledControl?: boolean;
  data: { uri: string; type: "image" | "video" }[];
  rightActionIcon?: string;
  onRightActionPress?: (image: {
    uri: string;
    type: "image" | "video";
  }) => void;
};

export default function Carousel(props: CarouselProps) {
  const {
    open,
    onClose,
    closePosition = { x: 342, y: 56 },
    activeMediaIndex,
    data,
    disabledControl,
    rightActionIcon,
    onRightActionPress,
  } = props;
  const [currentIndex, setCurrentIndex] = useState(activeMediaIndex || 0);
  const refScrollView = useRef<ScrollViewInstance>(null);
  const [miniImageSize, setMiniImageSize] = useState<any>({ width: 50 });
  const [startTouchX, setStartTouchX] = useState(-1);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    setCurrentIndex(activeMediaIndex || 0);

    if (activeMediaIndex) {
      refScrollView.current?.scrollTo({
        x: (activeMediaIndex || 0) * (miniImageSize.width + 8),
        animated: true,
      });
    }
  }, [activeMediaIndex]);

  const onPressPagination = (index: number) => {
    setCurrentIndex(index);
  };

  const handleNext = () => {
    let newIndex = 0;
    if (currentIndex + 1 < data.length) {
      newIndex = currentIndex + 1;
    }
    setCurrentIndex(newIndex);

    refScrollView.current?.scrollTo({
      x: newIndex * (miniImageSize.width + 8),
      animated: true,
    });
  };

  const handlePrev = () => {
    let newIndex = data.length - 1;
    if (currentIndex !== 0) {
      newIndex = currentIndex - 1;
    }
    setCurrentIndex(newIndex);
    refScrollView.current?.scrollTo({
      x: newIndex * (miniImageSize.width + 8),
      animated: true,
    });
  };

  return (
    <Modal isOpen={open} size="full" className="border-none" onClose={onClose}>
      <ModalBackdrop opacity={0.8} />
      <ModalContent className={"relative bg-black border-0 p-0 h-full bg-transdparent"}>
        <ModalBody
          className="m-0"
          contentContainerStyle={{
            height: "100%",
          }}
        >
          <View
            onTouchStart={(e) => {
              setStartTouchX(e.nativeEvent.pageX);
            }}
            onTouchEnd={(e) => {
              if (startTouchX > 0) {
                if (startTouchX - e.nativeEvent.pageX > 20) {
                  handleNext();
                } else if (e.nativeEvent.pageX - startTouchX > 20) {
                  handlePrev();
                }
              }
            }}
            className="items-center justify-center flex-1 relative"
            style={{ height: "100%" }}
          >
            {!disabledControl && (
              <TouchableOpacity
                onPress={handlePrev}
                style={{
                  height: Platform.OS === 'ios' ? '70%' : 450,
                  bottom: Platform.OS === 'ios' ? undefined : 0
                }}
                className="absolute transform items-center -translate-y-1/2 left-0 pr-7 z-50 "
              >
                <Center className="bg-white rounded p-1 ml-4 my-auto">
                  <SvgIcon name="arrowLeft" color="white" />
                </Center>
              </TouchableOpacity>
            )}

            {open && data[currentIndex || 0]?.type === "image" && (
              <Image
                alt="Image"
                resizeMode="contain"
                className="w-full h-full"
                source={data[currentIndex || 0].uri}
              />
            )}
            {open && data[currentIndex || 0]?.type === "video" && (
              <VideoView
                onUpdateVideoStatus={(status: any) =>
                  setVideoPlaying(status.isPlaying)
                }
                source={data[currentIndex || 0]}
              />
            )}
            {!disabledControl && (
              <TouchableOpacity
                onPress={handleNext}
                style={{
                  height: Platform.OS === 'ios' ? '70%' : 450,
                  bottom: Platform.OS === 'ios' ? undefined : 0
                }}
                className="absolute transform -translate-y-1/2 right-0 z-50 pl-7"
              >
                <Center className="bg-white rounded p-1 mr-4 my-auto">
                  <SvgIcon name="arrowRight" color="white" />
                </Center>
              </TouchableOpacity>
            )}
            {!disabledControl && (
              <Heading className="absolute bottom-4 z-50 text-white right-4 font-mon-bold">
                {currentIndex + 1}/{data.length}
              </Heading>
            )}
          </View>
        </ModalBody>
        <TouchableOpacity
          onPress={onClose}
          className={`absolute bg-primary-0 rounded-md backdrop-blur-sm`}
          style={{
            left: rightActionIcon
              ? headerPosition.leftButton.x
              : headerPosition.rightButton.x,
            top: rightActionIcon
              ? headerPosition.leftButton.y
              : headerPosition.rightButton.y,
          }}
        >
          <SvgIcon width={28} height={28} name={"close"} color={"white"} />
        </TouchableOpacity>
        {rightActionIcon && (
          <TouchableOpacity
            onPress={() => onRightActionPress?.(data[currentIndex])}
            className={`absolute`}
            style={{
              left: headerPosition.rightButton.x,
              top: headerPosition.rightButton.y,
            }}
          >
            <SvgIcon
              width={28}
              height={28}
              name={rightActionIcon}
              color={"white"}
            />
          </TouchableOpacity>
        )}
        {!disabledControl && (
          <ModalFooter className="bg-primary-0 pb-6">
            <HStack className="">
              <View className=" justify-center">
                <VStack className="items-center px-3 gap-1">
                  <SvgIcon name="image" color={"white"} />
                  <Text
                    className="text-white font-medium"
                    style={{ fontSize: 14, lineHeight: 18 }}
                  >
                    Thư viện
                  </Text>
                </VStack>
              </View>
              <ScrollView
                horizontal
                ref={refScrollView}
                showsHorizontalScrollIndicator={false}
              >
                <HStack className="justify-center gap-2 p-2 pt-5">
                  {data.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      className="rounded-md overflow-hidden h-[50px] w-[70px]"
                      onLayout={measureSize.bind(
                        null,
                        (size) => index === 0 && setMiniImageSize(size)
                      )}
                      style={{
                        borderWidth: 1,
                        borderColor:
                          currentIndex === index ? "white" : "transparent",
                      }}
                      onPress={() => onPressPagination(index)}
                    >
                      {item.type === "image" ? (
                        <Image
                          alt="image"
                          resizeMode="cover"
                          source={item.uri}
                        />
                      ) : (
                        <VideoThumbnail
                          isPlaying={currentIndex === index && videoPlaying}
                          source={item}
                        />
                      )}
                    </TouchableOpacity>
                  ))}
                </HStack>
              </ScrollView>
            </HStack>
          </ModalFooter>
        )}
      </ModalContent>
    </Modal>
  );
}

type VideoProps = {
  source: any;
  shouldPlay?: boolean;
  onUpdateVideoStatus?: any;
};

export const VideoView = (props: VideoProps) => {
  const { source, shouldPlay, onUpdateVideoStatus } = props;
  const width = Dimensions.get("window").width;
  const player = useVideoPlayer(source.uri, (instance) => {
    instance.loop = true;
    if (shouldPlay) instance.play();
  });
  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });
  const { error } = useEvent(player, "statusChange", { status: player.status });

  useEffect(() => {
    onUpdateVideoStatus?.({ isPlaying });
  }, [isPlaying]);

  useEffect(() => {
    if (error) console.log("Error:", error.message);
  }, [error]);

  return (
    <View style={styles.videoViewcontainer} className="relative">
      {!isPlaying && (
        <TouchableOpacity
          onPress={() => player.play()}
          className="absolute top-1/2 left-1/2 z-50 transform -translate-x-1/2 -translate-y-1/2 rounded-md p-1"
        >
          <SvgIcon
            name="pausedVideo"
            width={60}
            height={60}
            color={Colors.default.secondary}
          />
        </TouchableOpacity>
      )}
      <ExpoVideoView
        player={player}
        style={{ width: width, height: "100%" }}
        nativeControls
        contentFit="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignSelf: "stretch",
  },
  videoViewcontainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "stretch",
  },
  buttons: {
    padding: 10,
  },
});

export const VideoThumbnail = ({
  source,
  isPlaying,
  iconWidth,
  iconHeight,
}: {
  iconHeight?: number;
  iconWidth?: number;
  source: any;
  isPlaying?: boolean;
}) => {
  const player = useVideoPlayer(source.uri);
  return (
    <View style={styles.videoViewcontainer} className="relative">
      <Center className="absolute top-1/2 left-1/2 z-50 transform -translate-x-1/2 -translate-y-1/2 rounded-md p-1">
        <SvgIcon
          name={isPlaying ? "playingVideo" : "pausedVideo"}
          width={iconHeight || 14}
          height={iconWidth || 14}
          color={Colors.default.secondary}
        />
      </Center>
      {/* textureView để bo góc được trên Android; bọc pointerEvents để chạm lọt xuống nút bên ngoài */}
      <View pointerEvents="none" style={{ width: "100%", height: "100%" }}>
        <ExpoVideoView
          player={player}
          style={{ width: "100%", height: "100%" }}
          nativeControls={false}
          contentFit="cover"
          surfaceType="textureView"
        />
      </View>
    </View>
  );
};

export const SaveMediaPermissionRequest = (props: any) => {
  const { show, onClose } = props;

  return (
    <Modal isOpen={show} onClose={onClose} size="md">
      <ModalBackdrop />
      <ModalContent>
        <ModalBody>
          <VStack className="gap-6">
            <Text className="font-bold" style={{ textAlign: "center" }}>
              Quyền lưu trữ ảnh bị từ chối!
            </Text>
            <Text>
              Vui lòng cấp quyền lưu trữ trong Cài đặt để sử dụng tính năng lưu ảnh công việc vào thư viện ảnh điện thoại.
            </Text>
            <HStack className="justify-between gap-2">
              <Button action="disabled" className="" onPress={onClose}>
                <ButtonText>Huỷ</ButtonText>
              </Button>
              <Button className="flex-1" onPress={() => Linking.openSettings()}>
                <ButtonText>Mở Cài đặt</ButtonText>
              </Button>
            </HStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};