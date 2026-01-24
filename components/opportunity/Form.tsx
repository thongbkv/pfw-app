import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormDate from "@/components/FormDate";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import { HStack, VStack, Button, ButtonText, SvgIcon } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  View,
} from "react-native";
import ConfirmAvatar from "@/components/users/ConfirmAvatar";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import useToast from "@/hooks/useToast";
import { uploadMedia } from "@/api/main/uploader";
import { buildings, users } from "@/api/sampleData";
import {
  opportunityLevels,
  opportunityLevelsMap,
} from "@/constants/opportunity";
import { headerOptions } from "@/app/(private)/_layout";
import FormSearchableMultiSelect from "../FormSearchableMultiSelect";
import FormTextarea from "../FormTextarea";
import { useKeyboardScroll } from "@/hooks/useKeyboardScroll";
import useFormOpportunity from "@/hooks/useFormOpportunity";
import { useDataSync } from "@/hooks/useDataSync";
import useAutoHideComponent from "@/hooks/useSuccess";
import { useAppContext } from "@/lib/app/Provider";
import {
  ConfirmDeleteButton,
  formatDate,
  handleLoadApartmentsSelectionsByBuilding,
  handleLoadBuildingsSelections,
  handleLoadStaffSelections,
  handleLoadUserSelections,
} from "@/utils";
import {
  DATE_FORMAT,
  UPDATE_DATE_FORMAT,
  UPDATE_DATETIME_FORMAT,
} from "@/constants/formats";
import { loadTargetAreas } from "@/api/main/address";
import { DATETIME_FORMAT } from "@/constants/formats";
import FormDateRange from "../FormDateRange";
import { getCommissionRate } from "@/api/main/building";

export default function OpportunityForm(props: { mode: "edit" | "detail" }) {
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
  } = useFormOpportunity(params.id as string);
  const { show: showToast } = useToast();
  const isViewing = props.mode === "detail";
  const { scrollViewRef, registerInputRef, handleKeyPress, handleScroll } =
    useKeyboardScroll();
  const router = useRouter();
  const { markOutdated } = useDataSync();
  const { show: showSucess } = useAutoHideComponent();
  const mode = !!params.id ? "edit" : "new";
  const { profileData, isLoading } = useAppContext();
  const [apartmentOptions, setApartmentOptions] = useState<any[]>([]);
  const [targetAreasData, setTargetAreasData] = useState<any>({
    loading: false,
  });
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
      disableReload: mode === "new",
    });
  };

  useEffect(() => {
    if (mode === "new") {
      if (params.userName) {
        item.UserName = params.userName;
        item.User = {
          FullName: params.fullName || "",
          PhoneNumber: params.phoneNumber || "",
          AffiliateName: params.affiliateName || "",
        };
        item.AffUserName = params.affiliateName || "";
      }

      if (params.saleUserName) {
        item.SaleUserName = params.saleUserName;
      } else {
        item.SaleUserName = profileData?.UserName || "";
      }

      if (params.typeId) {
        item.TypeId = params.typeId;

        if (params.buildingId) {
          item.BuildingId = params.buildingId;
          item.BuildingName = params.buildingName || "";

          if (params.apartmentId) {
            item.ApartmentId = params.apartmentId;
            item.ApartmentName = params.apartmentName || "";
          }
        }
      }

      handleChange("SaleUserName", item.SaleUserName);
    } else {
    }
  }, [item.Id, profileData?.UserName]);

  useEffect(() => {
    loadTargetAreas()
      .then((data: any) => {
        setTargetAreasData({
          options: data.map((item: any) => ({
            name: item.Name,
            value: item.Id.toString(),
          })),
          loading: false,
        });
      })
      .catch((err) => {
        setTargetAreasData({ loadError: err.message, loading: false });
      });
  }, []);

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

  useEffect(() => {
    if (changed) {
      if (item.StageId !== opportunityLevels.daCoc.value) {
        item.DepositMonths = null;
        item.DepositMethod = null;
        item.DepositEndDate = null;
        item.DepositStartDate = null;
        item.PlannedDate = null;
        handleChange("DepositMonths", null);
      }
    }
  }, [item.StageId, changed])
  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;
  const opportunityLevelsSelections = useMemo(() => {
    return Object.keys(opportunityLevels).map((key) => {
      return {
        value: opportunityLevels[key].value,
        name: opportunityLevels[key].name,
        disabled: ["thanhCong", "boCoc"].includes(key),
      };
    });
  }, [isNew]);
  console.log(profileData)


  return (
    <FormContainer loading={loading || commissionRateLoading}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS == "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS == "ios" ? 125 : 0}
      >
        <ContentContainer
          ref={scrollViewRef}
          keyboardShouldPersistTaps="handled"
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <VStack className="gap-6">
            <CommonAccordion title={"Thông tin cơ hội"}>
              <Container className="py-6">
                <VStack className="gap-6">
                  <FormInput
                    label="Mã cơ hội"
                    isDisabled
                    value={item.Id?.toString()}
                  />
                  <FormSelect
                    label="Giai đoạn cơ hội"
                    selections={opportunityLevelsSelections}
                    value={item.StageId}
                    placeholder="Chọn giai đoạn"
                    isDisabled={isViewing}
                    isRequired
                    onChange={(selected) => {
                      if (
                        selected?.value &&
                        opportunityLevelsMap[selected?.value]?.code !==
                        "thatBai"
                      ) {
                        item.ReasonId = null;
                      }
                      handleChange("StageId", selected?.value);
                    }}
                  />
                  {isViewing && <FormInput label="Mã tiền thu" isRequired isDisabled value={item.BankNoteId?.toString()} />}
                  {isViewing && (
                    <FormInput
                      isRequired
                      label="Giá trị tiền thu"
                      value={item.Amount}
                      className="flex-1"
                      isDisabled={isViewing}
                      type="number"
                      rightSlot={
                        <SvgIcon
                          name="vnd"
                          color={
                            isViewing
                              ? Colors.default.disableText
                              : Colors.default.primary
                          }
                        />
                      }
                    />
                  )}
                  {isViewing && (
                    <FormDate
                      label="Ngày thu tiền thực tế"
                      isDisabled={isViewing}
                      isRequired
                      value={
                        item.PaymentDate ? formatDate(item.PaymentDate) : null
                      }
                    />
                  )}
                  {opportunityLevelsMap[item.StageId]?.code === "thatBai" && (
                    <FormSelect
                      label="Lý do thất bại"
                      selections={item.LostReasons.map((item: any) => ({
                        name: item.Name,
                        value: item.Id,
                      }))}
                      value={item.ReasonId}
                      placeholder="Chọn lý do"
                      isDisabled={isViewing}
                      isRequired
                      onChange={(selected) => {
                        handleChange("ReasonId", selected?.value);
                      }}
                    />
                  )}
                  <FormSearchableSelect
                    isRequired
                    label={"Toà nhà"}
                    clearable
                    isDisabled={isViewing}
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
                    isDisabled={isViewing}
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
                    isDisabled={isViewing}
                    type="number"
                    onChange={(value) => handleChange("ApartmentPrice", value)}
                    rightSlot={
                      <SvgIcon
                        name="vnd"
                        color={
                          isViewing
                            ? Colors.default.disableText
                            : Colors.default.primary
                        }
                      />
                    }
                  />
                  {(["daCoc", "tiemNang", "thatBai"].includes(
                    opportunityLevelsMap[item.StageId]?.code
                  ) ||
                    isViewing) && (
                      <>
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
                          isDisabled={isViewing}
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
                            const normalizedValue = stringValue.replace(
                              /,/g,
                              "."
                            );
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
                          isDisabled={isViewing}
                          withCurrentTime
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
                        {(isViewing ||
                          opportunityLevelsMap[item.StageId]?.code ===
                          "daCoc") && (
                            <>
                              <FormInput
                                isRequired
                                label="Số tháng cọc"
                                value={item.DepositMonths?.toString()}
                                className="flex-1"
                                isDisabled={isViewing}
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
                                  const normalizedValue = stringValue.replace(
                                    /,/g,
                                    "."
                                  );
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
                                isDisabled={isViewing}
                                value={item.DepositMethod}
                                onChange={(value) =>
                                  handleChange("DepositMethod", value)
                                }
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
                                    handleChange(
                                      "DepositEndDate",
                                      item.DepositEndDate
                                    );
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
                                isDisabled={isViewing}
                                bgColor={Colors.default.bg1}
                                placeholder="Chọn khoảng thời gian"
                              />
                              <FormDate
                                label="Ngày vào ở dự kiến"
                                isDisabled={isViewing}
                                isRequired
                                withCurrentTime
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
                            </>
                          )}
                        <FormInput
                          isRequired
                          label="Hoa hồng dự kiến"
                          value={item.ExpectedCommission}
                          className="flex-1"
                          isDisabled={isViewing}
                          type="number"
                          onChange={(value) =>
                            handleChange("ExpectedCommission", value)
                          }
                          rightSlot={
                            <SvgIcon
                              name="vnd"
                              color={
                                isViewing
                                  ? Colors.default.disableText
                                  : Colors.default.primary
                              }
                            />
                          }
                        />
                      </>
                    )}
                  <FormDate
                    label="Ngày thu tiền dự kiến"
                    isDisabled={isViewing}
                    isRequired
                    withCurrentTime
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


                  <FormSearchableSelect
                    label="Người dùng"
                    loadSelections={handleLoadUserSelections}
                    defaultLoadSelection
                    clearable
                    isRequired
                    isDisabled={isViewing}
                    placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                    onChange={(selected) => {
                      item.User = selected
                        ? {
                          FullName: selected.data.FullName,
                          PhoneNumber: selected.data.PhoneNumber,
                        }
                        : null;
                      item.AffUserName = selected?.data.AffiliateName || "";
                      handleChange("UserName", selected?.value);
                    }}
                    value={
                      item.UserName
                        ? {
                          name: `${item.User?.FullName || item.UserName} - ${item.User?.PhoneNumber || ""
                            }`,
                          value: item.UserName,
                        }
                        : undefined
                    }
                  />
                  {profileData?.RoleIds?.includes("Admin") ?
                    <FormSearchableSelect
                      label="Nhân viên"
                      loadSelections={handleLoadStaffSelections}
                      defaultLoadSelection
                      clearable
                      isRequired
                      isDisabled={isViewing}
                      placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                      onChange={(selected) => {
                        handleChange("SaleUserName", selected?.value);
                      }}
                      value={
                        item.SaleUserName ? {
                          name: item.SaleUserName,
                          value: item.SaleUserName,
                        } : undefined
                      }
                    />
                    :
                    <FormInput
                      isDisabled
                      label="Nhân viên"
                      ref={registerInputRef("input2")}
                      isRequired
                      value={item.SaleUserName}
                    />
                  }
                  <FormInput
                    isDisabled
                    label="Affiliate"
                    ref={registerInputRef("input2")}
                    value={item.AffUserName}
                  />
                </VStack>
              </Container>
            </CommonAccordion>
            <CommonAccordion title={"Nhu cầu người dùng"}>
              <Container className="py-6">
                <VStack className="gap-6">
                  <FormSelect
                    label="Số người ở"
                    isDisabled={isViewing}
                    selections={[1, 2, 3, 4, 5, 6].map((key) => {
                      return {
                        value: key.toString(),
                        name: key.toString(),
                      };
                    })}
                    value={item.ResidentCount}
                    onChange={(selected) =>
                      handleChange("ResidentCount", selected?.value)
                    }
                  />
                  <FormSearchableMultiSelect
                    value={(item.TargetArea || "")
                      .split(",")
                      .filter((id: string) => id.length)}
                    onChange={(selected) =>
                      handleChange(
                        "TargetArea",
                        selected.map((it: any) => it.value).join(",")
                      )
                    }
                    selections={targetAreasData.options}
                    label="Khu vực"
                    isRequired
                    isDisabled={isViewing}
                  />
                  <FormTextarea
                    onKeyPress={handleKeyPress}
                    ref={registerInputRef("input3")}
                    label="Thông tin khác"
                    isDisabled={isViewing}
                    value={item.Note}
                    onChange={(value) => handleChange("Note", value)}
                  />
                </VStack>
              </Container>
            </CommonAccordion>
          </VStack>
        </ContentContainer>
      </KeyboardAvoidingView>

      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        {isViewing ? (
          <ContentContainer
            scrollable={false}
            className="pt-6 p-0"
          ></ContentContainer>
        ) : (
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
                    <ButtonText className="font-medium">Lưu</ButtonText>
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
                    disabled={isNew}
                    message="Bạn có chắc chắn muốn xóa cơ hội này?"
                  />
                </HStack>
              </VStack>
            </Container>
          </ContentContainer>
        )}
      </View>
    </FormContainer>
  );
}
