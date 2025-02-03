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
import {
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  VStack,
  Text,
} from "@/components/ui";
import { checkinKinds, checkinTypes } from "@/constants/checkin";
import { Colors } from "@/constants/Colors";

import React, { useState } from "react";
import { TouchableOpacity, View } from "react-native";

export default function NewCheckin() {
  const [item, setItem] = useState<any>({
    kind: "checkin",
  });
  const [openLocation, setOpenLocation] = useState(false);

  return (
    <FormContainer>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Chấm công"
              selections={Object.keys(checkinKinds).map((key) => {
                return {
                  value: key,
                  name: checkinKinds[key].name,
                };
              })}
              value={item.kind}
              placeholder="Chọn loại chấm công"
              isRequired
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  kind: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            {item.kind === "offline" ? (
              <FormDate label="Ngày" isRequired />
            ) : (
              <FormInput
                label="Ngày"
                value={"12/12/2024 10:15"}
                isDisabled
                isRequired
                rightSlot={<SvgIcon name="calendar" color={"#CDCDCF"} />}
              />
            )}
            {item.kind !== "offline" ? (
              <FormRadio
                label="Hình thức làm việc"
                isRequired
                onChange={(value: string) => setItem({ ...item, type: value })}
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
              <FormInput multiline isRequired label="Lý do" />
            )}

            {(item.kind === "checkin" || item.kind === "checkout") &&
              item.type === "office" && (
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
                    {item.address && (
                      <Text
                        className="font-medium"
                        style={{ color: "#356DF1" }}
                      >
                        Vị trí chính xác
                      </Text>
                    )}
                  </VStack>
                  <CurrentLocationActionSheet
                    title="Bản đồ định vị"
                    actionLabel="Định vị"
                    onChange={(address) => setItem({ ...item, address })}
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
                <Button className="flex-1 py-3">
                  <ButtonText className="font-medium">Lưu</ButtonText>
                </Button>
                <Button variant="outline" className="flex-1 py-3">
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
