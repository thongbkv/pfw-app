import { revData, users } from "@/api/sampleData";
import { Colors } from "@/constants/Colors";
import { revMethods, revMethodsIdMap, revRange, revStatus, revStatusIdMap, revTypesIdMap } from "@/constants/rev";
import useToast from "@/hooks/useToast";
import { copyToClipboard, currencyFormat, formatDate, handleLoadRevCodesSelections, handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import Container from "../commons/Container";
import SafeContainer from "../commons/SafeContainer";
import UserNavigate from "../commons/UserNavigate";
import ContentContainer from "../ContentContainer";
import FormDateRange from "../FormDateRange";
import FormSearchableSelect from "../FormSearchableSelect";
import FormSelect from "../FormSelect";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack
} from "../ui";
import { deleteRevenue, getRevenues } from "@/api/main/revenue";
import useListData from "@/hooks/useListData";
import { useDataSync } from "@/hooks/useDataSync";
import FormInput from "../FormInput";
import { UserRoleIdMap, UserRoles } from "@/constants/user";
import { useAppContext } from "@/lib/app/Provider";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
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
  } = useListData(getRevenues, "BankNotes");
  const { show: showToast } = useToast();
  const [deleting, setDeleting] = useState(false);
  const { profileData, isLoading } = useAppContext();

  useEffect(() => {
    load({
      params: {},
    });
    setSearchParams({});
  }, []);
  const { outdatedData, markUpdated } = useDataSync();


  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`revenues-list`]) {
        reload();
        markUpdated(`revenues-list`);
      }
    }, [outdatedData[`revenues-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: newItem });
    setSearchParams(newItem);
  };

  const handleDelete = (id: string) => {
    setDeleting(true);
    deleteRevenue(id).then((respone: any) => {
      reload();
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setDeleting(false);
    });
  };

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore || deleting}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() =>
                  router.navigate({
                    pathname: "/(private)/new-edit-revenue",
                  })
                }
              >
                <ButtonText>Tạo tiền thu</ButtonText>
                <SvgIcon
                  name="revenueBold"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormInput
                  label="Mã tiền thu"
                  placeholder="Tìm theo mã tiền thu"
                  bgColor="white"
                  clearable
                  leftSlot={<SvgIcon name="search" color={Colors.default.primary} />}
                  value={searchParams.Keyword}
                  onBlur={({ value }) => {
                    handleSearchChange("Keyword", value)
                  }}
                />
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
                    name: searchParams.EmployeeLabel || searchParams.EmployeeName,
                    value: searchParams.EmployeeName,
                  } : null}
                  placeholder="Tìm theo họ tên, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    searchParams.EmployeeLabel = selected?.name;
                    handleSearchChange("EmployeeName", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Trạng thái tiền thu"
                  clearable
                  selections={Object.keys(revStatus).map((key) => {
                    return {
                      value: revStatus[key].value,
                      name: revStatus[key].name,
                      icon: "dot",
                      iconColor: revStatus[key].color,
                    };
                  })}
                  value={searchParams.StatusId}
                  placeholder="Chọn trạng thái"
                  onChange={(selected) => {
                    handleSearchChange("StatusId", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Giá trị tiền thu"
                  clearable
                  selections={revRange}
                  value={searchParams.PriceId}
                  placeholder="Chọn khoảng giá"
                  onChange={(selected) => {
                    handleSearchChange("PriceId", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  onChange={(value) => {
                    if (value) {
                      const [from, to] = value.split(" - ");
                      searchParams.FromPaymentDate = from;

                      searchParams.FromPaymentDate = formatDate(from, {
                        valueFormat: DATE_FORMAT,
                        outputFormat: UPDATE_DATE_FORMAT,
                      });
                      searchParams.ToPaymentDate = formatDate(to, {
                        valueFormat: DATE_FORMAT,
                        outputFormat: UPDATE_DATE_FORMAT,
                      });
                      handleSearchChange(
                        "ToPaymentDate",
                        searchParams.ToPaymentDate
                      );
                    } else {
                      searchParams.FromPaymentDate = null;
                      handleSearchChange("ToPaymentDate", null);
                    }
                  }}
                  value={
                    searchParams.FromPaymentDate && searchParams.ToPaymentDate
                      ? [
                        formatDate(searchParams.FromPaymentDate, {
                          valueFormat: UPDATE_DATE_FORMAT,
                          outputFormat: DATE_FORMAT,
                        }),
                        formatDate(searchParams.ToPaymentDate, {
                          valueFormat: UPDATE_DATE_FORMAT,
                          outputFormat: DATE_FORMAT,
                        }),
                      ].join(" - ")
                      : null
                  }
                  clearable
                  label="Ngày thu tiền thực tế"
                  placeholder="Chọn khoảng thời gian"
                />
                <FormSelect
                  label="Hình thức thanh toán"
                  selections={revMethods}
                  value={searchParams.TypeId}
                  clearable
                  placeholder="Chọn hình thức thanh toán"
                  onChange={(selected) => {
                    handleSearchChange("TypeId", selected?.value)
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            contentHeader={<Summary data={metaData} />}
            data={data}
            loading={loadingMore}
            currentPage={currentPage}
            loadMore={canLoadMore}
            onPressLoadMore={loadMore}
            itemRenderer={RevItem}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
              handleDelete: (id: string) => handleDelete(id),
              profileData: profileData,
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="revenueFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData?.TotalRecords}
                  </Text>{" "}
                  tiền thu
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const Summary = (props: { data: any }) => {
  const { data } = props;

  return (
    <VStack className="gap-2 mb-6">
      <HStack className="gap-2">
        <SummaryItem
          name="Tiền thu thực tế"
          value={currencyFormat(data.AmountTotal || 0) || '--'}
          icon="revenueBig"
          color="#356DF1"
          bgColor="#EBF5FF"
        />
      </HStack>
    </VStack>
  );
};

const SummaryItem = (props: {
  name: string;
  value: string;
  color: string;
  bgColor: string;
  icon: string;
}) => {
  const { name, value, color, bgColor, icon } = props;
  return (
    <View
      className="rounded-lg flex-1"
      style={{
        paddingTop: 14,
        paddingBottom: 14,
        backgroundColor: bgColor,
      }}
    >
      <HStack
        className="px-3 justify-between items-center"
        style={{ borderLeftWidth: 2, borderLeftColor: color }}
      >
        <VStack className="gap-1">
          <Text className="text-xs">{name}</Text>
          <Text className="text-sm font-medium" style={{ color: color }}>
            {value}
          </Text>
        </VStack>
        <SvgIcon name={icon} />
      </HStack>
    </View>
  );
};

const RevItem = (props: { item: any, handleDelete: (id: string) => void, profileData: any }) => {
  const { item, handleDelete, profileData } = props;
  const [openMenu, setOpenMenu] = useState(false);
  const { show: showToast } = useToast()

  const isAdmin = profileData.RoleIds?.includes('Admin');

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <SvgIcon
              name={"revenueBold"}
              width={20}
              height={20}
              color={Colors.default.primary}
            />
            <Text className="text-primary-0 font-medium flex-1">
              {item.Id}
            </Text>
            <HStack className="gap-6">
              <TouchableOpacity onPress={() => copyToClipboard(item.Id).then(res => showToast({ message: 'Đã copy', action: 'success' }))}>
                <SvgIcon
                  name="copy"
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
              </TouchableOpacity>
              {revStatusIdMap[item.StatusId]?.code === "chuaKhop" && (
                <>
                  <TouchableOpacity>
                    <SvgIcon
                      name="threeDot"
                      width={20}
                      height={20}
                      color={Colors.default.primary}
                      onPress={() => setOpenMenu(true)}
                    />
                  </TouchableOpacity>
                  <RevMenu
                    item={item}
                    isOpen={openMenu}
                    isAdmin={isAdmin}
                    onClose={() => setOpenMenu(false)}
                    handleDelete={handleDelete}
                  />
                </>
              )}
            </HStack>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Giá trị tiền thu
            </Text>
            <Text className="flex-1 text-sm">{currencyFormat(item.Amount)}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày thu tiền</Text>
            <Text className="flex-1 text-sm">{item.PaymentDateStr}</Text>
          </HStack>

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Trạng thái tiền thu
            </Text>
            <Text
              className="flex-1 text-sm font-medium"
              style={{
                color: revStatusIdMap[item.StatusId]?.color,
              }}
            >
              {item.StatusName}
            </Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Hình thức thanh toán
            </Text>
            <Text className="flex-1 text-sm">{item.TypeName}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Loại tiền thu
            </Text>
            <Text className="flex-1 text-sm">{revTypesIdMap[item.ReceiptTypeId]?.name}</Text>
          </HStack>
          <HStack className=" gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Ghi chú tiền thu
            </Text>
            <Text className="flex-1 text-sm">{item.Content}</Text>
          </HStack>
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người tạo</Text>
            <UserNavigate className="flex-1" type="staff" item={{ value: item.CreatedBy }} />
          </HStack>
          {revStatusIdMap[item.StatusId]?.code === "daKhop" && (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Mã cơ hội</Text>
                <Text className="flex-1 text-sm">{item.OpportunityId}</Text>
              </HStack>
              <HStack className="gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Người dùng
                </Text>
                {item.User && <VStack className="flex-1 gap-1">
                  <UserNavigate
                    item={{ name: `${item.User.FullName} - ${item.User.PhoneNumber}`, value: item.User.UserName }}
                  />
                  <HStack className="gap-1 flex-wrap">
                    {item.User.Roles.map((role: any, index: number) => (
                      <Text
                        key={index}
                        style={{ backgroundColor: UserRoles[UserRoleIdMap[role]]?.color || '#96969E' }}
                        className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                      >
                        {UserRoles[UserRoleIdMap[role]]?.name || role}
                      </Text>
                    ))}
                  </HStack>
                </VStack>}
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
                <UserNavigate className="flex-1" type="staff" item={{ value: item.SaleUserName }} />
              </HStack>
            </>
          )}
        </VStack>
      </VStack>
    </Box>
  );
};

const RevMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  item?: any;
  handleDelete: (id: string) => void;
  isAdmin: boolean;
}) => {
  const { item, handleDelete, isAdmin } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate({ pathname: item.to, params: item.params });
    if (item.action) {
      item.action.handle();
    }
  };

  const items = [
    !isAdmin && {
      name: "Tạo cơ hội",
      icon: "starAdd",
      to: "/(private)/new-edit-opportunity",
      params: {}
    },
    isAdmin && {
      name: "Sửa",
      icon: "edit",
      to: "/(private)/new-edit-revenue",
      params: {
        id: item.Id,
      },
    },

    isAdmin && {
      name: "Xoá",
      icon: "trashOutline",
      action: {
        handle: () => {
          handleDelete(item.Id);
        },
      },
    },
  ].filter(Boolean);

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1 items-center">
          <SvgIcon name="revenueBold" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{item?.Id}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
