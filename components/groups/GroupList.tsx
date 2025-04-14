import { TouchableOpacity } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import { Box, Button, ButtonText, HStack, SvgIcon, Text, VStack } from "../ui";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import useListData from "@/hooks/useListData";
import { getGroups } from "@/api/main/group";
import { useDataSync } from "@/hooks/useDataSync";
import { groupTypes, groupTypesMap } from "@/constants/group";
import FormSelect from "../FormSelect";
import { loadAllData } from "@/hooks/utils";

export default function (props: any) {
  const router = useRouter();
  const {
    data,
    load,
    currentPage,
    canLoadMore,
    loading,
    metaData,
    loadMore,
    reload,
    reloading,
    loadingMore,
  } = useListData(getGroups, "lstGroup");
  const { outdatedData, markUpdated } = useDataSync();
  const [searchParams, setSearchParams] = useState<any>({});
  const [parentOptionData, setParentOptionData] = useState<any>({loading: true});

  useEffect(() => {
    load({});
  }, []);

  useEffect(() => {
    loadAllData({params: {TypeId: [2, 1]}, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
      setParentOptionData({options: data.map((item) => ({name: item.Name, value: item.Id})), loading: false});
    }).catch(err => {
      setParentOptionData({loadError: err.message, loading: false});
    })
  }, [])

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`groups-list`]) {
        reload();
        markUpdated(`groups-list`);
      }
    }, [outdatedData[`groups-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({params: newItem})
    setSearchParams(newItem);
  }

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                className="flex-1"
                onPress={() => router.navigate("/(private)/new-edit-group")}
              >
                <ButtonText>Thêm nhóm</ButtonText>
                <SvgIcon
                  name="groupBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormSelect
                  label="Văn phòng / Công ty"
                  value={searchParams.BranchId}
                  placeholder="Chọn văn phòng/công ty"
                  clearable
                  selections={parentOptionData.options || []}
                  loading={parentOptionData.loading}
                  loadError={parentOptionData.loadError}
                  onChange={(selected) => {
                    searchParams.GroupId = null;

                    handleSearchChange('ParentId', selected?.value);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào!"
            data={data}
            itemRenderer={GroupItem}
            itemProps={{}}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="staff"
                  width={24}
                  variant="filled"
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalGroup || 0}
                  </Text>{" "}
                  nhóm{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalOffice || 0}
                  </Text>{" "}
                  văn phòng
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const GroupItem = (props: { item: any }) => {
  const { item } = props;
  const navigateToDetail = () =>
    router.navigate({
      pathname: "/(private)/new-edit-group",
      params: { id: item.Id },
    });

  const parentTypeId = useMemo(()=> {
    if (item.TypeId === 3 || item.TypeId === 2) return item.TypeId - 1;
    return 0;
  }, [item.TypeId])

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={navigateToDetail}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"groupBold"}
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">{item.Name}</Text>
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity>
            <SvgIcon
              name="edit"
              color={Colors.default.primary}
              onPress={navigateToDetail}
            />
          </TouchableOpacity>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">
            {item.TypeId !== 1 ? `Thuộc nhóm cha (${groupTypes[groupTypesMap[parentTypeId]]?.name})` : '--'}
          </Text>
          <Text className="text-sm">{item.ParentName}</Text>
        </HStack>
      </VStack>
    </Box>
  );
};
