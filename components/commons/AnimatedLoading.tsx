import { Colors } from "@/constants/Colors";
import { HStack, SvgIcon, Text } from "../ui";
import { Animated, View } from "react-native";
import { useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

export default function AnimatedLoading(props: {
  size?: number;
  className?: string;
}) {
  const defaultSize = props.size ?? 30;
  const [scales, maxSize] = useAnimationEffect(defaultSize);

  return (
    <HStack className={twMerge("gap-1 items-center justify-center", props.className)}>
      <AnimatedItem
        scale={scales[0]}
        maxSize={maxSize}
        color={Colors.default.secondary}
      />
      <AnimatedItem
        scale={scales[1]}
        maxSize={maxSize}
        color={Colors.default.primary}
      />
      <AnimatedItem
        scale={scales[2]}
        maxSize={maxSize}
        color={Colors.default.secondary}
      />
      <AnimatedItem
        scale={scales[3]}
        maxSize={maxSize}
        color={Colors.default.primary}
      />
    </HStack>
  );
}

function AnimatedItem(props: {
  scale: Animated.Value;
  color: string;
  maxSize: number;
}) {
  return (
    <View
      className="justify-center items-center"
      style={{
        width: props.maxSize,
        height: props.maxSize,
      }}
    >
      <Animated.View
        style={{
          transform: [
            {
              scale: props.scale,
            },
          ],
        }}
      >
        <SvgIcon
          name="loadingElement"
          color={props.color}
          width={props.maxSize}
          height={props.maxSize}
        />
      </Animated.View>
    </View>
  );
}

function useAnimationEffect(defaultSize: number): [Animated.Value[], number] {
  const maxSize = defaultSize;

  const scales = [
    useRef(new Animated.Value(0.5)).current,
    useRef(new Animated.Value(0.5)).current,
    useRef(new Animated.Value(0.5)).current,
    useRef(new Animated.Value(0.5)).current,
  ];

  const smaller = (index: number) => {
    return Animated.timing(scales[index], {
      toValue: 0.5,
      duration: 750,
      useNativeDriver: true,
    });
  };

  const bigger = (index: number) => {
    return Animated.timing(scales[index], {
      toValue: 1,
      duration: 750,
      useNativeDriver: true,
    });
  };

  const start = (
    index: number,
    delay: number,
    interval: number,
  ) => {

    Animated.sequence([
      Animated.delay(delay),
      Animated.loop(
        Animated.sequence([
          bigger(index),
          smaller(index),
          Animated.delay(interval),
        ])
      ),
    ]).start();
  };

  useEffect(() => {
    start(0, 0, 1000);
    start(1, 200, 1000);
    start(2, 400, 1000);
    start(3, 600, 1000);
  }, []);

  return [scales, maxSize];
}
