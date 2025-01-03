import { Text, HStack, SvgIcon, VStack, SvgIconButton } from "../ui";
import { getHeaderTitle } from "@react-navigation/elements";
import { NativeStackHeaderProps } from '@react-navigation/native-stack/lib/typescript/commonjs/src/types'
import { BottomTabHeaderProps } from '@react-navigation/bottom-tabs/lib/typescript/commonjs/src/types'
import { TouchableOpacity, View } from "react-native";
import { useNavigation } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { twMerge } from 'tailwind-merge';

export type ScreenHeaderProps = {
  component?: React.ReactNode;
  disableBackgroundImage?: boolean;
} & (NativeStackHeaderProps | BottomTabHeaderProps);

export default function ScreenHeader(props: ScreenHeaderProps) {
  const { options } = props;
  const { headerRightProps, headerTitleComponent, headerTitleClassName } = options as any;
  const insets = useSafeAreaInsets();
  const title = getHeaderTitle(options, '');
  const navigation = useNavigation();

  return (
    <View
      style={{
        paddingBottom: props.component ? 16 : 0,
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
      }}
    >
      <VStack className="px-4"
        style={{paddingTop: insets.top}}
      >
        <HStack className="pt-2 pb-3 items-center">
          { navigation.canGoBack() &&
            <SvgIconButton
              onPress={() => navigation.goBack()}
              name="back"
              color={'white'}
              width={28}
              height={28}
            />
          }

          {!headerTitleComponent && <Text className={twMerge("font-medium text-lg text-white flex-1 text-center", headerTitleClassName)}>
            { title }
          </Text>}
          {headerTitleComponent && headerTitleComponent()}

          {/* @ts-ignore */}
          { (!props.options.headerRight && (!props.options.showClose || navigation.canGoBack())) && <View style={{width: 28, height: 28}}/>}

          { props.options.headerRight &&
            <props.options.headerRight canGoBack={navigation.canGoBack()}
              {...(headerRightProps ?? {})}
            />
          }
          {/* @ts-ignore */}
          { props.options.showClose && navigation.canGoBack() &&
            <SvgIconButton
              onPress={() => navigation.goBack()}
              name="close"
              color={'white'}
              width={28}
              height={28}
            />
          }
        </HStack>

        {  props.component }
      </VStack>
    </View>
  );
};