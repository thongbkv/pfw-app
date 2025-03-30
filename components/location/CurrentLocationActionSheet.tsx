import { useCallback, useEffect, useRef, useState } from "react";
import CommonActionSheet from "../CommonActionSheet";
import * as Location from "expo-location";
import {
  Button,
  ButtonSpinner,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import MapView, { Marker, PROVIDER_DEFAULT, PROVIDER_GOOGLE } from "react-native-maps";
import { Linking, Platform, View } from "react-native";
import { Colors } from "@/constants/Colors";

const locationPermissionMessage =
  "Quyền truy cập vị trí đã bị tắt. Cần cho phép phongtot truy cập vị trí của bạn.";

const formatAddress = (data: Location.LocationGeocodedAddress[]) => {
  if (!Array.isArray(data) || data.length === 0) {
    return "Không có dữ liệu địa chỉ";
  }

  const { streetNumber, street, district, subregion, city, region, country } =
    data[0];

  let formattedAddress = [
    streetNumber,
    street,
    district,
    subregion || city,
    region,
    country,
  ]
    .filter(Boolean)
    .join(", ");

  return formattedAddress;
};

type Props = {
  isOpen: boolean;
  onClose?: () => void;
  title?: string;
  actionLabel?: string;
  onChange?: (address: any) => void;
};

export default function (props: Props) {
  const { isOpen, onClose, title, actionLabel, onChange } = props;
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [address, setAddress] = useState<Location.LocationGeocodedAddress[]>(
    []
  );
  const [error, setError] = useState<
    { code: string; message: string } | null | string
  >(null);
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean | null>(
    null
  );
  const intervalRef = useRef<any>(null);
  const [locationPermissionStatus, setLocationPermissionStatus] =
    useState<Location.LocationPermissionResponse | null>();
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [loadingGeocode, setLoadingGeocode] = useState(false);
  const [checkingLocationPermission, setCheckingLocationPermission] = useState(false);
  const loading =
    loadingGeocode ||
    loadingLocation ||
    isLocationEnabled === null ||
    checkingLocationPermission;

  const requestLocationPermission = async () => {
    setCheckingLocationPermission(true);
    Location.requestForegroundPermissionsAsync().then(status => {
      setLocationPermissionStatus(status);
      setError(null);
      setCheckingLocationPermission(false);
    }).catch(err => {
      setCheckingLocationPermission(false);
      setError(err.message || 'Lỗi khi kiểm tra quyền.')
    });
  };

  const checkLocationService = async () => {
    const enabled = await Location.hasServicesEnabledAsync();
    setIsLocationEnabled(enabled);
  };

  const startChecking = () => {
    intervalRef.current = setInterval(() => {
      checkLocationService();
    }, 3000);
  };

  const stopChecking = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isOpen) {
      if (!isLocationEnabled) {
        stopChecking();
        startChecking();
      } else {
        stopChecking();
        !locationPermissionStatus?.granted && requestLocationPermission();
      }
    } else {
      setIsLocationEnabled(null);
      stopChecking();
      setLocationPermissionStatus(null);
    }
  }, [isLocationEnabled, isOpen]);

  const getCurrentLocation = useCallback(async () => {
    setLoadingLocation(true);

    Location.getCurrentPositionAsync({})
      .then((location) => {
        setLoadingLocation(false);
        setLocation(location);
      })
      .catch((error) => {
        setError(error.message || "Lỗi khi lấy toạ độ");
        setLoadingLocation(false);
      });
  }, []);

  useEffect(() => {
    if (location) {
      setLoadingGeocode(true);
      Location.reverseGeocodeAsync({
        longitude: location.coords.longitude,
        latitude: location.coords.latitude,
      })
        .then((res) => {
          setAddress(res);
          setLoadingGeocode(false);
        })
        .catch((err) => {
          setLoadingGeocode(false);
          setError(err.message || "Lỗi khi lấy địa chỉ.");
        });
    } else {
      setAddress([]);
    }
  }, [location]);

  useEffect(() => {
    if (isOpen && isLocationEnabled && locationPermissionStatus?.granted) {
      getCurrentLocation();
    } else {
      setLocation(null);
    }
  }, [isOpen, isLocationEnabled, locationPermissionStatus?.status]);

  let text = "";
  let errCode = "";

  if (isLocationEnabled === null) {
    text = "Đang kiểm tra dịch vụ vị trí...";
  } else if (!isLocationEnabled) {
    text =
      "Dịch vụ vị trí (GPS) đang tắt, vui lòng bật để sử dụng tính năng định vị.";
  } else if (checkingLocationPermission) {
    text = "Đang kiểm tra quyền truy cập vị trí...";
  } else if (!locationPermissionStatus?.granted) {
    text = locationPermissionMessage;
    errCode = "require-permission";
  } else if (error) {
    text = typeof error === "string" ? error : error.message;
  } else if (loadingLocation) {
    text = "Đang lấy vị trí...";
  } else if (address.length) {
    text = formatAddress(address);
  } else {
    text = "Không có dữ liệu địa chỉ";
  }

  return (
    <CommonActionSheet
      onActionPress={() => {
        onChange?.({address: formatAddress(address), location: {long: location?.coords?.longitude, lat: location?.coords?.latitude}});
        onClose?.();
      }}
      actionContent={actionLabel}
      isOpen={isOpen}
      onClose={onClose}
      disabledAction={!address.length}
      title={
        <Text className="text-primary-0 font-medium text-base">{title}</Text>
      }
    >
      <View>
        <VStack className="gap-6">
          <MapView
            // provider={PROVIDER_GOOGLE}
            style={{
              width: "100%",
              aspectRatio: "1/1",
              borderRadius: 12,
              overflow: "hidden",
            }}
            initialRegion={
               {
                latitude: 105.9102589,
                longitude: 15.7939252,
                latitudeDelta: 0.1,
                longitudeDelta: 0.1,
              }
            }
            region={
              !!location
                ? {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                  }
                : {
                  latitude: 105.9102589,
                  longitude: 15.7939252,
                  latitudeDelta: 0.1,
                  longitudeDelta: 0.1,
                }
            }
          >
            {!!location && (
              <Marker
                coordinate={{
                  latitude: location.coords.latitude,
                  longitude: location.coords.longitude,
                }}
              />
            )}
          </MapView>
          <HStack className="gap-2 items-center">
            {loading ? (
              <ButtonSpinner color={Colors.default.primary} />
            ) : address.length ?  (
              <SvgIcon name={"location"} color={Colors.default.primary} />
            ) : (<SvgIcon name={"info"} variant="circleOutline" color={Colors.default.primary} />)}
            <Text className="text-base text-primary-0 font-medium flex-1">
              {text}
            </Text>
            {errCode === "require-permission" && (
              <Button onPress={() => Linking.openSettings()}>
                <ButtonText>Mở cài đặt</ButtonText>
              </Button>
            )}
          </HStack>
        </VStack>
      </View>
    </CommonActionSheet>
  );
}
