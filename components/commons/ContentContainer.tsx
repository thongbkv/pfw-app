import { forwardRef } from "react";
import { ScrollView, View, ScrollViewProps } from "react-native";
import { twMerge } from 'tailwind-merge'

const defaultPaddingBottom = 36;
const ContentContainer = forwardRef((props: ScrollViewProps & {
  scrollable?: boolean;
  avoidBottomNav?: boolean;
  avoidFloatButton?: boolean;
}, ref: any) => {
  const { children, className, contentContainerClassName, avoidBottomNav, avoidFloatButton, scrollable, contentContainerStyle = {}, style = {}, ...restProps } = props;

  const Component = scrollable === false ? View : ScrollView;

  const paddingBottomNav = avoidBottomNav ? 28 : 0;
  const paddingFloatButton = avoidFloatButton ? 48 : 0;

  // const paddingBottomContentContainerClassName = scrollable !== false ? `pb-${defaultPaddingBottom + paddingBottomNav + paddingFloatButton}` : '';
  // const paddingBottomClassName = `pb-${defaultPaddingBottom + paddingBottomNav + paddingFloatButton}`;

  const paddingBottomContentContainer = scrollable !== false ? defaultPaddingBottom + paddingBottomNav + paddingFloatButton : 0;
  const paddingBottom = scrollable === false ? defaultPaddingBottom + paddingBottomNav + paddingFloatButton : 0;

  return (
    <Component
      ref={ref}
      className={twMerge('max-w-[840px] px-4 pt-4 w-full mx-auto bg-transparent', className)}
      showsVerticalScrollIndicator={false}
      { ...restProps }
      style={{
        paddingBottom: paddingBottom,
        ...(style as any)
      }}
      contentContainerClassName={twMerge( contentContainerClassName)}
      contentContainerStyle={{
        paddingBottom: paddingBottomContentContainer,
        ...(contentContainerStyle as any)
      }}
    >
      { children }
    </Component>
  )
})

export default ContentContainer;