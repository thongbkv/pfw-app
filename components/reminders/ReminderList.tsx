import { View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Input,
  SvgIcon,
  Text,
  VStack,
} from "../ui";
import {
  AllRoleIdMapNames,
  UserRoleIdMap,
  UserRoles,
} from "@/constants/user";
import { useCallback, useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { JobTypes } from "@/constants/job";
import { IdToReminderType, ReminderStatuses } from "@/constants/reminder";
import DropdownSelect from "../commons/DropdownSelect";
import { XDivider } from "../Divider";
import UserNavigate from "../commons/UserNavigate";
import useListData from "@/hooks/useListData";
import { useDataSync } from "@/hooks/useDataSync";
import { getReminders, updateReminderStatus } from "@/api/main/reminder";
import { handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import useToast from "@/hooks/useToast";
import CustomTouchableOpacity from "../CustomTouchableOpacity";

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
  } = useListData(getReminders, "lstKPI");
  const { outdatedData, markUpdated } = useDataSync();
  const [searchParams, setSearchParams] = useState<any>({});
  const [updating, setUpdating] = useState(false);
  const { show: showToast } = useToast();

  useEffect(() => {
    load({});
  }, []);


  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`reminders-list`]) {
        reload();
        markUpdated(`reminders-list`);
      }
    }, [outdatedData[`reminders-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({params: newItem})
    setSearchParams(newItem);
  }

  const formatCreatedDate = () => {
    if (searchParams.CreatedDateFrom && searchParams.CreatedDateTo) {
      const froms = searchParams.CreatedDateFrom.split('-');
      const tos = searchParams.CreatedDateTo.split('-');
      return `${froms[2]}/${froms[1]}/${froms[0]} - ${tos[2]}/${tos[1]}/${tos[0]}`;
    } else {
      return null;
    }
  }


  const formatDatelineDate = () => {
    if (searchParams.DateLineFrom && searchParams.DateLineTo) {
      const froms = searchParams.DateLineFrom.split('-');
      const tos = searchParams.DateLineTo.split('-');
      return `${froms[2]}/${froms[1]}/${froms[0]} - ${tos[2]}/${tos[1]}/${tos[0]}`;
    } else {
      return null;
    }
  }

  const handleChangeStatus = (item: any, status: string) => {
    const isDone = status === 'daXuLy';

    if (item.IsDone !== isDone) {
      setUpdating(true);
      updateReminderStatus(item.Id, status === 'daXuLy').then(() => {
        reload();
        showToast({
          action: "success",
          message: "Cập nhật trạng thái nhắc lịch thành công",
        });
      }).catch((err) => {
        showToast({
          message: err.message || "Lỗi khi cập nhật trạng thái nhắc lịch",
        });
      }).finally(() => {
        setUpdating(false);
      })
    }
  }

  return (
    <SafeContainer loading={(updating || loading) && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() => router.navigate({pathname: "/(private)/new-edit-reminder", params: {hideStaff: 1}})}
              >
                <ButtonText>Tạo nhắc lịch</ButtonText>
                <SvgIcon name="addReminder" color={"white"} />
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
                    handleSearchChange('UserName', selected?.value)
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
                    handleSearchChange('Employee', selected?.value)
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
                  onChange={(selected) => handleSearchChange('RoleUser', selected?.value)}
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
                <FormSelect
                  label="Trạng thái xử lý"
                  selections={Object.keys(ReminderStatuses).map((key) => {
                    return {
                      value: key,
                      name: ReminderStatuses[key].name,
                      icon: "dot",
                      iconColor: ReminderStatuses[key].color,
                    };
                  })}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  value={searchParams.IsDone === false ? 'chuaXuLy' : searchParams.IsDone ? 'daXuLy' : undefined}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => {
                    handleSearchChange('IsDone', selected ? (selected.value === 'chuaXuLy' ? false : true) : undefined)
                  }}

                />
                <FormDateRange
                  clearable
                  label="Hạn hoàn thành"
                  value={
                    formatDatelineDate() || null
                  }
                  onChange={(value) => {
                    const [from, to] = value?.split(' - ') || [];
                    if (from && to) {
                      const froms = from.split('/');
                      const tos = to.split('/');
                      searchParams.DateLineFrom = `${froms[2]}-${froms[1]}-${froms[0]}`;
                      handleSearchChange('DateLineTo',  `${tos[2]}-${tos[1]}-${tos[0]}`);
                    } else  {
                      searchParams.DateLineFrom = null;
                      handleSearchChange('DateLineTo',  null);
                    }
                  }}
                  placeholder="Chọn khoảng thời gian"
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
            itemProps={{
              onChangeStatus: handleChangeStatus
            }}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemRenderer={ReminderItem}
            data={data}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="user"
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalReminder}
                  </Text>{" "}
                  nhắc lịch{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalUser}
                  </Text>{" "}
                  người dùng
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

export const ReminderItem = (props: any) => {
  const {item, onChangeStatus} = props;

  const userRoles = item.ProfileUsername?.Roles?.map((r: any) => {
    const roleCode = UserRoleIdMap[r]
    if (roleCode) {
      return {
        name: UserRoles[roleCode].name,
        color: UserRoles[roleCode].color,
      };
    } else {
      return {
        name: AllRoleIdMapNames[r] || r,
        color: "#96969E",
      };
    }
  });

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Loại công việc
            </Text>
            <HStack className="flex-1 justify-between items-center">
              <Text className="font-medium text-sm text-primary-0">
                {IdToReminderType[item.TypeId]?.name || "Không xác định"}
              </Text>
              <CustomTouchableOpacity>
                <SvgIcon
                  name="edit"
                  color={Colors.default.primary}
                  onPress={() => router.navigate({pathname: "/(private)/new-edit-reminder", params: {id: item.Id}})}
                />
              </CustomTouchableOpacity>
            </HStack>
          </HStack>
          {['danKhachXemPhong', 'khaoSatPhong'].includes(IdToReminderType[item.TypeId]?.code) && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Tòa nhà</Text>
            <Text className="flex-1 text-sm">{item.BuildingName}</Text>
          </HStack>}
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nội dung</Text>
            <Text className="flex-1 text-sm">{item.Contents}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Hạn hoàn thành
            </Text>
            <Text className="flex-1 text-sm">{item.DatelineStr}</Text>
          </HStack>
          <HStack className="gap-3 items-center">
            <Text className="w-1/3 text-text-extra text-sm">
              Trạng thái xử lý
            </Text>
            <View className="flex-1">
              <StatusSelect
                status={item.IsDone ? {
                  value: "daXuLy",
                  name: ReminderStatuses.daXuLy.name,
                  color: ReminderStatuses.daXuLy.color,
                } : {
                  value: "chuaXuLy",
                  name: ReminderStatuses.chuaXuLy.name,
                  color: ReminderStatuses.chuaXuLy.color,
                }}
                onSelect={(selected) => onChangeStatus(item, selected?.value)}
              />
            </View>
          </HStack>
          {!props.disableUser && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            {!!item.ProfileUsername && <VStack className="gap-1 flex-1">
              <UserNavigate item={{name: `${item.ProfileUsername.FullName} - ${item.ProfileUsername.Mobile}`, value: item.ProfileUsername.UserName}}/>

              <HStack>
                {userRoles?.map((role: any, index: number) => (
                  <Text
                    key={index}
                    style={{ backgroundColor: role.color }}
                    className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                  >
                    {role.name}
                  </Text>
                ))}
              </HStack>
            </VStack>}
          </HStack>}
          {!props.disableStaff && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" type="staff" item={{value: item.Employee}}/>
          </HStack>}
        </VStack>
        <XDivider/>
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};

export function StatusSelect(props: {
  status: any;
  onSelect: (selected: any) => any;
}) {
  const { status, onSelect } = props;
  const items = Object.keys(ReminderStatuses).map((k: string) => ({
    name: ReminderStatuses[k].name,
    value: k,
    iconColor: ReminderStatuses[k].color,
    icon: "dot",
  }));

  return (
    <DropdownSelect
      items={items}
      clearable={false}
      onSelect={onSelect}
      showBackdrop={true}
      showActiveTrigger={true}
      trigger={({ containerProps }) => (
        <Input {...containerProps} className="border-0">
          <HStack
            className="justify-between rounded-xl gap-3 items-center px-2 py-1"
            style={{
              backgroundColor: status.color,
            }}
          >
            <Text className="text-sm text-white font-medium">{status.name}</Text>
            <SvgIcon name="dropdown" color={"white"} />
          </HStack>
        </Input>
      )}
    />
  );
}
