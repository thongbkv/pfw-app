import { useState } from "react";
import {
  Button,
  ButtonText,
  Center,
  Text,
  CloseIcon,
  Heading,
  Icon,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalFooter,
  VStack,
  HStack,
  SvgIconButton,
} from "../ui";
import { Colors } from "@/constants/Colors";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Container from "./Container";
import ContentContainer from "../ContentContainer";

export default function (props: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onSubmit: () => void;
  onReset: () => void;
}) {
  const { isOpen, onClose, title, children, onSubmit, onReset } = props;
  const insets = useSafeAreaInsets();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="full"
      className="border-none border-0"
    >
      <ModalBackdrop />
      <ModalContent className={"h-full p-0 border-0"}>
        <ModalHeader className="p-0">
          <View
            className="w-full p-0 m-0"
            style={{
              paddingBottom: 0,
              backgroundColor: Colors.default.primary,
            }}
          >
            <VStack className="px-4" style={{ paddingTop: insets.top }}>
              <HStack className="pt-2 pb-3 justify-between items-center">
                <SvgIconButton
                  name="back"
                  color={"white"}
                  width={28}
                  height={28}
                  onPress={onClose}
                />

                <Text className={"font-medium text-lg text-white text-center"}>
                  {title}
                </Text>

                <SvgIconButton
                  name="close"
                  color={"white"}
                  width={28}
                  height={28}
                  onPress={onClose}
                />
              </HStack>
            </VStack>
          </View>
        </ModalHeader>
        <ModalBody className="p-0 m-0 bg-[#F4F4F4]">
          <ContentContainer style={{ paddingBottom: 0 }}>
            <Container>{children}</Container>
          </ContentContainer>
        </ModalBody>
        <ModalFooter
          className="bg-white"
          style={{
            boxShadow: "0px -2px 4px 0px #0000000D",
          }}
        >
          <ContentContainer scrollable={false}>
            <Container>
              <HStack className="gap-4 px-2">
                <Button className="flex-1" onPress={onSubmit}>
                  <ButtonText>Lọc</ButtonText>
                </Button>
                <Button onPress={onReset} className="w-fit" variant="link">
                  <ButtonText className="underline font-medium">
                    Đặt lại
                  </ButtonText>
                </Button>
              </HStack>
            </Container>
          </ContentContainer>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
