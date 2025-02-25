import { TouchableOpacity } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import { Box, Button, ButtonText, HStack, SvgIcon, Text, VStack } from "../ui";
import { useCallback, useEffect, useMemo } from "react";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import useListData from "@/hooks/useListData";
import { getGroups } from "@/api/main/group";
import AnimatedLoading from "../commons/AnimatedLoading";
import LoadMoreButton from "../commons/LoadMoreButton";
import { useDataSync } from "@/hooks/useDataSync";
import { groupTypes, groupTypesMap } from "@/constants/group";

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
  } = useListData(getGroups, "lstGroup");
  const { outdatedData, markUpdated } = useDataSync();

  useEffect(() => {
    load({});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`groups-list`]) {
        reload();
        markUpdated(`groups-list`);
      }
    }, [outdatedData[`groups-list`]])
  );

  return (
    <SafeContainer loading={loading && currentPage === 1}>
      <ContentContainer>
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
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào!"
            data={data}
            itemRenderer={GroupItem}
            itemProps={{}}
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
                    {metaData.TotalOfffice || 0}
                  </Text>{" "}
                  văn phòng
                </Text>
              </HStack>
            }
          />
          {loading && currentPage > 1 ? (
            <AnimatedLoading />
          ) : (
            canLoadMore && <LoadMoreButton onPress={loadMore} />
          )}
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
    if (item.TypeGroupId === 3 || item.TypeGroupId === 2) return item.TypeGroupId - 1;
    return 0;
  }, [item.TypeGroupId])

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
            {item.TypeGroupId !== 1 ? `Thuộc nhóm cha (${groupTypes[groupTypesMap[parentTypeId]]?.name})` : '--'}
          </Text>
          <Text className="text-sm">{item.ParentName}</Text>
        </HStack>
      </VStack>
    </Box>
  );
};
