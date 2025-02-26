import { Text, HStack, SvgIcon, VStack, SvgIconButton } from "../ui";
import { getHeaderTitle } from "@react-navigation/elements";
import { NativeStackHeaderProps } from '@react-navigation/native-stack/lib/typescript/commonjs/src/types'
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs/lib/typescript/commonjs/src/types'
import { TouchableOpacity, View } from "react-native";
import { useNavigation, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { twMerge } from 'tailwind-merge';
import { Colors } from "@/constants/Colors";
import { measurePagePosition } from "@/utils";

export type ScreenHeaderProps = {
  component?: React.ReactNode;
  disableBackgroundImage?: boolean;
} & (NativeStackHeaderProps | BottomTabHeaderProps);

export default function ScreenHeader(props: ScreenHeaderProps) {
  const { options } = props;
  const { headerRightProps, headerTitleComponent, headerTitleClassName } = options as any;
  const insets = useSafeAreaInsets();
  const title = getHeaderTitle(options, '');
  const navigation = useRouter();

  return (
    <View
      style={{
        paddingBottom: props.component ? 16 : 0,
        backgroundColor: Colors.default.primary,
      }}
      onLayout={measurePagePosition.bind(null, (pos) =>
        {
          headerPosition.height = pos.height
        }
      )}
    >
      <VStack className="px-4"
        style={{paddingTop: insets.top}}
      >
        <HStack className="pt-2 pb-3 items-center">
          { navigation.canGoBack() &&
            <SvgIconButton
              onPress={() => navigation.back()}
              name="back"
              color={'white'}
              width={28}
              height={28}
              onLayout={measurePagePosition.bind(null, (pos) =>
                {
                  headerPosition.leftButton = pos
                }
              )}
            />
          }

          {!headerTitleComponent && <Text className={twMerge("font-medium text-lg text-white flex-1 text-center", headerTitleClassName)}>
            { title }
          </Text>}
          {headerTitleComponent && headerTitleComponent()}

          {/* @ts-ignore */}
          {/* { (!props.options.headerRight && (!props.options.showClose || navigation.canGoBack())) && <View style={{width: 28, height: 28}}/>} */}

          { props.options.headerRight &&
            <props.options.headerRight canGoBack={navigation.canGoBack()}
              {...(headerRightProps ?? {})}
            />
          }
          {/* @ts-ignore */}
          { !props.options.headerRight && props.options.showClose && navigation.canGoBack() &&
            <SvgIconButton
              onPress={() => navigation.back()}
              name="close"
              color={'white'}
              width={28}
              height={28}
              onLayout={measurePagePosition.bind(null, (pos) =>
                {
                  headerPosition.rightButton = pos
                }
              )}
            />
          }
        </HStack>

        {  props.component }
      </VStack>
    </View>
  );
};

export const headerPosition = {
  height: 0,
  leftButton: {
    x: 0,
    y: 0
  },
  rightButton: {
    x: 0,
    y: 0
  },
}