import { getGroups } from "@/api/main/group";
import { staffs } from "@/api/sampleData";
import Container from "@/components/commons/Container";
import {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import { Button, ButtonText, HStack, SvgIcon, VStack, Text } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import {
  monthFilter,
  yearFilter,
} from "@/constants/kpi";
import { useDataSync } from "@/hooks/useDataSync";
import useFormKpi from "@/hooks/useFormKpi";
import useAutoHideComponent from "@/hooks/useSuccess";
import useToast from "@/hooks/useToast";
import { loadAllData } from "@/hooks/utils";
import { handleLoadStaffSelections } from "@/utils";
import { useLocalSearchParams, useRouter } from "expo-router";

import { useCallback, useEffect, useState } from "react";
import { View } from "react-native";

export default function NewKpi() {
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const {
    item,
    loading,
    handleChange,
    changed,
    handleSubmit,
    reload,
    isValid,
  } = useFormKpi(params.id as string);
  const { show: showToast } = useToast();
  const { markOutdated } = useDataSync();
  const mode = !!params.id ? "edit" : "new";
  const [officeOptionData, setOfficeOptionData] = useState<any>({loading: true});
  const [groupOptionData, setGroupOptionData] = useState<any>({loading: false});
  const { show: showSucess } = useAutoHideComponent();

  useEffect(() => {
    loadAllData({params: {TypeId: 2}, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
      setOfficeOptionData({options: data.map((item) => ({name: item.Name, value: item.Id})), loading: false});
    }).catch(err => {
      setOfficeOptionData({loadError: err.message, loading: false});
    })
  }, [])

  useEffect(() => {
    if (item.BranchId) {
      setGroupOptionData({loading: true});
      loadAllData({params: {ParentId: item.BranchId}, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
        setGroupOptionData({options: data.map((item) => ({name: item.Name, value: item.Id})), loading: false});
      }).catch(err => {
        setGroupOptionData({loadError: err.message, loading: false});
      })
    } else {
      setGroupOptionData({loading: false});
    }

  }, [item.BranchId])


  const handleCancel = () => {
    router.back();
  };

  const onSubmit = () => {
  
    handleSubmit({
      mode,
      onDone: () => {
        showSucess({onAutoClose: () => {
          router.back();
        }})
        markOutdated("kpis-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };

  const handleLoadStaffOptions = useCallback((text?: string) => {
    if (!item.BranchId && !item.GroupId) {
      return Promise.resolve([]);
    }
    return handleLoadStaffSelections(text, item.BranchId, item.GroupId)
  }, [item.BranchId, item.GroupId])

  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;

  return (
    <FormContainer loading={loading}>
      <ContentContainer
        onRefresh={isEditing ? reload : undefined}
        refreshing={loading}
      >
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Năm"
              isRequired
              selections={yearFilter}
              value={item.Year}
              placeholder="Chọn năm"
              onChange={(selected) => handleChange("Year", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Tháng"
              selections={monthFilter}
              value={item.Month}
              isRequired
              placeholder="Chọn tháng"
              onChange={(selected) => handleChange("Month", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Văn phòng"
              value={item.BranchId}
              isRequired
              placeholder="Chọn văn phòng"
              clearable
              selections={officeOptionData.options || []}
              loading={officeOptionData.loading}
              loadError={officeOptionData.loadError}
              onChange={(selected) => handleChange("BranchId", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Nhóm"
              isRequired
              value={item.GroupId}
              clearable
              placeholder="Chọn nhóm"
              selections={groupOptionData.options || []}
              loading={groupOptionData.loading}
              loadError={groupOptionData.loadError}
              onChange={(selected) => handleChange("GroupId", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSearchableSelect
              label="Nhân viên"
              isRequired
              loadSelections={handleLoadStaffOptions}
              defaultLoadSelection
              value={item.Staff ? {name: `${item.Staff}`, value: item.Staff} : null}
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              clearable
              onChange={(selected) => handleChange("Staff", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormInput
              isRequired
              label="KPI Digman"
              value={item.DigmanKPI}
              className="flex-1"
              type="number"
              placeholder="Nhập KPI"
              inputContainerClassName='relative'
              inputClassName="relative"
              bgColor="white"
              onChange={(value) => handleChange("DigmanKPI", value)}
              rightSlot={<Text style={{right: -10, backgroundColor: '#F0F0F1'}} className="text-primary-0 px-3 py-4 absolute">toà nhà</Text>}
            />
            <FormInput
              isRequired
              label="KPI Salesman"
              value={item.SalesmanKPI}
              className="flex-1"
              type="number"
              placeholder="Nhập KPI"
              bgColor="white"
              onChange={(value) => handleChange("SalesmanKPI", value)}
              rightSlot={<SvgIcon name="vnd" color={Colors.default.primary} />}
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
          <Container>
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
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
