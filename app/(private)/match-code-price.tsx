import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import {
  HStack,
  VStack,
  Text,
  Button,
  ButtonText,
  SvgIcon,

} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useAddress } from "@/hooks/useAddress";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { router, useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { apartments, buildings, users } from "@/api/sampleData";
import { ConfirmDeleteButton, handleLoadApartmentsSelectionsByBuilding, handleLoadBuildingsSelections, isPresent } from "@/utils";
import useFormOpportunity from "@/hooks/useFormOpportunity";
import { useDataSync } from "@/hooks/useDataSync";
import { useAppContext } from "@/lib/app/Provider";
import useAutoHideComponent from "@/hooks/useSuccess";
import { getRevenueById } from "@/api/main/revenue";

export default function MatchCodePrice() {
  const params: any = useLocalSearchParams();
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
  } = useFormOpportunity(params.id as string, { isMatchCodePrice: true });
  const { show: showToast } = useToast();
  const router = useRouter();
  const { markOutdated } = useDataSync();
  const { show: showSucess } = useAutoHideComponent();
  const mode = "edit";
  const [revLoading, setRevLoading] = useState(false);
  const [revData, setRevData] = useState<any>(null);
  const [apartmentOptions, setApartmentOptions] = useState<any[]>([]);


  const handleCancel = () => {
    router.back();
  };

  const onDelete = () => {
    handleDelete({
      done: () => {
        router.back();
        markOutdated("opportunities-list");
      },
      errorCallback: (error) => {
        showToast({ message: error.message });
      },
    });
  };

  const onBlurBankNoteId = ({value}: {value: string}) => {
    if (parseInt(value) === revData?.Id || !isPresent(value)) return;
    setRevLoading(true);
    getRevenueById(value).then((respone: any) => {
      const data = respone.Data;  

      item.Amount = data.Amount;
      item.PaymentDateStr = data.PaymentDateStr;
      setRevData(data);
      handleChange('PaymentDateStr', data.PaymentDateStr);
    }).catch((error: any) => {
      item.Amount = null;
      item.PaymentDateStr = null;
      handleChange('PaymentDateStr', null);
      setRevData(null);
      showToast({ message: error.message });
    }).finally(() => {
      setRevLoading(false);
    });
  }

  useEffect(() => {
    if (item.BuildingId) {
      handleLoadApartmentsSelectionsByBuilding(item.BuildingId).then(options => {
        setApartmentOptions(options)
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setApartmentOptions([]);
    });
  }
  }, [item.BuildingId]);

  const onSubmit = () => {
    handleSubmit({
      mode,
      onDone: () => {
        showSucess({
          onAutoClose: () => {
            router.back();
          },
        });
        markOutdated("opportunities-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: false,
    });
  };

  const canSubmit = changed && isValid;

  return (
    <FormContainer loading={loading || revLoading}>
      <ContentContainer>
        <VStack className="gap-6">
          <CommonAccordion title={"Thông tin cơ hội & mã tiền thu"}>
            <Container className="pt-3 pb-6">
              <VStack className="gap-6">
                <FormInput
                  label="Mã cơ hội"
                  isDisabled
                  value={item.Id?.toString()}
                />
                <FormInput label="Mã tiền thu" value={item.BankNoteId?.toString()}
                  isRequired
                  onChange={(value) => {
                    handleChange("BankNoteId", value)
                  }}
                  onBlur={onBlurBankNoteId}
                />
                <FormInput
                  isRequired
                  label="Giá trị tiền thu"
                  value={item.Amount}
                  className="flex-1"
                  isDisabled
                  type="number"
                  rightSlot={
                    <SvgIcon name="vnd" color={Colors.default.disableText} />
                  }
                />
                <FormDate
                  label="Ngày thu tiền thực tế"
                  isRequired
                  isDisabled
                  value={item.PaymentDateStr}
                />
                <FormSearchableSelect
                  isRequired
                  label={"Toà nhà"}
                  clearable
                  onChange={(selected) => {
                    item.ApartmentId = null;
                    item.ApartmentName = null;

                    item.BuildingName = selected?.name;
                    handleChange('BuildingId', selected?.value);
                  }}
                  value={item.BuildingId ? { value: item.BuildingId, name: item.BuildingName } : undefined}
                  loadSelections={handleLoadBuildingsSelections}
                />
                <FormSearchableSelect
                  label={"Tên phòng"}
                  clearable
                  isRequired
                  selections={apartmentOptions}
                  onChange={(selected) => {
                    item.RoomName = selected?.name;
                    handleChange('ApartmentId', selected?.value);
                  }}
                  value={item.ApartmentId ? { value: item.ApartmentId, name: item.ApartmentName } : undefined}
                />
                <FormInput
                  isRequired
                  label="Giá trị phòng"
                  value={item.ApartmentPrice}
                  className="flex-1"
                  type="number"
                  onChange={(value) => handleChange("ApartmentPrice", value)}
                  rightSlot={
                    <SvgIcon
                      name="vnd"
                      color={
                        Colors.default.primary
                      }
                    />
                  }
                />
                <FormInput
                  label="Người dùng"
                  isDisabled
                  value={item.UserName
                    ? {
                        name: `${item.User?.FullName || item.UserName} - ${
                          item.User?.PhoneNumber || ""
                        }`,
                        value: item.UserName,
                      }
                    : undefined}
                />
                <FormInput label="Nhân viên" value={item.SaleUserName} isDisabled />
              </VStack>
            </Container>
          </CommonAccordion>
        </VStack>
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
                <Button
                  className="flex-1 py-3"
                  disabled={!canSubmit}
                  onPress={onSubmit}
                  action={canSubmit ? "primary" : "disabled"}
                >
                  <ButtonText className="font-medium">Khớp mã</ButtonText>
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
                  message="Bạn có chắc chắn muốn xóa cơ hội này?"
                />
              </HStack>
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
