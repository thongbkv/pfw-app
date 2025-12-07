import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import {
  HStack,
  VStack,
  Button,
  ButtonText,
  SvgIcon,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { revMethods, revTypes, revTypesIdMap } from "@/constants/rev";
import useFormRev from "@/hooks/useFormRev";
import { useDataSync } from "@/hooks/useDataSync";
import useAutoHideComponent from "@/hooks/useSuccess";
import { DATE_FORMAT, DATETIME_FORMAT, UPDATE_DATE_FORMAT, UPDATE_DATETIME_FORMAT } from "@/constants/formats";
import { ConfirmDeleteButton, formatDate } from "@/utils";
import FormRadio from "../FormRadio";

export default function RevenueForm() {
  const params: any = useLocalSearchParams();

  const { show: showToast } = useToast();
  const router = useRouter();
  const { markOutdated } = useDataSync();
  const { show: showSucess } = useAutoHideComponent();
  const mode = !!params.id ? "edit" : "new";
  const {
    item,
    loading,
    handleChange,
    changed,
    handleDelete,
    handleSubmit,
    reload,
    isValid,
    originalItem,
  } = useFormRev(params.id as string);

  const handleCancel = () => {
    router.back();
  };

  const onDelete = () => {
    handleDelete({
      done: () => {
        router.back();
        markOutdated("revenues-list");
      },
      errorCallback: (error) => {
        showToast({ message: error.message });
      },
    });
  };

  const onSubmit = () => {
    handleSubmit({
      mode,
      onDone: () => {
        showSucess({onAutoClose: () => {
          router.back();
        }})
        markOutdated("revenues-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };

  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;

  console.log(item);
  console.log(revTypesIdMap[item.TypeId]);

  return (
    <FormContainer>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormInput
              label="Mã tiền thu"
              isDisabled
              value={item.Id?.toString()}
            />
            <FormSelect
              label="Hình thức thanh toán"
              selections={revMethods}
              value={item.TypeId}
              clearable
              isRequired
              placeholder="Chọn hình thức thanh toán"
              inputBackgroundColor="white"
              selectedBackgroundColor="white"
              onChange={(selected) => {
                handleChange("TypeId", selected?.value);
              }}
            />
            <FormDate
              label="Ngày thu tiền"
              isRequired
              bgColor="white"
              value={item.PaymentDate ? formatDate(item.PaymentDate, {valueFormat: UPDATE_DATETIME_FORMAT, outputFormat: DATETIME_FORMAT}) : null}
              onChange={(value) =>
                handleChange(
                  "PaymentDate",
                  formatDate(value, {
                    valueFormat: DATETIME_FORMAT,
                    outputFormat: UPDATE_DATETIME_FORMAT,
                  })
                )
              }
            />
            <FormInput
              isRequired
              label="Giá trị tiền thu"
              value={item.Amount}
              className="flex-1"
              type="number"
              bgColor="white"
              onChange={(value) => handleChange("Amount", value)}
              rightSlot={<SvgIcon name="vnd" color={Colors.default.primary} />}
            />
            <FormRadio
              label="Loại tiền thu"
              selections={Object.values(revTypes)}
              value={revTypesIdMap[item.ReceiptTypeId]?.value}
              onChange={(value) => handleChange("ReceiptTypeId", value)}
            />
            <FormInput
              isRequired
              multiline
              label="Ghi chú tiền thu"
              bgColor="white"
              value={item.Content}
              className="flex-1"
              onChange={(value) => handleChange("Content", value)}
            />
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
          <Container className="py-0">
            <VStack className="gap-2">
              <HStack className="w-full gap-2">
                <Button className="flex-1 py-3"
                  disabled={!canSubmit}
                  onPress={onSubmit}
                  action={canSubmit ? "primary" : "disabled"}
                >
                  <ButtonText className="font-medium">Lưu</ButtonText>
                </Button>
                <Button variant="outline" className="flex-1 py-3"
                  onPress={handleCancel}
                >
                  <ButtonText className="font-medium">Huỷ</ButtonText>
                </Button>
              </HStack>
              <HStack className="justify-center">
                <ConfirmDeleteButton
                  onConfirm={onDelete}
                  disabled={isNew}
                  message="Bạn có chắc chắn muốn xóa tiền thu này?"
                />
              </HStack>
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
