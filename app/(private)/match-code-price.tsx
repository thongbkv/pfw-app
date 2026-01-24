import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import { FormContainer } from "@/components/commons/SafeContainer";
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
import { useEffect, useState } from "react";
import { View } from "react-native";
import {
  router,
  useLocalSearchParams,
  useNavigation,
  useRouter,
} from "expo-router";
import useToast from "@/hooks/useToast";
import { apartments, buildings, users } from "@/api/sampleData";
import {
  ConfirmDeleteButton,
  formatDate,
  handleLoadApartmentsSelectionsByBuilding,
  handleLoadBuildingsSelections,
  isPresent,
} from "@/utils";
import useFormOpportunity from "@/hooks/useFormOpportunity";
import { useDataSync } from "@/hooks/useDataSync";
import { useAppContext } from "@/lib/app/Provider";
import useAutoHideComponent from "@/hooks/useSuccess";
import { getRevenueById } from "@/api/main/revenue";
import { opportunityLevelsMap } from "@/constants/opportunity";
import { DATE_FORMAT, UPDATE_DATE_FORMAT, UPDATE_DATETIME_FORMAT } from "@/constants/formats";
import { DATETIME_FORMAT } from "@/constants/formats";
import FormTextarea from "@/components/FormTextarea";
import { useKeyboardScroll } from "@/hooks/useKeyboardScroll";
import FormDateRange from "@/components/FormDateRange";
import { getCommissionRate } from "@/api/main/building";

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
  const { scrollViewRef, registerInputRef, handleKeyPress, handleScroll } =
    useKeyboardScroll();
  const [commissionRate, setCommissionRate] = useState<number | null>(null);
  const [commissionRateLoading, setCommissionRateLoading] =
    useState<boolean>(false);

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

  const onBlurBankNoteId = ({ value }: { value: string }) => {
    if (parseInt(value) === revData?.Id || !isPresent(value)) return;
    setRevLoading(true);
    getRevenueById(value)
      .then((respone: any) => {
        const data = respone.Data;

        item.Amount = data.Amount;
        item.PaymentDateStr = data.PaymentDateStr;
        setRevData(data);
        handleChange("PaymentDateStr", data.PaymentDateStr);
      })
      .catch((error: any) => {
        item.Amount = null;
        item.PaymentDateStr = null;
        handleChange("PaymentDateStr", null);
        setRevData(null);
        showToast({ message: error.message });
      })
      .finally(() => {
        setRevLoading(false);
      });
  };

  useEffect(() => {
    if (item.BuildingId) {
      handleLoadApartmentsSelectionsByBuilding(item.BuildingId)
        .then((options) => {
          setApartmentOptions(options);
        })
        .catch((error: any) => {
          setApartmentOptions([]);
          showToast({ message: error.message });
        });
    } else {
      setApartmentOptions([]);
    }
  }, [item.BuildingId]);

    // Fetch commission rate when BuildingId and ContractMonths are both available
    useEffect(() => {
      if (item.BuildingId && item.ContractMonths) {
        setCommissionRateLoading(true);
        getCommissionRate(item.BuildingId, item.ContractMonths)
          .then((response: any) => {
            const rate = response.Data;
            setCommissionRate(rate);
          })
          .catch((error: any) => {
            setCommissionRate(null);
            showToast({ message: error.message });
          })
          .finally(() => {
            setCommissionRateLoading(false);
          });
      } else {
        setCommissionRate(null);
      }
    }, [item.BuildingId, item.ContractMonths]);
  
    // Calculate ExpectedCommission when commissionRate and ApartmentPrice are available
    useEffect(() => {
      if (commissionRate !== null && item.ApartmentPrice && changed) {
        const expectedCommission = (commissionRate * item.ApartmentPrice) / 100;
        handleChange("ExpectedCommission", expectedCommission);
      }
    }, [commissionRate, item.ApartmentPrice, changed]);
  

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
    <FormContainer loading={loading || revLoading || commissionRateLoading}>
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
                <FormInput
                  label="Giai đoạn cơ hội"
                  isDisabled
                  isRequired
                  value={opportunityLevelsMap[item.StageId]?.name}
                />
                <FormInput
                  label="Mã tiền thu"
                  value={item.BankNoteId?.toString()}
                  isRequired
                  onChange={(value) => {
                    handleChange("BankNoteId", value);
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
                <FormInput
                  isRequired
                  label="Ngày thu tiền thực tế"
                  value={item.PaymentDateStr}
                  className="flex-1"
                  isDisabled
                  type="text"
                  rightSlot={
                    <SvgIcon name="calendar" color={Colors.default.disableText} />
                  }
                />
                
                <FormSearchableSelect
                  isRequired
                  label={"Toà nhà"}
                  clearable
                  onChange={(selected) => {
                    item.ApartmentId = null;
                    item.ApartmentName = null;

                    item.BuildingName = selected?.name;
                    handleChange("BuildingId", selected?.value);
                  }}
                  value={
                    item.BuildingId
                      ? { value: item.BuildingId, name: item.BuildingName }
                      : undefined
                  }
                  loadSelections={handleLoadBuildingsSelections}
                />
                <FormSearchableSelect
                  label={"Tên phòng"}
                  clearable
                  isRequired
                  selections={apartmentOptions}
                  onChange={(selected) => {
                    item.ApartmentName = selected?.name;
                    handleChange("ApartmentId", selected?.value);
                  }}
                  value={
                    item.ApartmentId
                      ? { value: item.ApartmentId, name: item.ApartmentName }
                      : undefined
                  }
                />
                <FormInput
                  isRequired
                  label="Giá trị phòng"
                  value={item.ApartmentPrice}
                  className="flex-1"
                  type="number"
                  onChange={(value) => handleChange("ApartmentPrice", value)}
                  rightSlot={
                    <SvgIcon name="vnd" color={Colors.default.primary} />
                  }
                />

                <FormInput
                  isRequired
                  label={
                    ["daCoc", "thanhCong", "boCoc"].includes(
                      opportunityLevelsMap[item.StageId]?.code
                    )
                      ? "Số tháng ký HĐ"
                      : "Số tháng ký HĐ dự kiến"
                  }
                  value={item.ContractMonths?.toString()}
                  className="flex-1"
                  type="text"
                  inputMode="decimal"
                  keyboardType="numeric"
                  onBlur={({ value }) => {
                    const stringValue = String(value || "").trim();
                    if (!stringValue) {
                      handleChange("ContractMonths", null);
                      return;
                    }
                    // Replace comma with dot for decimal separator
                    const normalizedValue = stringValue.replace(/,/g, ".");
                    const floatValue = parseFloat(normalizedValue);
                    handleChange(
                      "ContractMonths",
                      isNaN(floatValue) ? null : floatValue
                    );
                  }}
                />
                <FormDate
                  label={
                    ["daCoc", "thanhCong", "boCoc"].includes(
                      opportunityLevelsMap[item.StageId]?.code
                    )
                      ? "Ngày cọc"
                      : "Ngày cọc dự kiến"
                  }
                  isRequired
                  value={
                    item.DepositDate
                      ? formatDate(item.DepositDate, {
                          valueFormat: UPDATE_DATETIME_FORMAT,
                          outputFormat: DATETIME_FORMAT,
                        })
                      : null
                  }
                  onChange={(value) =>
                    handleChange(
                      "DepositDate",
                      formatDate(value, {
                        valueFormat: DATETIME_FORMAT,
                        outputFormat: UPDATE_DATETIME_FORMAT,
                      })
                    )
                  }
                />

                <FormInput
                  isRequired
                  label="Số tháng cọc"
                  value={item.DepositMonths?.toString()}
                  className="flex-1"
                  type="text"
                  inputMode="decimal"
                  keyboardType="numeric"
                  onBlur={({ value }) => {
                    const stringValue = String(value || "").trim();
                    if (!stringValue) {
                      handleChange("DepositMonths", null);
                      return;
                    }
                    // Replace comma with dot for decimal separator
                    const normalizedValue = stringValue.replace(/,/g, ".");
                    const floatValue = parseFloat(normalizedValue);
                    handleChange(
                      "DepositMonths",
                      isNaN(floatValue) ? null : floatValue
                    );
                  }}
                />
                <FormTextarea
                  onKeyPress={handleKeyPress}
                  isRequired
                  ref={registerInputRef("input4")}
                  label="Hình thức thanh toán cọc"
                  value={item.DepositMethod}
                  onChange={(value) => handleChange("DepositMethod", value)}
                />
                <FormDateRange
                  onChange={(value) => {
                    if (value) {
                      const [from, to] = value.split(" - ");
                      item.DepositStartDate = from;

                      item.DepositStartDate = formatDate(from, {
                        valueFormat: DATE_FORMAT,
                        outputFormat: UPDATE_DATE_FORMAT,
                      });
                      item.DepositEndDate = formatDate(to, {
                        valueFormat: DATE_FORMAT,
                        outputFormat: UPDATE_DATE_FORMAT,
                      });
                      handleChange("DepositEndDate", item.DepositEndDate);
                    } else {
                      item.DepositStartDate = null;
                      handleChange("DepositEndDate", null);
                    }
                  }}
                  value={
                    item.DepositStartDate && item.DepositEndDate
                      ? [
                          formatDate(item.DepositStartDate, {
                            valueFormat: UPDATE_DATE_FORMAT,
                            outputFormat: DATE_FORMAT,
                          }),
                          formatDate(item.DepositEndDate, {
                            valueFormat: UPDATE_DATE_FORMAT,
                            outputFormat: DATE_FORMAT,
                          }),
                        ].join(" - ")
                      : null
                  }
                  label="Hiệu lực cọc"
                  isRequired
                  bgColor={Colors.default.bg1}
                  placeholder="Chọn khoảng thời gian"
                />
                <FormDate
                  label="Ngày vào ở dự kiến"
                  isRequired
                  value={
                    item.PlannedDate
                      ? formatDate(item.PlannedDate, {
                          valueFormat: UPDATE_DATETIME_FORMAT,
                          outputFormat: DATETIME_FORMAT,
                        })
                      : null
                  }
                  onChange={(value) =>
                    handleChange(
                      "PlannedDate",
                      formatDate(value, {
                        valueFormat: DATETIME_FORMAT,
                        outputFormat: UPDATE_DATETIME_FORMAT,
                      })
                    )
                  }
                />
                <FormInput
                  isRequired
                  label="Hoa hồng dự kiến"
                  value={item.ExpectedCommission}
                  className="flex-1"
                  type="number"
                  onChange={(value) =>
                    handleChange("ExpectedCommission", value)
                  }
                  rightSlot={
                    <SvgIcon
                      name="vnd"
                      color={
                        Colors.default.primary
                      }
                    />
                  }
                />
                <FormDate
                  label="Ngày thu tiền dự kiến"
                  isRequired
                  value={
                    item.EstimatedPaymentDate
                      ? formatDate(item.EstimatedPaymentDate, {
                          valueFormat: UPDATE_DATETIME_FORMAT,
                          outputFormat: DATETIME_FORMAT,
                        })
                      : null
                  }
                  onChange={(value) =>
                    handleChange(
                      "EstimatedPaymentDate",
                      formatDate(value, {
                        valueFormat: DATETIME_FORMAT,
                        outputFormat: UPDATE_DATETIME_FORMAT,
                      })
                    )
                  }
                />
                <FormInput
                  label="Người dùng"
                  isDisabled
                  value={
                    item.UserName
                      ? {
                          name: `${item.User?.FullName || item.UserName} - ${
                            item.User?.PhoneNumber || ""
                          }`,
                          value: item.UserName,
                        }
                      : undefined
                  }
                />
                <FormInput
                  label="Nhân viên"
                  value={item.SaleUserName}
                  isDisabled
                />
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
                <Button
                  variant="outline"
                  className="flex-1 py-3"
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
