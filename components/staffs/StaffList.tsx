import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { groups, offices, staffs, users } from "@/api/sampleData";
import { useCallback, useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { StaffRoles, StaffStatuses } from "@/constants/staff";
import useListData from "@/hooks/useListData";
import { blockUser, getStaffs, unblockUser } from "@/api/main/user";
import { useDataSync } from "@/hooks/useDataSync";
import { serializeSearchParams } from "../users/UserList";
import { loadAllData } from "@/hooks/utils";
import { getGroups } from "@/api/main/group";
import { handleLoadStaffSelections } from "@/utils";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles } from "@/constants/user";
import useToast from "@/hooks/useToast";
import useAutoHideComponent from "@/hooks/useSuccess";
import { useAppContext } from "@/lib/app/Provider";

export default function (props: any) {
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
  } = useListData(getStaffs, "Users");
  const { outdatedData, markUpdated } = useDataSync();
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();
  const [officeOptionData, setOfficeOptionData] = useState<any>({ loading: true });
  const [groupOptionData, setGroupOptionData] = useState<any>({ loading: false });

  useEffect(() => {
    loadAllData({ params: { TypeId: 2 }, fetchHandler: getGroups, listKey: 'lstGroup' }).then((data: any[]) => {
      setOfficeOptionData({ options: data.map((item) => ({ name: item.Name, value: item.Id })), loading: false });
    }).catch(err => {
      setOfficeOptionData({ loadError: err.message, loading: false });
    })
  }, [])

  useEffect(() => {
    if (searchParams.OfficeId) {
      setGroupOptionData({ loading: true });
      loadAllData({ params: { ParentId: searchParams.OfficeId }, fetchHandler: getGroups, listKey: 'lstGroup' }).then((data: any[]) => {
        setGroupOptionData({ options: data.map((item) => ({ name: item.Name, value: item.Id })), loading: false });
      }).catch(err => {
        setGroupOptionData({ loadError: err.message, loading: false });
      })
    } else {
      setGroupOptionData({ loading: false });
    }

  }, [searchParams.OfficeId])

  useEffect(() => {
    load({});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`staff-list`]) {
        reload();
        markUpdated(`staff-list`);
      }
    }, [outdatedData[`staff-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: serializeSearchParams(newItem) });
    setSearchParams(newItem);
  };


  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() => router.navigate("/(private)/new-edit-staff")}
              >
                <ButtonText>Tạo nhân viên</ButtonText>
                <SvgIcon
                  name="staff"
                  width={20}
                  variant="bold"
                  height={20}
                  color={"white"}
                />
              </Button>

              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Nhân viên"
                  loadSelections={handleLoadStaffSelections}
                  defaultLoadSelection
                  value={searchParams.UserName ? {
                    name: searchParams.UserNameLabel || searchParams.UserName,
                    value: searchParams.UserName,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.UserNameLabel = selected?.name;
                    handleSearchChange('UserName', selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Vai trò"
                  selections={Object.keys(StaffRoles).map((key) => {
                    return {
                      value: StaffRoles[key].id,
                      name: StaffRoles[key].name,
                    };
                  })}
                  value={searchParams.RoleId}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) => handleSearchChange('RoleId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Văn phòng"
                  selections={officeOptionData.options}
                  loading={officeOptionData.loading}
                  loadError={officeOptionData.loadError}
                  value={searchParams.OfficeId}
                  placeholder="Chọn văn phòng"
                  clearable
                  onChange={(selected) => handleSearchChange('OfficeId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Nhóm"
                  selections={groupOptionData.options}
                  loading={groupOptionData.loading}
                  loadError={groupOptionData.loadError}
                  value={searchParams.TeamId}
                  placeholder="Chọn nhóm"
                  clearable
                  onChange={(selected) => handleSearchChange('TeamId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  clearable
                  value={
                    searchParams.FromDate && searchParams.ToDate
                      ? [searchParams.FromDate, searchParams.ToDate].join(" - ")
                      : null
                  }
                  onChange={(value) => {
                    const [from, to] = value?.split(' - ') || [];
                    searchParams.FromDate = from
                    handleSearchChange('ToDate', to)
                  }}
                  label="Ngày tạo"
                  placeholder="Chọn khoảng thời gian"
                />
                <FormSelect
                  label="Trạng thái hoạt động"
                  selections={Object.keys(StaffStatuses).map((key) => {
                    return {
                      value: key,
                      name: StaffStatuses[key].name,
                      icon: "dot",
                      iconColor: StaffStatuses[key].color,
                    };
                  })}
                  value={searchParams.IsActive ? 'hoatDong' : searchParams.IsActive === false ? "daKhoa" : null}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => handleSearchChange('IsActive', selected?.value === 'hoatDong' ? true : selected?.value === 'daKhoa' ? false : null)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  label="Ngày hoạt động gần nhất"
                  clearable
                  value={
                    searchParams.FromModifiedDate && searchParams.ToModifiedDate
                      ? [searchParams.FromModifiedDate, searchParams.ToModifiedDate].join(" - ")
                      : null
                  }
                  onChange={(value) => {
                    const [from, to] = value?.split(' - ') || [];
                    searchParams.FromModifiedDate = from
                    handleSearchChange('ToModifiedDate', to)
                  }}
                  placeholder="Chọn khoảng thời gian"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            data={data}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            itemRenderer={UserItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
            }}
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
                    {metaData.TotalRecords}
                  </Text>{" "}
                  nhân viên{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalTeams}
                  </Text>{" "}
                  nhóm
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
      <UserMenu
        user={openMenuUser}
        isOpen={!!openMenuUser}
        onClose={() => setOpenMenuUser(null)}
      />
    </SafeContainer>
  );
}

const UserItem = (props: { item: any, onOpenMenu: (item: any) => void }) => {
  const { onOpenMenu, item } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <HStack className="justify-between items-center">
          <TouchableOpacity onPress={() => onOpenMenu(item)}>
            <HStack className="items-center gap-1">
              <SvgIcon
                width={20}
                height={20}
                name={"staff"}
                variant="bold"
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">
                {item.UserName} - {item.FullName}
              </Text>
            </HStack>
          </TouchableOpacity>
          <SvgIconButton
            name="threeDot"
            onPress={() => onOpenMenu(item)}
          />
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
          <Text className="w-fit text-sm">{item.PhoneNumber}</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
          <Text className="w-fit text-sm font-medium text-secondary-0 flex-1">
            {(item.RoleIds || []).map((roleId: string, index: number) => AllRoleIdMapNames[roleId] || roleId).join(', ')}
          </Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Nhóm</Text>
          <Text className="w-fit text-sm">{(!!item.OfficeName?.length || !!item.TeamName?.length) && [item.OfficeName, item.TeamName].join(' / ')}</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
          <Text className="w-fit text-sm">{item.CreatedDateStr}</Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">
            Trạng thái hoạt động
          </Text>
          <Text className="w-fit text-sm font-medium" style={{
            color: StaffStatuses[item.IsActive ? 'hoatDong' : 'daKhoa']?.color
          }}>
            {item.ActiveName}
          </Text>
        </HStack>
        <HStack className="gap-3">
          <Text className="w-1/3 text-text-extra text-sm">
            Ngày hoạt động gần nhất
          </Text>
          <Text className="w-fit text-sm">{item.ModifiedDateStr}</Text>
        </HStack>
      </VStack>
    </Box>
  );
};

export const UserMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  user?: any;
}) => {
  const { user } = props;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const { show: showSuccess } = useAutoHideComponent()
  const { profileData } = useAppContext();

  const handlePress = (item: any) => {
    if (item.to) router.navigate({ pathname: item.to, params: item.params });

    if (item.action) {
      item.action.handle()
    }
  };

  const items = [
    {
      name: "Thông tin",
      icon: "infoCircleOutline",
      to: "/(private)/detail-staff",
      params: {
        username: user?.UserName
      }
    },
    {
      name: "Xem KPI",
      icon: "kpiBold",
      to: "/(private)/(tabs)/more/kpi-list",
      params: {
        staffUserName: user?.UserName,
        staffFullName: user?.FullName,
      }
    },
    {
      name: "Xem chấm công",
      icon: "menuCheckin",
      to: "/(private)/(tabs)/checkin",
      params: {
        tab: "history",
        staff: user?.UserName,
      }
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
      to: "/(private)/new-edit-staff",
      params: {
        username: user?.UserName
      }
    },
    profileData.RoleIds?.includes("Admin") && {
      name: "Tạo mật khẩu mới",
      icon: "key",
      to: "/(private)/new-password",
      params: {
        username: user?.UserName
      }
    },
    profileData.RoleIds?.includes("Admin") && user?.IsActive && {
      name: "Khoá",
      icon: "unlock",
      action: {
        handle: () => {
          setLoading(true);
          blockUser(user?.UserName).then(res => {
            showSuccess({ message: 'Đã khoá thành công!' })
          }).catch(err => {
            showToast({ message: err.message })
          }).finally(() => {
            setLoading(false);
          })
        }
      }
    },
    profileData.RoleIds?.includes("Admin") && !user?.IsActive && {
      name: "Mở khoá",
      icon: "unlock",
      action: {
        handle: () => {
          setLoading(true);
          unblockUser(user?.UserName).then(res => {
            showSuccess({ message: 'Đã mở khoá thành công!' })
          }).catch(err => {
            showToast({ message: err.message })
          }).finally(() => {
            setLoading(false);
          })
        }
      }
    },
  ].filter(Boolean);

  return (
    <MenuSheet
      {...props}
      loading={loading}
      title={
        <HStack className="gap-1 items-center">
          <SvgIcon name="staff" variant="bold" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{user?.FullName}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
