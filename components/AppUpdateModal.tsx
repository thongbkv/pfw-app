import { Modal, View } from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { useAppUpdate } from "@/hooks/useAppUpdate";

const TEAL = "#2AC6C5"; // secondary-500
const NAVY = "#00597F"; // headline

// Soft waves in the card's top-left corner.
function Waves() {
  return (
    <Svg
      width={200}
      height={140}
      viewBox="0 0 200 140"
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <Path
        d="M0 0H190C130 14 98 26 68 56C44 80 22 92 0 140Z"
        fill={TEAL}
        opacity={0.1}
      />
      <Path
        d="M0 0H150C106 8 82 18 56 40C34 59 16 66 0 92Z"
        fill={TEAL}
        opacity={0.18}
      />
    </Svg>
  );
}

function DownloadBadge() {
  return (
    <Svg width={132} height={104} viewBox="0 0 132 104">
      <Defs>
        <LinearGradient id="updateBadge" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#E4F9F9" />
          <Stop offset="1" stopColor="#B9F0EF" />
        </LinearGradient>
      </Defs>
      <Circle cx={62} cy={56} r={46} fill="url(#updateBadge)" />
      <Path
        d="M62 33V62M51 52L62 63L73 52M39 66V76H85V66"
        stroke={NAVY}
        strokeWidth={6.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M99 15L102 7M106 23L113 17M111 34H119"
        stroke={TEAL}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function AppUpdateModal() {
  const { status, message, openStore, dismiss } = useAppUpdate();
  if (status === "none") return null;
  const force = status === "force";

  return (
    <Modal
      transparent
      animationType="fade"
      visible
      // Android back button: closes the soft prompt, ignored for force.
      onRequestClose={force ? () => {} : dismiss}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-4">
        <View className="w-full max-w-[400px] items-center overflow-hidden rounded-3xl bg-white px-4 pb-6 pt-7">
          <Waves />
          <DownloadBadge />
          <Heading
            size="xl"
            className="mt-4 text-center text-headline"
          >
            Đã có phiên bản mới!
          </Heading>
          <Text className="mt-3 px-4 text-center text-base leading-6 text-typography-600">
            {message}
          </Text>
          <Button
            action="secondary"
            variant="solid"
            size="xl"
            className="mt-6 w-full"
            onPress={openStore}
          >
            <ButtonText>Cập nhật ngay</ButtonText>
          </Button>
          {!force && (
            <Button
              action="default"
              variant="link"
              size="md"
              className="mt-3 px-6"
              onPress={dismiss}
            >
              <ButtonText className="text-typography-600 underline">
                Để sau
              </ButtonText>
            </Button>
          )}
        </View>
      </View>
    </Modal>
  );
}
