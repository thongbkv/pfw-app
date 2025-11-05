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
import { staffs, users } from "@/api/sampleData";
import {
  UserLevelIdMap,
  UserLevels,
  UserRoleIdMap,
  UserRoles,
  UserSources,
  UserSourcesIdMap,
  UserStatuses,
  UserStatusIdMap,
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
import useListData from "@/hooks/useListData";
import { blockUser, claimUser, getUsers, unblockUser } from "@/api/main/user";
import { useDataSync } from "@/hooks/useDataSync";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import { formatDate, handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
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
  } = useListData(getUsers, "Users");
  const { outdatedData, markUpdated } = useDataSync();
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();

  useEffect(() => {
    load({});
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`user-list`]) {
        reload();
        markUpdated(`user-list`);
      }
    }, [outdatedData[`user-list`]])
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
          <Container>
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() => router.navigate("/(private)/new-edit-user")}
              >
                <ButtonText>Tạo người dùng</ButtonText>
                <SvgIcon name="addUser" color={"white"} />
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
                  value={searchParams.Manager ? {
                    name: searchParams.ManagerLabel || searchParams.Manager,
                    value: searchParams.Manager,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.ManagerLabel = selected?.name;
                    handleSearchChange('Manager', selected?.value)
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
                  onChange={(selected) => handleSearchChange('RoleId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Giai đoạn"
                  selections={Object.keys(UserLevels).map((key) => {
                    return {
                      value: UserLevels[key].id,
                      name: UserLevels[key].name,
                      icon: "dot",
                      iconColor: UserLevels[key].color,
                    };
                  })}
                  value={searchParams.StageId}
                  placeholder="Chọn giai đoạn"
                  clearable
                  onChange={(selected) => handleSearchChange('StageId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Trạng thái"
                  selections={Object.keys(UserStatuses).map((key) => {
                    return {
                      value: UserStatuses[key].id,
                      name: UserStatuses[key].name,
                      icon: "dot",
                      iconColor: UserStatuses[key].color,
                    };
                  })}
                  value={searchParams.StatusId}
                  placeholder="Chọn trạng thái"
                  clearable
                  onChange={(selected) => handleSearchChange('StatusId', selected?.value)}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  label="Ngày tác động gần nhất"
                  clearable
                  onChange={(value) => {
                    const [from, to] = value?.split(' - ') || [];
                    searchParams.FromModifiedDate = from
                    handleSearchChange('ToModifiedDate', to)
                  }}
                  placeholder="Chọn khoảng thời gian"
                  value={
                    searchParams.FromModifiedDate && searchParams.ToModifiedDate
                      ? [searchParams.FromModifiedDate, searchParams.ToModifiedDate].join(" - ")
                      : null
                  }
                />
                <FormDateRange
                  clearable
                  label="Ngày tạo tài khoản"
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
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={data}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemRenderer={UserItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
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
                    {metaData.TotalRecords}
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
        reload={reload}
        onClose={() => setOpenMenuUser(null)}
      />
    </SafeContainer>
  );
}

const UserItem = (props: { onOpenMenu: (item: any) => void, item: any }) => {
  const { onOpenMenu, item } = props;
  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="justify-between items-center">
            <TouchableOpacity
              onPress={() => onOpenMenu(item)}
            >
              <HStack className="items-center">
                <SvgIcon
                  width={20}
                  height={20}
                  name={"user"}
                  color={Colors.default.primary}
                />
                <Text className="text-primary font-medium">{item.FullName}</Text>
              </HStack>
            </TouchableOpacity>
            <SvgIconButton
              name="threeDot"
              onPress={() => onOpenMenu(item)}
            />
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Vai trò</Text>
            <HStack className="gap-2 flex-wrap flex-1">
              {item.RoleIds?.map((roleId: string, index: number) =>
              <Text key={index} style={{backgroundColor: UserRoles[UserRoleIdMap[roleId]]?.color}} className="w-fit text-sm px-2 py-1 rounded-lg text-white">
                {UserRoles[UserRoleIdMap[roleId]]?.name}
              </Text>)}
            </HStack>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <HStack className="gap-2">
              {!!item.Manager?.length && <UserNavigate type="staff" item={{ value: item.Manager }} />}
              {!!item.AffiliateName?.length && <UserNavigate type="staff" item={{ value: item.AffiliateName }} />}
            </HStack>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nguồn</Text>
            <Text className="w-fit text-sm">{item.SourceName}</Text>
          </HStack>
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Số điện thoại</Text>
            <Text className="w-fit text-sm">{item.PhoneNumber}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Giai đoạn</Text>
            <Text
              className="w-fit text-sm font-medium"
              style={{ color: UserLevels[UserLevelIdMap[item.UserStageId]]?.color }}
            >
              {item.UserStageName}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Trạng thái</Text>
            <Text
              className="w-fit text-sm font-medium text-primary-0"
              style={{ color: UserStatuses[UserStatusIdMap[item.JobStatusId]]?.color }}
            >
              {item.UserStatusName}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Tác động gần nhất
            </Text>
            <Text className="w-fit text-sm">
              {item.JobTypeName} {item.JobTypeName !== "--" &&
              <>
              <Text className="text-sm">{"("}Tổng:{" "}</Text>
              <Text className="text-sm text-error-0">{item.JobTotal}</Text>
              <Text className="text-sm">{")"}</Text>
              </>}
            </Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nội dung</Text>
            <Text className="w-fit text-sm">{item.JobName}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Ngày tác động gần nhất
            </Text>
            <Text className="w-fit text-sm">{item.ModifiedDateStr}</Text>
          </HStack>
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className="w-fit text-sm">{item.CreatedDateStr}</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};

const UserMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  user?: any;
  reload: any
}) => {
  const { user, reload } = props;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { show: showToast } = useToast();
  const { show: showSuccess } = useAutoHideComponent()
  const { profileData } = useAppContext();

  const handlePress = (item: any) => {
    if (item.to) router.navigate({pathname: item.to, params: item.params});
    if (item.action) {
      item.action.handle()
    }
  };

  const items = [
    {
      name: "Thông tin",
      icon: "infoCircleOutline",
      to: "/(private)/detail-user",
      params: {
        username: user?.UserName
      }
    },
    {
      name: "Nhận quản lý",
      icon: "exporter",
      action: {
        handle: () => {
          setLoading(true);
          claimUser(user?.UserName).then(res => {
            showSuccess({message: 'Đã nhận quản lý thành công!', onAutoClose: () => {
              reload();
            },})
          }).catch(err => {
            showToast({message: err.message})
          }).finally(() => {
            setLoading(false);
          })
        }
      }
    },
    {
      name: "Tạo công việc",
      icon: "jobAdd",
      to: "/(private)/new-edit-job",
      params: {
        userName: user?.UserName,
        fullName: user?.FullName,
        mobile: user?.PhoneNumber,
      }
    },
    {
      name: "Tạo nhắc lịch",
      icon: "reminderAdd",
      to: "/(private)/new-edit-reminder",
      params: {
        userName: user?.UserName,
        fullName: user?.FullName,
        mobile: user?.PhoneNumber,
      }
    },
    {
      name: "Tạo cơ hội",
      icon: "starAdd",
      to: "/(private)/new-edit-opportunity",
      params: {
        userName: user?.UserName,
        fullName: user?.FullName,
        phoneNumber: user?.PhoneNumber,
        affiliateName: user?.AffiliateName,
      }
    },
    {
      name: "Chỉnh sửa",
      icon: "edit",
      to: "/(private)/new-edit-user",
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
            showSuccess({message: 'Đã khoá thành công!', onAutoClose: () => {
              reload();
            },})
          }).catch(err => {
            showToast({message: err.message})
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
            showSuccess({message: 'Đã mở khoá thành công!', onAutoClose: () => {
              reload();
            }});
          }).catch(err => {
            showToast({message: err.message})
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

export const serializeSearchParams = (params: { [key: string]: any }) => {
  const result: any = {};
  Object.keys(params).forEach((key) => {
    if (params[key] === 0 || params[key] || params[key] === false) {
      let value = params[key];
      if (['ToModifiedDate', 'FromModifiedDate', 'FromDate', 'ToDate'].includes(key)) {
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