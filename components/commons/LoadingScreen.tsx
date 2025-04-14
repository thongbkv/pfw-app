import { View } from "react-native";
import { Center, Modal, ModalBackdrop, ModalBody, ModalContent } from "../ui";
import AnimatedLoading from "./AnimatedLoading";
import { useState } from "react";

// export default function () {
//   return (
//     <Center className="w-full h-full">
//       <AnimatedLoading/>
//     </Center>
//   )
// }

const LoadingScreen = (props: { show?: boolean, mode?: 'light' | 'dark' }) => {
  const { show, mode } = props;

  return (
    <Modal isOpen={show} size="full" className="border-none">
      <ModalBackdrop style={{ backgroundColor: mode === 'dark' ? 'black' : 'white' }} opacity={mode === 'dark' ? 0.7 : 1} />
      <ModalContent className={"relative border-0 p-0 h-full bg-transparent shadow-none"}>
        <ModalBody
          className="m-0"
          contentContainerStyle={{
            height: "100%",
          }}
        >
          <Center className="w-full h-full">
            <AnimatedLoading />
          </Center>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default LoadingScreen;
