import { getOfficeLocation } from "@/api/main/checkin";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCustom from "@/components/FormCustom";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormRadio from "@/components/FormRadio";
import FormSelect from "@/components/FormSelect";
import CurrentLocationActionSheet from "@/components/location/CurrentLocationActionSheet";
import { calculateDistance } from "@/components/location/unit";
import {
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  VStack,
  Text,
} from "@/components/ui";
import { checkinKindIdMap, checkinKinds, checkinTypes } from "@/constants/checkin";
import { Colors } from "@/constants/Colors";
import { DATE_FORMAT, DATETIME_FORMAT, UPDATE_DATE_FORMAT, UPDATE_DATETIME_FORMAT } from "@/constants/formats";
import { useDataSync } from "@/hooks/useDataSync";
import useFormCheckin from "@/hooks/useFormCheckin";
import useAutoHideComponent from "@/hooks/useSuccess";
import useToast from "@/hooks/useToast";
import { formatDate } from "@/utils";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";

import React, { useEffect, useMemo, useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function NewCheckin() {
  const [openLocation, setOpenLocation] = useState(false);
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const currentTime = useMemo(() => dayjs(), []);
  const {
    item,
    loading,
    handleChange,
    changed,
    handleSubmit,
    reload,
    isValid,
  } = useFormCheckin({initItem: {Day: currentTime.format(UPDATE_DATETIME_FORMAT)}});
  const { show: showToast } = useToast();
  const { markOutdated } = useDataSync();
  const mode = "new";
  const { show: showSucess } = useAutoHideComponent();
  const [officeLocation, setOfficeLocation] = useState<any>({});
  const [locationValid, setLocationValid] = useState<any>({});

  useEffect(() => {
    if (!officeLocation.data) {
      setOfficeLocation({loading: true});
      getOfficeLocation().then((res: any) => {
        setOfficeLocation({loading: false, data: res.Data});
      }).catch(err => {
        showToast({message: err.message});
        setOfficeLocation({loading: false, error: err.message});
      })
    }
  }, [item.IsCompany])

  const onSubmit = () => {
    handleSubmit({
      mode,
      onDone: () => {
        markOutdated("checkins-list");
        showSucess({message: 'Bạn đã chấm công thành công!', onAutoClose: () => {
          router.back();
        }})
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };

  const handleCancel = () => {
    router.back();
  };

  const isNew = true;
  const isEditing = false;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;

  return (
    <FormContainer loading={loading || officeLocation.loading}>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Chấm công"
              selections={Object.keys(checkinKinds).map((key) => {
                return {
                  value: checkinKinds[key].id,
                  name: checkinKinds[key].name,
                };
              })}
              value={item.Type}
              placeholder="Chọn loại chấm công"
              isRequired
              onChange={(selected) => handleChange('Type', selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            {checkinKindIdMap[item.Type] === "offline" ? (
              <FormDate label="Ngày" isRequired
                type="date"
                value={item.Day ? formatDate(item.Day) : null}
                onChange={(value) =>
                  handleChange(
                    "Day",
                    formatDate(value, {
                      valueFormat: DATE_FORMAT,
                      outputFormat: UPDATE_DATE_FORMAT,
                    })
                  )
                }
              />
            ) : (
              <FormInput
                label="Ngày"
                value={currentTime.format(DATETIME_FORMAT)}
                isDisabled
                isRequired
                rightSlot={<SvgIcon name="calendar" color={"#CDCDCF"} />}
              />
            )}
            {checkinKindIdMap[item.Type] !== "offline" ? (
              <FormRadio
                label="Hình thức làm việc"
                isRequired
                value={item.IsCompany === false ? 'remote' : item.IsCompany ? 'office' : undefined}
                onChange={(value: string) => handleChange('IsCompany', value === 'office' ? true : false)}
                selections={[
                  {
                    name: "Tại công ty",
                    value: "office",
                  },
                  {
                    name: "Làm từ xa",
                    value: "remote",
                  },
                ]}
              />
            ) : (
              <FormInput multiline isRequired label="Lý do" value={item.Note} onChange={value => handleChange('Note', value)} />
            )}

            {(checkinKindIdMap[item.Type] === "checkin" || checkinKindIdMap[item.Type] === "checkout") &&
              item.IsCompany && (
                <FormCustom vCenter label="Vị trí" isRequired>
                  <VStack className="gap-2">
                    <TouchableOpacity onPress={() => setOpenLocation(true)}>
                      <Text
                        style={{
                          color: item.address
                            ? Colors.default.primary
                            : Colors.default.secondary,
                        }}
                        className="text-secondary-0 underline font-medium text-base"
                      >
                        {!item.address ? "Click vào đây" : item.address}
                      </Text>
                    </TouchableOpacity>
                    {item.address && !!locationValid.message && (
                      <Text
                        className="font-medium"
                        style={{ color: locationValid.valid ? "#356DF1" : "#F02D00" }}
                      >
                        {locationValid.message}
                      </Text>
                    )}
                  </VStack>
                  <CurrentLocationActionSheet
                    title="Bản đồ định vị"
                    actionLabel="Định vị"
                    onChange={({address, location}) => {
                      const distance = calculateDistance({latitude: location.lat, longitude: location.long}, {latitude: officeLocation.data?.Lat, longitude: officeLocation.data?.Long});
                      if (distance === 0 || distance &&  distance <= officeLocation.data.CheckinRadius) {
                        item.address = address;
                        item.Lat = location.lat;
                        handleChange('Long', location.long);
                        setLocationValid({valid: true, message: "Vị trí chính xác"})
                      } else {
                        item.address = address;
                        item.Lat = "";
                        handleChange('Long', "");
                        setLocationValid({valid: false, message: `Vị trí chưa chính xác`})
                      }
                    }}
                    isOpen={openLocation}
                    onClose={() => setOpenLocation(false)}
                  />
                </FormCustom>
              )}
          </VStack>
        </Container>
      </ContentContainer>

      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container>
            <VStack className="gap-2">
              <HStack className="w-full gap-2">
                <Button className="flex-1 py-3"
                disabled={!canSubmit}
                onPress={onSubmit}
                action={canSubmit ? "primary" : "disabled"}
                >
                  <ButtonText className="font-medium">Lưu</ButtonText>
                </Button>
                <Button onPress={handleCancel} variant="outline" className="flex-1 py-3">
                  <ButtonText className="font-medium">Huỷ</ButtonText>
                </Button>
              </HStack>
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
