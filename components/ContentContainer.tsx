import { forwardRef, useEffect, useRef, useState } from "react";
import {
  ScrollView,
  View,
  ScrollViewProps,
  RefreshControl,
  StyleSheet,
  Platform,
} from "react-native";
import { twMerge } from "tailwind-merge";
import AnimatedLoading from "./commons/AnimatedLoading";

const defaultPaddingBottom = 40;
const ContentContainer = forwardRef(
  (
    props: ScrollViewProps & {
      scrollable?: boolean;
      avoidBottomNav?: boolean;
      avoidFloatButton?: boolean;
      onRefresh?: any;
      refreshing?: boolean;
    },
    ref: any
  ) => {
    const {
      children,
      className,
      contentContainerClassName,
      avoidBottomNav,
      avoidFloatButton,
      scrollable,
      contentContainerStyle = {},
      style = {},
      onRefresh,
      refreshing = false,
      ...restProps
    } = props;

    const Component = scrollable === false ? View : ScrollView;

    const paddingBottomContentContainer =
      scrollable !== false ? defaultPaddingBottom : 0;
    const paddingBottom = scrollable === false ? defaultPaddingBottom : 0;
    const [triggerRefreshing, setTriggerRefreshing] = useState<boolean>();

    const handleRefresh = () => {
      onRefresh?.();
      setTriggerRefreshing(!!onRefresh);
    }

    useEffect(() => {
      if (triggerRefreshing && !refreshing) {
        setTriggerRefreshing(false);
      } else {
        setTriggerRefreshing(refreshing);
      }
    }, [refreshing]);

    return (
      <>
        <Component
          ref={ref}
          className={twMerge("pt-6 w-full mx-auto bg-transparent", className)}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={["transparent"]}
              tintColor={"transparent"}
            />
          }
          showsVerticalScrollIndicator={false}
          {...restProps}
          style={{
            paddingBottom: paddingBottom,
            ...(style as any),
          }}
          contentContainerClassName={twMerge(contentContainerClassName)}
          contentContainerStyle={{
            paddingBottom: paddingBottomContentContainer,
            ...(contentContainerStyle as any),
          }}
        >
          {children}
        </Component>
        {Platform.OS === 'ios' && triggerRefreshing && (
          <View style={styles.customIndicator}>
            <AnimatedLoading />
          </View>
        )}
      </>
    );
  }
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  customIndicator: {
    position: "absolute",
    top: 30, // Điều chỉnh vị trí
    alignSelf: "center",
  },
});

export default ContentContainer;
