import { getGroups } from "@/api/main/group";
import Container from "@/components/commons/Container";
import {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
import FormSelect from "@/components/FormSelect";
import { Button, ButtonText, HStack, VStack } from "@/components/ui";
import { groupTypes, groupTypesMap, parentTypeGroupId } from "@/constants/group";
import { useDataSync } from "@/hooks/useDataSync";
import useFormGroup from "@/hooks/useFormGroup";
import useAutoHideComponent from "@/hooks/useSuccess";
import useToast from "@/hooks/useToast";
import { loadAllData } from "@/hooks/utils";
import { ConfirmDeleteButton } from "@/utils";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";

export default function GroupForm() {
  const params: any = useLocalSearchParams();
  const router = useRouter();
  const {
    item,
    loading,
    handleChange,
    changed,
    handleDelete,
    handleSubmit,
    reload,
    isValid,
  } = useFormGroup(params.id as string);
  const { show: showToast } = useToast();
  const { markOutdated } = useDataSync();
  const mode = !!params.id ? "edit" : "new";
  const [parentOptions, setParentOptions] = useState<any[]>([{name: 'check', value: 6}]);
  const [optionLoading, setOptionLoading] = useState(false);
  const groupsMap = useRef<any>({});
  const { show: showSucess } = useAutoHideComponent();

  useEffect(() => {
    const params: any = {};
    if (item.TypeId && (item.TypeId === 3 || item.TypeId === 2)) {
      params.TypeId = item.TypeId - 1;
    } else {
      params.TypeId = [1,2]
    }
    setOptionLoading(true);
    loadAllData({params: params, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
      setParentOptions(data.map((item) => ({name: item.Name, value: item.Id})));
      data.forEach((item) => {
        groupsMap.current[item.Id] = item;
      })
      setOptionLoading(false);
    }).catch(err => {
      showToast({message: err.message});
      setOptionLoading(false);
    })
    
  }, [item.TypeId])

  const handleCancel = () => {
    router.back();
  };

  const onDelete = () => {
    handleDelete({
      done: () => {
        router.back();
        markOutdated("groups-list");
      },
      errorCallback: (error) => {
        showToast({ message: error.message });
      },
    });
  };

  const onSubmit = () => {
    const extraData: any = {};

    if (!item.TypeId || mode === 'new') {
      extraData['TypeId'] = (groupsMap.current[item.ParentId].TypeId || 0) + 1;
    }

    handleSubmit({
      extraData,
      mode,
      onDone: () => {
        showSucess({onAutoClose: () => {
          router.back();
        }})
        markOutdated("groups-list");
      },
      onError: (error) => {
        showToast({ message: error.message });
      },
      disableReload: mode === "new",
    });
  };

  const typeId = useMemo(() => {
    let result: any;
    if (!item.TypeId || mode === 'new') {
      result = (groupsMap.current[item.ParentId]?.TypeId || 0) + 1;
      handleChange("tempTypeId", result);
    } else {
      result = item.TypeId;
    }

    return result;
  }, [item.TypeId, mode, item.ParentId])

  const isEditing = !!params.id;
  const isNew = !isEditing;
  const canSubmit = ((isEditing && changed) || isNew) && isValid;
  const parentTypeId = useMemo(()=> {
    if (item.TypeId === 3 || item.TypeId === 2) return item.TypeId - 1;
  }, [item.TypeId])

  return (
    <FormContainer loading={loading || optionLoading}>
      <ContentContainer
        onRefresh={isEditing ? reload : undefined}
        refreshing={loading}
      >
        <Container>
          <VStack className="gap-6">
            <FormInput
              isRequired
              inputContainerClassName="bg-white"
              label="Tên nhóm"
              bgColor="white"
              value={item.Name}
              onChange={(value) => handleChange("Name", value)}
            />
            {item.TypeId !== 1 && <FormSelect
              label={item.TypeId ? `Nhóm cha (${groupTypes[groupTypesMap[parentTypeId as number]]?.name})` : 'Nhóm cha'}
              isRequired
              selections={parentOptions}
              value={item.ParentId}
              onChange={(selected) => handleChange("ParentId", selected?.value)}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />}
            {(typeId === 1 || typeId === 2) && <>
              <FormInput
                inputContainerClassName="bg-white"
                label="Vĩ độ"
                bgColor="white"
                value={item.Lat?.toString()}
                onChange={(value) => handleChange("Lat", value)}
              />
              <FormInput
                inputContainerClassName="bg-white"
                label="Kinh độ"
                bgColor="white"
                value={item.Long?.toString()}
                onChange={(value) => handleChange("Long", value)}
              />
            </>}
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
                  onPress={handleCancel}
                  className="flex-1 py-3"
                >
                  <ButtonText className="font-medium">Huỷ</ButtonText>
                </Button>
              </HStack>
              <ConfirmDeleteButton
                disabled={isNew}
                onConfirm={onDelete}
                message="Bạn có chắc chắn muốn xoá nhóm này?"
              />
            </VStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
