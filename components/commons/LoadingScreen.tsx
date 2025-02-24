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

const LoadingScreen = (props: { show?: boolean }) => {
  const { show } = props;

  return (
    <Modal isOpen={show} size="full" className="border-none">
      <ModalBackdrop className={'bg-white'} opacity={1} />
      <ModalContent className={"relative border-0 p-0 h-full bg-transparent"}>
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
