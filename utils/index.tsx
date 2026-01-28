import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text"
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { useState } from 'react';
import { Alert, Share, Linking, Platform } from 'react-native';
import { PHONE_REGEX } from '@/constants'
import dayjs, { Dayjs } from 'dayjs';
import { DATE_FORMAT } from '@/constants/formats';
import * as Clipboard from 'expo-clipboard';
import CommonActionSheet from '@/components/CommonActionSheet';
import { buildings } from "@/api/sampleData";
import { getBuildingSelections } from "@/api/main/building";
const _ = require('lodash');
import { v4 as uuidv4 } from 'uuid';
import { getStaffsByKeywords, getUsersByKeywords } from "@/api/main/user";
import { getApartmentsByBuildingId } from "@/api/main/reminder";
import { loadStreets, loadWards } from "@/api/main/address";

/**
 * Get height from onLayout callback
 *
 * ```js
 * onLayout={measureHeight.bind(null, (height: number) => {})}
 * ```
 *
 * @param callback
 * @param event
 */
export const measureHeight = (callback: (height: number) => any, event: any) => {
  const { x, y, height, width } = event.nativeEvent.layout;
  (event.target ?? event.nativeEvent.target).measure(
    (
      x: number,
      y: number,
      width: number,
      height: number,
      pageX: number,
      pageY: number
    ) => {
      callback(height);
    }
  );
}

/**
 * Get pageY from onLayout callback
 *
 * ```js
 * onLayout={measurePageY.bind(null, (pageY: number) => {})}
 * ```
 *
 * @param callback
 * @param event
 */
export const measurePageY = (callback: (pageY: number) => any, event: any) => {
  const { x, y, height, width } = event.nativeEvent.layout;
  (event.target ?? event.nativeEvent.target).measure(
    (
      x: number,
      y: number,
      width: number,
      height: number,
      pageX: number,
      pageY: number
    ) => {
      callback(pageY);
    }
  );
}

/**
 * Return width and height of a element
 * @param callback
 * @param event
 */
export const measureSize = (callback: (size: { width: number, height: number }) => any, event: any) => {
  const { x, y, height, width } = event.nativeEvent.layout;

  callback({
    width,
    height,
  })
}

/**
 * Return pageX, pageY, width and heigh
 *
 * @param callback
 * @param event
 */
export const measurePagePosition = (callback: (layout: { x: number, y: number, width: number, height: number }) => any, event: any) => {
  (event.target ?? event.nativeEvent.target).measure(
    (
      x: number,
      y: number,
      width: number,
      height: number,
      pageX: number,
      pageY: number
    ) => {
      callback({
        x: pageX,
        y: pageY,
        width,
        height,
      });
    }
  );
}

/**
 *
 * @example
 *
 * ```js
 * const elementRef = React.createRef()
 *
 * const pageY = measureRefPageY((pageY) => setPageY(pageY), ref.current)
 * ```
 * @param callback
 * @param event
 * @param ref
 */
export const measureRefPageY = (callback: (pageY: number) => any, ref: any) => {
  ref?.measure?.(
    (
      x: number,
      y: number,
      width: number,
      height: number,
      pageX: number,
      pageY: number
    ) => {
      callback(pageY);
    }
  );
}

/**
 * Return width and height of a element ref
 *
 * @param callback
 * @param event
 */
export const measureRefSize = (callback: (size: { width: number, height: number }) => any, ref: any) => {
  ref?.measure?.(
    (
      x: number,
      y: number,
      width: number,
      height: number,
      pageX: number,
      pageY: number
    ) => {
      callback({
        width,
        height,
      });
    }
  );
}

export const numberFormat = (value: number | string | undefined) => {
  if (value === 0) return '0'
  if (!value) return value;

  return new Intl.NumberFormat('vi-VI').format(Number(String(value)?.replaceAll(/[^\d\-\.,]/g, '')) || 0)
}

export const currencyFormat = (value: number | string | undefined) => {
  if (value === null || value === undefined) return value;
  return `${numberFormat(value)}đ`
}

export const calculateDiscountPercent = (price: number, discountPrice?: number | null) => {
  return Math.round((price - (discountPrice || price)) * 100 / price);
}

export const isEqual = (value1: any, value2: any) => _.isEqual(value1, value2);

export const openLink = (url: string) => WebBrowser.openBrowserAsync(url);

type ShareOptions = {
  content: any,
  options?: any
}

export const share = async ({ content }: ShareOptions) => {
  try {
    const result = await Share.share({
      message: content.message,
    });
  } catch (error: any) {
    Alert.alert(error.message);
  }
};

export const validatePhone = (phone: string) => !!phone?.match(PHONE_REGEX);

export const formatPhoneNumber = (phone: string) => {
  const cleaned = phone.replace(/\D/g, '');

  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{4})(\d{3})(\d{3})/, '$1.$2.$3');
  } else if (cleaned.length === 11) {
    return cleaned.replace(/(\d{4})(\d{3})(\d{4})/, '$1.$2.$3');
  } else {
    return phone;
  }
}

export const formatDate = (value: string | Dayjs, options?: { valueFormat?: string, outputFormat?: string }) => {
  const date = typeof (value) === 'string' ? dayjs(value, options?.valueFormat) : value;

  return value ? date.format(options?.outputFormat || DATE_FORMAT) : value;
}

// DD/MM/YYYY
export const formatDateVi = (value: string | Dayjs, options?: { showYear?: boolean }) => {
  const date = typeof (value) === 'string' ? dayjs(value, DATE_FORMAT) : value;
  const dayOfWeek = date.day() + 1;
  const dateString = options?.showYear ? date.format('DD/MM/YYYY') : date.format('DD/MM');
  let dayOfWeekString = 'Thứ ';

  switch (dayOfWeek) {
    case 1:
      dayOfWeekString = 'Chủ nhật'
      break;

    default:
      dayOfWeekString += dayOfWeek;
      break;
  }

  return `${dayOfWeekString}, ${dateString}`
}

export const callNumber = (phone: string) => {
  let phoneNumber = phone;
  if (Platform.OS !== 'android') {
    phoneNumber = `telprompt:${phone}`;
  }
  else {
    phoneNumber = `tel:${phone}`;
  }
  Linking.canOpenURL(phoneNumber)
    .then(supported => {
      if (!supported) {
        Alert.alert('Không thể gọi thoại');
      } else {
        return Linking.openURL(phoneNumber);
      }
    })
    .catch(err => console.log(err));
};

export const validateEmail = (email: string) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

export const copyToClipboard = (text: string) => {
  return Clipboard.setStringAsync(text);
};

export const ConfirmDeleteButton = (props: { disabled?: boolean, onConfirm?: () => void; message?: string, triggerLabel?: string }) => {
  const { message, onConfirm, triggerLabel, disabled } = props;
  const [show, setShow] = useState(false)

  return (
    <>
      <Button className="py-3" disabled={disabled} variant="link" onPress={() => setShow(true)}>
        <ButtonText style={{ color: disabled ? '#CDCDCF' : '#F02D00' }} className="underline font-medium">{triggerLabel || 'Xoá'}</ButtonText>
      </Button>
      <CommonActionSheet
        actionType="negative"
        icon={"redTrash"}
        isOpen={show}
        onClose={() => setShow(false)}
        actionContent={triggerLabel || 'Xoá'}
        onActionPress={onConfirm}
      >
        <Text>{message}</Text>
      </CommonActionSheet>
    </>
  );
};

export const handleLoadBuildingsSelections = async (text?: string) => {
  if (!text) return Promise.resolve([]) as any;

  const data: any = await getBuildingSelections({ params: { Keyword: text } });

  return data.Data.map((building: any) => ({
    name: building.Name,
    value: building.Id,
    description: building.Address,
  }))
}

export const handleLoadOppCodesSelections = (text?: string) => {
  if (!text) return Promise.resolve([]) as any;
  return Promise.resolve(["CH000102", "CH000103", "CH000104"].map((code: any) => ({
    name: code,
    value: code,
  })))
}

export const handleLoadRevCodesSelections = (text?: string) => {
  if (!text) return Promise.resolve([]) as any;
  return Promise.resolve(["TT000102", "TT000103", "TT000104"].map((code: any) => ({
    name: code,
    value: code,
  })))
}

export const handleLoadApartmentsSelectionsByBuilding = async (buildingId?: number | string) => {
  if (!buildingId) return Promise.resolve([]) as any;

  const data: any = await getApartmentsByBuildingId(buildingId);

  return data.Data.map((apartment: any) => ({
    name: apartment.Name,
    value: apartment.Id,
  }))
}

export const isPresent = (value: string | number | null | undefined) => value === 0 || !!value && value !== ''
export const isPresentFloat = (value: string | number | null | undefined) => value === 0.0 || value === 0 || !!value && value !== ''

export const toHash = (items: any[], indexBy: string) => {
  const result: {
    [key: string]: any,
  } = {};

  if (!items) return result;

  for (let item of items) {
    result[String(item[indexBy])] = item;
  }

  return result;
}

export function generateRandomId(): string {
  return uuidv4();
}

export const handleLoadUserSelections = (text?: string) => {
  return getUsersByKeywords(text).then((response: any) => {
    return response.map((user: any) => ({
      name: `${user.FullName} - ${user.PhoneNumber}`,
      value: user.UserName,
      data: user
    }))
  })
}

export const handleLoadStaffSelections = (text?: string, officeId?: number, teamId?: number) => {
  return getStaffsByKeywords(text, { OfficeId: officeId, TeamId: teamId }).then((response: any) => {
    return response.map((user: any) => ({
      name: `${user.UserName} - ${user.FullName}`,
      value: user.UserName,
      data: user
    }))
  })
}

export function intersectionUnique(a: any[], b: any[]) {
  const setA = new Set(a);
  return [...new Set(b.filter(x => setA.has(x)))];
}

export const handleLoadWardsSelections = (text?: string, cityId?: number, districtId?: number) => {
  return loadWards(text, cityId, districtId).then((response: any) => {
    return response.map((ward: any) => ({
      name: `${ward.FullName}`,
      value: ward.Id,
      data: ward
    }))
  })
}

export const handleLoadStreetsSelections = (text?: string, cityId?: number, districtId?: number) => {
  return loadStreets(text, cityId, districtId).then((response: any) => {
    return response.map((street: any) => ({
      name: `${street.FullName}`,
      value: street.Id,
      data: street
    }))
  })
}