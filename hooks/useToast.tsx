import { AlertCircleIcon, Divider, Icon, Toast, ToastTitle, useToast } from "@/components/ui";
import { useState } from "react";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function() {
  const toast = useToast();
  const [toastId, setToastId] = useState("0");
  const insets = useSafeAreaInsets();

  const show = ({message}: {message: string}) => {
    if (!toast.isActive(toastId)) {
      showNewToast({message});
    }
  };
  const showNewToast = ({message}: {message: string}) => {
    const newId = Math.random().toString();
    setToastId(newId);
    toast.show({
      id: newId,
      placement: "top",
      duration: 3000,
      render: ({ id }) => {
        const uniqueToastId = "toast-" + id;
        return (
          <Toast
            action="error"
            nativeID={uniqueToastId}
            style={{top: Platform.OS === 'ios' ? 0 : insets.top}}
            className="px-5 py-3 gap-4 w-full shadow-soft-1 items-center flex-row"
          >
            <Icon
              as={AlertCircleIcon}
              color="#991b1b"
              fill="white"
              className="fill-typography-100 stroke-none"
            />
            <Divider
              orientation="vertical"
              className="h-[30px] bg-outline-200"
            />
            <ToastTitle>{message}</ToastTitle>
          </Toast>
        );
      },
    });
  };
  return {
    show
  }
}
