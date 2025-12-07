import { approveMatchCodePriceOpportunity, deleteOpportunity, getOpportunities, getTabOpportunities } from "@/api/main/opportunity";
import {
  oppData,
  staffs,
  users
} from "@/api/sampleData";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import LoadMoreButton from "@/components/commons/LoadMoreButton";
import UserNavigate from "@/components/commons/UserNavigate";
import { XDivider } from "@/components/Divider";
import FormSelect from "@/components/FormSelect";
import MenuSheet from "@/components/MenuSheet";
import {
  Box,
  Button,
  ButtonText,
  HStack,
  SvgIcon,
  Text,
  VStack,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import {
  lostReasonMap,
  opportunityLevels,
  opportunityLevelsMap,
  opportunityPriceStatus,
  opportunityPriceStatusMap,
} from "@/constants/opportunity";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles } from "@/constants/user";
import useListData from "@/hooks/useListData";
import useToast from "@/hooks/useToast";
import { useAppContext } from "@/lib/app/Provider";
import { currencyFormat, intersectionUnique } from "@/utils";
import { router, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";

export const OpportunityTab = (props: {type?: string, item: any, triggerRefetch: any, onLoadDone: (data: any, type: string) => void}) => {
  const { type, item, triggerRefetch, onLoadDone } = props;
  const [deleting, setDeleting] = useState(false);
  const [approving, setApproving] = useState(false);
  const { show: showToast } = useToast();
  const { profileData } = useAppContext();
  const [selectedUser, setSelectedUser] = useState<any>();
  const [selectedEmployee, setSelectedEmployee] = useState<any>();

  const {
    data: opportunitiesData,
    load,
    currentPage,
    canLoadMore,
    loading,
    metaData,
    loadMore,
    reload,
    reloading,
    loadingMore,
  } = useListData(getTabOpportunities, "Opportunities");

  useEffect(() => {
    item?.UserName && load({
      params: {
        UserName: type === 'staff' ? selectedUser?.value : item?.UserName,
        EmployeeName: type === 'staff' ? item?.UserName : selectedEmployee?.value,
        TypeId: type === 'staff' ? 2 : 1,
        PageIndex: 1,
      },
      onDone: (data: any) => {
        onLoadDone && onLoadDone(data, "coHoi");
      }
    });
  }, [selectedUser, selectedEmployee?.value, triggerRefetch, type, item?.UserName]);

  const data: any[] = useMemo(() => {
    const opps = opportunitiesData || [];
    const merged = new Map<string, { key: string; title: string; data: any[] }>();
    opps.forEach((section: any) => {
      const key = section.MonthYear;
      const existing = merged.get(key);
      if (existing) {
        existing.data = existing.data.concat(section.Items || []);
      } else {
        merged.set(key, {
          key,
          title: key,
          data: section.Items || [],
        });
      }
    });
    return Array.from(merged.values());
  }, [opportunitiesData]);

  const handleDelete = (id: string) => {
    setDeleting(true);
    deleteOpportunity(id).then((respone: any) => {
      reload();
    }).catch((error: any) => {
      showToast({message: error.message});
    }).finally(() => {
      setDeleting(false);
    });
  };

  const handleApprove = (id: string) => {
    setApproving(true);
    approveMatchCodePriceOpportunity(id).then((respone: any) => {
      reload();
    }).catch((error: any) => {
      showToast({message: error.message});
    }).finally(() => {
      setApproving(false);
    });
  };

  return (
    <VStack className="w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="starBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Cơ hội</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => {
          const params: any = {};
          if (type === 'staff') {
            params.saleUserName = item?.UserName;
          } else {
            params.saleUserName = profileData?.UserName;
            params.fullName = item?.FullName;
            params.phoneNumber = item?.PhoneNumber;
            params.userName = item?.UserName;
            params.affiliateName = item?.AffiliateName;
          }
          router.navigate({
            pathname: "/(private)/new-edit-opportunity",
            params,
        })}}
      >
        <ButtonText>Tạo cơ hội</ButtonText>
        <SvgIcon name="starAdd" color={"white"} />
      </Button>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={(type === 'staff' ? users : staffs).map((user) => ({
            name: type === 'staff' ? user.FullName : `${user.UserName} - ${user.FullName}`,
            value: user.UserName,
          }))}
          className="flex-1"
          placeholder={type === 'staff' ? 'Người dùng' : "Nhân viên"}
        />
      </HStack>
      {data.length > 0 && (<SectionList
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `opp-${item.id}-${index}`}
        scrollEnabled={false}
        sections={data}
        renderItem={({ section, item, index, separators }) => (
          <Item key={`opp-${index}`} disabledUser={type === 'user'} disabledStaff={type==='staff'} item={item} handleDelete={handleDelete} handleApprove={handleApprove} profileData={profileData} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
        ListFooterComponent={!reloading && !loading && canLoadMore ? (
          loadingMore ? <AnimatedLoading /> : <LoadMoreButton onPress={loadMore} />
        ) : null}
      />)}
      {(loading || reloading || deleting || approving) && <AnimatedLoading />}
    </VStack>
  );
};

export const Item = (props: { item: any; disabledUser?: boolean, disabledStaff?: boolean, handleDelete: (id: string) => void, handleApprove: (id: string) => void, profileData: any }) => {
  const { disabledStaff, disabledUser, handleDelete, handleApprove, profileData } = props;
  const item = props.item;
  const [openMenu, setOpenMenu] = useState(false);

  const userRoles = item.User?.Roles?.map((r: any) => {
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
          <TouchableOpacity onPress={() => setOpenMenu(true)}>
            <HStack className="gap-1 items-center">
              <SvgIcon
                name={"starBold"}
                width={20}
                height={20}
                color={Colors.default.primary}
              />
              <Text className="text-primary-0 font-medium flex-1">
                {item.Id}
              </Text>

              <SvgIcon name="threeDot" color={Colors.default.primary} />
            </HStack>
          </TouchableOpacity>

          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Giai đoạn cơ hội
            </Text>
            <Text
              className="flex-1 text-sm font-medium"
              style={{ color: opportunityLevelsMap[item.StageId]?.color }}
            >
              {opportunityLevelsMap[item.StageId]?.name}
            </Text>
          </HStack>
          {opportunityPriceStatusMap[item.StatusId]?.code === "daKhop" ? (
            <>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">Phòng</Text>
                <Text className="flex-1 text-sm">{item.ApartmentName}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Trạng thái tiền thu
                </Text>
                <Text
                  className="flex-1 text-sm font-medium"
                  style={{
                    color: opportunityPriceStatusMap[item.StatusId]?.color,
                  }}
                >
                  {opportunityPriceStatusMap[item.StatusId]?.name}
                </Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Mã tiền thu
                </Text>
                <Text className="flex-1 text-sm">{item.BankNoteId}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị tiền thu
                </Text>
                <Text className="flex-1 text-sm">{currencyFormat(item.Amount)}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền thực tế
                </Text>
                <Text className="flex-1 text-sm">{item.PaymentDateStr}</Text>
              </HStack>
            </>
          ) : (
            <>
              {item.levelOpportunity === "thatBai" && (
                <HStack className="items-center gap-3">
                  <Text className="w-1/3 text-text-extra text-sm">
                    Lý do thất bại
                  </Text>
                  <Text className="flex-1 text-sm">{item.ReasonName}</Text>
                </HStack>
              )}
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Giá trị phòng
                </Text>
                <Text className="flex-1 text-sm">{currencyFormat(item.ApartmentPrice)}</Text>
              </HStack>
              <HStack className="items-center gap-3">
                <Text className="w-1/3 text-text-extra text-sm">
                  Ngày thu tiền dự kiến
                </Text>
                <Text className="flex-1 text-sm">{item.EstimatedPaymentDateStr}</Text>
              </HStack>
            </>
          )}
          <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">
              Ngày cọc
            </Text>
            <Text className="flex-1 text-sm">{item.DepositDateStr}</Text>
          </HStack>
          {!disabledUser && item.User && (
            <HStack className="gap-3">
              <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
              <VStack className="flex-1 gap-1">
                <UserNavigate
                  item={{ name: `${item.User.FullName} - ${item.User.PhoneNumber}`, value: item.User.UserName }}
                />
                <HStack className="gap-1 flex-wrap">
                  {userRoles.map((role: any, index: number) => (
                    <Text
                      key={index}
                      style={{ backgroundColor: role.color || '#96969E' }}
                      className="w-fit text-sm text-white  py-1 px-2 rounded-lg"
                    >
                      {role.name}
                    </Text>
                  ))}
                </HStack>
              </VStack>
            </HStack>
          )}

          {!disabledStaff && <HStack className="items-center gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Nhân viên</Text>
            <UserNavigate className="flex-1" item={{ name: item.SaleUserName, value: item.SaleUserName }} />
          </HStack>}
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tạo</Text>
            <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
          </HStack>
        </VStack>
      </VStack>
      <OpportunityMenu
        item={item}
        handleDelete={handleDelete}
        isOpen={openMenu}
        onClose={() => setOpenMenu(false)}
        handleApprove={handleApprove}
        profileData={profileData}
      />
    </Box>
  );
};

const OpportunityMenu = (props: {
  isOpen?: boolean;
  onClose?: () => any;
  item?: any;
  handleDelete: (id: string) => void;
  handleApprove: (id: string) => void;
  profileData: any;
}) => {
  const { item, handleDelete, handleApprove, profileData } = props;
  const router = useRouter();

  const handlePress = (item: any) => {
    if (item.to) router.navigate({pathname: item.to, params: item.params});
    if (item.action) {
      item.action.handle();
    }
  };

  const roleCodes = profileData?.RoleIds

  const itemsMap = {
    "match-code-price": {
      name: "Khớp mã tiền thu",
      icon: "plug",
      to: "/(private)/match-code-price",
      params: {
        id: item.Id,
      },
    },
    "edit-opportunity": {
      name: "Sửa cơ hội",
      icon: "edit",
      to: "/(private)/new-edit-opportunity",
      params: {
        id: item.Id,
      },
    },
    "edit-code-price": {
      name: "Sửa mã tiền thu",
      icon: "edit",
      to: "/(private)/match-code-price",
      params: {
        id: item.Id,
      },
    },
    "detail-opportunity": {
      name: "Xem cơ hội",
      icon: "eye",
      to: "/(private)/detail-opportunity",
      params: {
        id: item.Id,
      },
    },
    "approve": {
      name: "Duyệt",
      icon: "sign",
      action: {
        handle: () => {
          handleApprove && handleApprove(item.Id);
        },
      },
    },
    "delete": {
      name: "Xoá cơ hội",
      icon: "trash",
      action: {
        handle: () => {
          handleDelete && handleDelete(item.Id);
        },
      },
    },
  };

  const items = useMemo(() => {
    const statusCode = opportunityPriceStatusMap[item.StatusId]?.code;
    const levelCode = opportunityLevelsMap[item.StageId]?.code;
    if (statusCode === "chuaKhop" && (levelCode === "tiemNang" || levelCode === "daCoc")) {
      return [itemsMap["detail-opportunity"], itemsMap["match-code-price"], itemsMap["edit-opportunity"], itemsMap["delete"]];
    }

    if (statusCode === "chuaKhop" && levelCode === "thatBai") {
      return [itemsMap["edit-opportunity"], itemsMap["delete"]];
    }

    if (statusCode === "choDuyet" && ["tiemNang", "daCoc"].includes(levelCode) && intersectionUnique(roleCodes, ['Salesman', 'Digman', 'Leader', 'Manager']).length > 0) {
      return [itemsMap["edit-code-price"], itemsMap["detail-opportunity"]];
    }

    if (statusCode === "choDuyet" && ["tiemNang", "daCoc"].includes(levelCode) && intersectionUnique(roleCodes, ['Admin']).length > 0) {
      return [itemsMap["edit-code-price"], itemsMap["detail-opportunity"], itemsMap["approve"]];
    }

    if (statusCode === "daKhop" && ["thanhCong", "boCoc"].includes(levelCode)) {
      return [itemsMap["detail-opportunity"]];
    }

    if (statusCode === "daKhop" && levelCode === "tiemNang") {
      return [itemsMap["edit-opportunity"], itemsMap["delete"]];
    }

    return [];
  }, [item, roleCodes]);

  return (
    <MenuSheet
      {...props}
      title={
        <HStack className="gap-1 items-center">
          <SvgIcon name="star" color={Colors.default.primary} />
          <Text className="font-medium text-primary-0">{item?.Id}</Text>
        </HStack>
      }
      items={items}
      onPress={handlePress}
    />
  );
};
