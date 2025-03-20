import {Image} from 'expo-image'
import { useContext, useState } from "react";
import React, { createContext, useCallback } from 'react';
import { Text } from 'react-native';
import CommonSheet from "@/components/CommonSheet";

const useAutoHideComponent = () => {
  const { show } = useContext(AutoHideContext);
  if (!show) {
    throw new Error('useAutoHideComponent must be used within an AutoHideProvider');
  }
  return { show };
};

export default useAutoHideComponent;

export const AutoHideContext = createContext({show: ({message, onAutoClose}: {message?: string, onAutoClose?: () => void}) => {}});

export const AutoHideProvider = ({ children, duration = 1000 }: any) => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  const show = useCallback(({message = 'Bạn đã tạo/sửa thành công!', onAutoClose}: {message?: string, onAutoClose?: () => void}) => {
    setMessage(message);
    setVisible(true);
    const timeout = setTimeout(() => {
      setVisible(false);
      onAutoClose?.();
    }, duration);
    return () => clearTimeout(timeout);
  }, [duration]);

  return (
    <AutoHideContext.Provider value={{ show }}>
      {children}
      <CommonSheet isOpen={visible}>
        <Image
          alt="Icon actionsheet"
          style={{
            width: 150,
            height: 100,
          }}
          source={require("assets/images/success.png")}
        />
        <Text className='text-[16px] mt-6 mb-3'>{message}</Text>
      </CommonSheet>
    </AutoHideContext.Provider>
  );
};

