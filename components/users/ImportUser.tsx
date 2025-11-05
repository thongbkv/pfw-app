import { ScrollView, View } from "react-native";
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
import { staffs, userImportData, users } from "@/api/sampleData";
import {
  ImportUserStatus,
  ImportUserStatusIdMap,
  UserLevels,
  UserRoleIdMap,
  UserRoles,
  UserSources,
  UserStatuses,
} from "@/constants/user";
import { useCallback, useEffect, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { XDivider } from "../Divider";
import UserNavigate from "../commons/UserNavigate";
import { getLeadUsers } from "@/api/main/user";
import useListData from "@/hooks/useListData";
import { formatDate, handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import FormSearchableMultiSelect from "../FormSearchableMultiSelect";
import { loadTargetAreas } from "@/api/main/address";
import { useDataSync } from "@/hooks/useDataSync";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({
    ClaimStatusId: ImportUserStatus.chuaNhan.id,
  });
  const [openMenuUser, setOpenMenuUser] = useState<any>();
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
  } = useListData(getLeadUsers, "Users");
  const [targetAreasData, setTargetAreasData] = useState<any>({
    loading: false,
  });
  const { outdatedData, markUpdated } = useDataSync();

  useEffect(() => {
    load({params: searchParams});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`user-import-list`]) {
        reload();
        markUpdated(`user-import-list`);
      }
    }, [outdatedData[`user-import-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: serializeSearchParams(newItem) });
    setSearchParams(newItem);
  };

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

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container>
            <VStack className="gap-6">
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
                  value={searchParams.EmployeeName ? {
                    name: searchParams.EmployeeNameLabel || searchParams.EmployeeName,
                    value: searchParams.EmployeeName,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.EmployeeNameLabel = selected?.name;
                    handleSearchChange("EmployeeName", selected?.value)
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
                  value={searchParams.RoleId}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) =>
                    handleSearchChange("RoleId", selected?.value)
                  }
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableMultiSelect
                  value={(searchParams.DistrictIds || "")
                    .split(",")
                    .filter((id: string) => id.length)}
                  onChange={(selected) =>
                    handleSearchChange("DistrictIds", selected.map((it: any) => it.value).join(","))
                  }
                  selections={targetAreasData.options}
                  label="Khu vực quan tâm"
                  placeholder="Tìm theo tên quận"
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  clearable
                  label="Ngày tạo"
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
                  placeholder="Chọn khoảng thời gian"
                />
                <FormSelect
                  label="Nguồn"
                  selections={Object.keys(UserSources).map((key) => {
                    return {
                      value: UserSources[key].id,
                      name: UserSources[key].name,
                    };
                  })}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                  value={searchParams.SourceId}
                  placeholder="Chọn nguồn"
                  clearable
                  onChange={(selected) => handleSearchChange('SourceId', selected?.value)}
                />
                <FormSelect
                  label="Trạng thái nhận"
                  selections={Object.keys(ImportUserStatus).map((key) => {
                    return {
                      value: ImportUserStatus[key].id,
                      name: ImportUserStatus[key].name,
                      icon: "dot",
                      iconColor: ImportUserStatus[key].color,
                    };
                  })}
                  value={searchParams.ClaimStatusId}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => handleSearchChange('ClaimStatusId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={data}
            itemRenderer={ImportUserItem}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemProps={{
            }}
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
                    {metaData?.TotalRecords}
                  </Text>{" "}
                  người dùng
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

export const ImportUserItem = (props: { item: any }) => {
  const { item } = props;

  const handleClaimUser = () => {
    router.navigate({
      pathname: "/(private)/new-edit-user",
      params: {
        is_import: 1,
        username: item.UserName,
        data: JSON.stringify(item),
      },
    });
  };

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="justify-between items-center">
            <HStack className="items-center">
              <SvgIcon
                width={20}
                height={20}
                name={"user"}
                color={Colors.default.primary}
              />
              <Text className="text-primary font-medium">{item.FullName}</Text>
            </HStack>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
            <Text className="w-fit flex-1 text-sm">{item.PhoneHide}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
            <HStack className="gap-2 flex-wrap flex-1">
              {(item.RoleIds || []).map((roleId: string, index: number) => <Text key={index} style={{backgroundColor: UserRoles[UserRoleIdMap[roleId]]?.color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
                  {UserRoles[UserRoleIdMap[roleId]]?.name}
              </Text>)}
            </HStack>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Khu vực</Text>
            <Text className="w-fit flex-1 text-sm">{item.TargetAreaStr}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className="w-fit flex-1 text-sm">{item.CreatedDateStr}</Text>
          </HStack>
          {!!item.AffiliateName?.length && 
            <HStack className="items-center gap-3">
              <Text className="w-1/3 text-text-extra text-sm">Affiliate</Text>
              <View className="flex-1">
                <UserNavigate type="staff" item={{name: item.AffiliateName, value: item.AffiliateName}}/>
              </View>
            </HStack>
          }
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nguồn</Text>
            <Text className="w-fit flex-1 text-sm">{item.SourceStr}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
            <Text className="w-fit flex-1 text-sm font-medium" style={{color: ImportUserStatus[ImportUserStatusIdMap[item.ClaimStatusId]]?.color}}>{item.ClaimStatusStr}</Text>
          </HStack>
          {ImportUserStatusIdMap[item.ClaimStatusId] === 'daNhan' && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <View className="flex-1"><UserNavigate type="staff" item={{name: item.Manager, value: item.Manager}}/></View>
          </HStack>}
          {ImportUserStatusIdMap[item.ClaimStatusId] === 'chuaNhan' && <Button action="secondary" style={{
            boxShadow: "0px 2px 8px 0px #00597F4D"
          }}
          onPress={handleClaimUser}
          >
            <ButtonText>Nhận quản lý</ButtonText>
          </Button>}
        </VStack>
      </VStack>
    </Box>
  );
};

const serializeSearchParams = (params: { [key: string]: any }) => {
  const result: any = {};
  Object.keys(params).forEach((key) => {
    if (params[key] === 0 || params[key] || params[key] === false) {
      let value = params[key];
      if (['FromDate', 'ToDate'].includes(key)) {
        value = formatDate(params[key], {
          valueFormat: DATE_FORMAT,
          outputFormat: UPDATE_DATE_FORMAT,
        });
      }
      result[key] = value;
    }
  });

  return result;
};

const UserMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  user?: any;
}) => {
  const { user } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate(item.to);
  };

  const items = [
    {
      name: "Thông tin",
      icon: "infoCircleOutline",
      to: "/(private)/detail-user",
    },
    {
      name: "Tạo công việc",
      icon: "jobAdd",
    },
    {
      name: "Tạo nhắc lịch",
      icon: "reminderAdd",
    },
    {
      name: "Tạo cơ hội",
      icon: "starAdd",
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
    },
    {
      name: "Tạo mật khẩu mới",
      icon: "key",
      to: "/(private)/new-password",
    },
    {
      name: "Khoá",
      icon: "unlock",
    },
  ];

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1">
          <SvgIcon name="user" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{user?.FullName}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
