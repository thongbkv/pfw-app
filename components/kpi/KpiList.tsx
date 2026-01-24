import { TouchableOpacity } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import {  staffs } from "@/api/sampleData";
import { useCallback, useEffect, useMemo, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import { router, useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import Container from "../commons/Container";
import { StaffRoles } from "@/constants/staff";
import {
  kpiStatus,
  monthFilter,
  yearFilter,
} from "@/constants/kpi";
import UserNavigate from "../commons/UserNavigate";
import useListData from "@/hooks/useListData";
import { getKPIs } from "@/api/main/kpi";
import { useDataSync } from "@/hooks/useDataSync";
import { handleLoadStaffSelections, numberFormat } from "@/utils";
import { loadAllData } from "@/hooks/utils";
import { getGroups } from "@/api/main/group";
import dayjs from "dayjs";

export default function (props: any) {
  const currentTime = useMemo(() => dayjs(), []);
  const localSearchParams = useLocalSearchParams();
  const [searchParams, setSearchParams] = useState<any>({
    year: currentTime.year(),
    month: currentTime.month() + 1
  });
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
  } = useListData(getKPIs, "lstKPI");
  const { outdatedData, markUpdated } = useDataSync();
  const [officeOptionData, setOfficeOptionData] = useState<any>({loading: true});
  const [groupOptionData, setGroupOptionData] = useState<any>({loading: false});

  useEffect(() => {
    loadAllData({params: {TypeId: 2}, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
      setOfficeOptionData({options: data.map((item) => ({name: item.Name, value: item.Id})), loading: false});
    }).catch(err => {
      setOfficeOptionData({loadError: err.message, loading: false});
    })
  }, [])

  useEffect(() => {
    if (searchParams.BranchId) {
      setGroupOptionData({loading: true});
      loadAllData({params: {ParentId: searchParams.BranchId}, fetchHandler: getGroups, listKey: 'lstGroup'}).then((data: any[]) => {
        setGroupOptionData({options: data.map((item) => ({name: item.Name, value: item.Id})), loading: false});
      }).catch(err => {
        setGroupOptionData({loadError: err.message, loading: false});
      })
    } else {
      setGroupOptionData({loading: false});
    }

  }, [searchParams.BranchId])
  
  useEffect(() => {

  }, [searchParams.staffUserName])

  useEffect(() => {
    if (localSearchParams.staffUserName) {
      searchParams.Staff = localSearchParams.staffUserName;
      searchParams.StaffFullName = localSearchParams.staffFullName;
    } else {
      searchParams.Staff = null;
      searchParams.StaffFullName = null;
    }
    load({params: searchParams});
  }, [localSearchParams.staffUserName]);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`kpis-list`]) {
        reload();
        markUpdated(`kpis-list`);
      }
    }, [outdatedData[`kpis-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({params: newItem})
    setSearchParams(newItem);
  }

  const handleLoadStaffOptions = useCallback((text?: string) => handleLoadStaffSelections(text, searchParams.BranchId, searchParams.GroupId), [searchParams.BranchId, searchParams.GroupId])

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="mx-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                className="flex-1"
                onPress={() => router.navigate("/(private)/new-edit-kpi")}
              >
                <ButtonText>Đặt KPI</ButtonText>
                <SvgIcon
                  name="kpiBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormSelect
                  label="Năm"
                  clearable
                  selections={yearFilter}
                  value={searchParams.year}
                  placeholder="Chọn năm"
                  onChange={(selected) => {
                    handleSearchChange('year', selected?.value);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Tháng"
                  selections={monthFilter}
                  clearable
                  value={searchParams.month}
                  placeholder="Chọn tháng"
                  onChange={(selected) => handleSearchChange('month', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Văn phòng"
                  value={searchParams.BranchId}
                  placeholder="Chọn văn phòng"
                  clearable
                  selections={officeOptionData.options || []}
                  loading={officeOptionData.loading}
                  loadError={officeOptionData.loadError}
                  onChange={(selected) => {
                    searchParams.GroupId = null;

                    handleSearchChange('BranchId', selected?.value);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Nhóm"
                  value={searchParams.GroupId}
                  clearable
                  placeholder="Chọn nhóm"
                  selections={groupOptionData.options || []}
                  loading={groupOptionData.loading}
                  loadError={groupOptionData.loadError}
                  onChange={(selected) => handleSearchChange('GroupId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  value={searchParams.Staff ? {name: `${searchParams.Staff} - ${searchParams.StaffFullName}`, value: searchParams.Staff} : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
                  clearable
                  onChange={(selected) => {
                    searchParams.StaffFullName = selected?.name?.split(' - ')[1];
                    handleSearchChange('Staff', selected?.value);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  loadSelections={handleLoadStaffOptions}
                  defaultLoadSelection
                />
                <FormSelect
                  label="Vai trò"
                  selections={Object.keys(StaffRoles).map((key) => {
                    return {
                      value: StaffRoles[key].id,
                      name: StaffRoles[key].name,
                    };
                  })}
                  value={searchParams.RoleName}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) => handleSearchChange('RoleName', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="KPI"
                  selections={Object.keys(kpiStatus).map(key => ({
                    name: kpiStatus[key].name,
                    value: kpiStatus[key].id,
                    iconColor: kpiStatus[key].color,
                    icon: 'dot',
                  }))}
                  value={searchParams.KPIStatus}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => handleSearchChange('KPIStatus', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào!"
            data={data}
            itemRenderer={Item}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemProps={{
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="kpiFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalStaff}
                  </Text>{" "}
                  nhân viên{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalKPI}
                  </Text>{" "}
                  chỉ tiêu
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const Item = (props: { item: any }) => {
  const { item } = props;
  const navigateToDetail = () => router.navigate({pathname: "/(private)/new-edit-kpi", params: {id: item.Id}});

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={navigateToDetail}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"kpiBold"}
                color={Colors.default.primary}
              />
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity>
            <SvgIcon name="edit" onPress={navigateToDetail} color={Colors.default.primary} />
          </TouchableOpacity>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Nhân viên</Text>
          <UserNavigate type="staff" item={{name: item.Staff, value: item.Staff}}/>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Nhóm</Text>
          <Text className="text-sm">{[item.GroupName, item.BranchName].filter(it => it?.length).join(' / ')}</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Vai trò</Text>
          <Text className="text-sm text-secondary-0 font-medium">
            {item.RoleNames}
          </Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">KPI Digman (toà nhà)</Text>
          <Text style={{ color: (item.DigmanKPI) ? Colors.default.base : kpiStatus.chuaDat.color}} className="text-sm">{(item.DigmanKPI) ? numberFormat(item.DigmanKPI) : kpiStatus.chuaDat.name}</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">KPI Salesman (đồng)</Text>
          <Text style={{ color: item.SalesmanKPI ? Colors.default.base : kpiStatus.chuaDat.color}} className="text-sm">{item.SalesmanKPI ? numberFormat(item.SalesmanKPI) : kpiStatus.chuaDat.name}</Text>
        </HStack>
        <HStack className="gap-3 justify-between">
          <Text className=" text-text-extra text-sm">Tháng</Text>
          <Text className="text-sm">{item.Month ? item.Month.toString().padStart(2, '0') : item.Month}/{item.Year}</Text>
        </HStack>
      </VStack>
    </Box>
  );
};