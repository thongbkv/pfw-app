import React, { useState } from "react";

import { COLOR } from "@/constants/Colors";
import { SvgIcon } from "../svg-icon";
import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
} from "../modal";
import { Text } from "../text";
import dayjs from "dayjs";
const customParseFormat = require("dayjs/plugin/customParseFormat");
dayjs.extend(customParseFormat);

type PickerModalProps = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  header?: string;
};

const PickerModal = (props: PickerModalProps) => {
  const { open, onClose, children, header } = props;

  return (
    <Modal
      size="lg"
      isOpen={open}
      onClose={onClose}
    >
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader className="gap-2 items-start">
          <Text className="font-bold">{header}</Text>
          <ModalCloseButton>
            <SvgIcon name="close" color={COLOR.base} />
          </ModalCloseButton>
        </ModalHeader>
        <ModalBody
          className="mb-0"
          contentContainerClassName="gap-4 space-between flex-row items-center"
        >
          {children}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default PickerModal;