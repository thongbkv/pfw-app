import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import {
  UserRoles,
} from "@/constants/user";
import { useCallback, useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import { useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { JobTypes } from "@/constants/job";
import { Item } from "../users/components/ReactTab";
import { handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import Carousel, { SaveMediaPermissionRequest } from "../gallery/Carousel";
import { saveImages } from "../gallery";
import { useDataSync } from "@/hooks/useDataSync";
import useListData from "@/hooks/useListData";
import { getJobs } from "@/api/main/job";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const router = useRouter();
  const [openCarousel, setOpenCarousel] = useState<any>(null);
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
  } = useListData(getJobs, "lstKPI");
  const { outdatedData, markUpdated } = useDataSync();
  const [showSaveMediaPermissionRequest, setShowSaveMediaPermissionRequest] = useState(false);

  useEffect(() => {
    load({});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`jobs-list`]) {
        reload();
        markUpdated(`jobs-list`);
      }
    }, [outdatedData[`jobs-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: newItem });
    setSearchParams(newItem);
  };

  const formatCreatedDate = () => {
    if (searchParams.CreatedDateFrom && searchParams.CreatedDateTo) {
      const froms = searchParams.CreatedDateFrom.split('-');
      const tos = searchParams.CreatedDateTo.split('-');
      return `${froms[2]}/${froms[1]}/${froms[0]} - ${tos[2]}/${tos[1]}/${tos[0]}`;
    } else {
      return null;
    }
  }

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() =>
                  router.navigate({
                    pathname: "/(private)/new-edit-job",
                  })
                }
              >
                <ButtonText>Tạo công việc</ButtonText>
                <SvgIcon name="jobAdd" width={20} height={20} color={"white"} />
              </Button>
              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Người dùng"
                  loadSelections={handleLoadUserSelections}
                  defaultLoadSelection
                  value={searchParams.UserName ? {
                    name: searchParams.UserNameLabel || searchParams.UserName,
                    value: searchParams.UserName,
                  } : null}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.UserNameLabel = selected?.name;
                    handleSearchChange("UserName", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  loadSelections={handleLoadStaffSelections}
                  defaultLoadSelection
                  value={searchParams.Employee ? {
                    name: searchParams.EmployeeLabel || searchParams.Employee,
                    value: searchParams.Employee,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.EmployeeLabel = selected?.name;
                    handleSearchChange("Employee", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Vai trò"
                  selections={Object.keys(UserRoles).map((key) => {
                    return {
                      value: UserRoles[key].id,
                      name: UserRoles[key].name,
                      icon: "dot",
                      iconColor: UserRoles[key].color,
                    };
                  })}
                  value={searchParams.RoleUser}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) =>
                    handleSearchChange("RoleUser", selected?.value)
                  }
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Loại công việc"
                  selections={Object.keys(JobTypes).map((key) => {
                    return {
                      value: JobTypes[key].id,
                      name: JobTypes[key].name,
                    };
                  })}
                  value={searchParams.TypeId}
                  placeholder="Chọn loại công việc"
                  clearable
                  onChange={(selected) => {
                    handleSearchChange('TypeId', selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  clearable
                  value={
                    formatCreatedDate() || null
                  }
                  onChange={(value) => {
                    const [from, to] = value?.split(' - ') || [];
                    if (from && to) {
                      const froms = from.split('/');
                      const tos = to.split('/');
                      searchParams.CreatedDateFrom = `${froms[2]}-${froms[1]}-${froms[0]}`;
                      handleSearchChange('CreatedDateTo',  `${tos[2]}-${tos[1]}-${tos[0]}`);
                    } else  {
                      searchParams.CreatedDateFrom = null;
                      handleSearchChange('CreatedDateTo',  null);
                    }
                  }}
                  
                  label="Ngày tạo"
                  placeholder="Chọn khoảng thời gian"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={data}
            itemRenderer={Item}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemProps={{
              openCarousel: (data: any) => setOpenCarousel(data),
              showUser: true,
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="jobFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData?.TotalJob || 0}
                  </Text>{" "}
                  công việc{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData?.TotalUser || 0}
                  </Text>{" "}
                  người dùng
                </Text>
              </HStack>
            }
          />
        </VStack>
        {openCarousel && (
          <Carousel
            open={!!openCarousel}
            onClose={() => setOpenCarousel(null)}
            data={openCarousel}
            rightActionIcon={"exporter"}
            onRightActionPress={async (image) => {
              const result = await saveImages([image.uri]);
              if (!result.success && result.code === 'permission_denied') {
                setShowSaveMediaPermissionRequest(true);
              }
            }}
          />
        )}
      </ContentContainer>
      <SaveMediaPermissionRequest
        show={showSaveMediaPermissionRequest}
        onClose={() => setShowSaveMediaPermissionRequest(false)}
      />
    </SafeContainer>
  );
}
