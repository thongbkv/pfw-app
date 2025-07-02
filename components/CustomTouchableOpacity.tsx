import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';

const CustomTouchableOpacity: React.FC<TouchableOpacityProps> = (props) => {
  return (
    <TouchableOpacity
      {...props}
      hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
    >
      {props.children}
    </TouchableOpacity>
  );
};

export default CustomTouchableOpacity;