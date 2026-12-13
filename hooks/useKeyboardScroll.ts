import { useRef, useEffect, useState } from 'react';
import {
  type ScrollViewInstance,
  type TextInputInstance,
  Keyboard,
  Dimensions,
} from 'react-native';

export const useKeyboardScroll = () => {
  const scrollViewRef = useRef<ScrollViewInstance>(null);
  const inputRefs = useRef<Record<string, TextInputInstance>>({});
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [scrollOffsetData, setScrollOffsetData] = useState({offset: 0});

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height)
      const focusedInput = Object.entries(inputRefs.current).find(
        ([_, input]) => input.isFocused?.()
      );
      if (focusedInput) {
        const [, input] = focusedInput;
        scrollToInput(input, e.endCoordinates.height)
      }
    });

    return () => keyboardDidShowListener.remove();
  }, []);

  const scrollToInput = (input: TextInputInstance, keyboardHeight: number) => {
    input.measureInWindow((x, y, width, height) => {
      const screenHeight = Dimensions.get('window').height;
      const inputBottom = y + height;
      const visibleArea = screenHeight - keyboardHeight;

      if (inputBottom > visibleArea) {
        const scrollToY = scrollOffsetData.offset + (inputBottom - visibleArea) + 20 + height;
        scrollViewRef.current?.scrollTo({ y: scrollToY, animated: true });
      }
    });
  }

  const handleScroll = (event: any) => {
    scrollOffsetData.offset = event.nativeEvent.contentOffset.y
    setScrollOffsetData(scrollOffsetData);
  };

  const handleKeyPress = (e: any) => {
      // if (e.nativeEvent.key === 'Enter') {
      scrollToInput(e.currentTarget, keyboardHeight);
      // }
    };

  const registerInputRef = (id: string) => (ref: TextInputInstance | null) => {
    if (ref) inputRefs.current[id] = ref;
  };

  return { scrollViewRef, registerInputRef, handleKeyPress, handleScroll };
};