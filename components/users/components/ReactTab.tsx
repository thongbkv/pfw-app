import { getReacts } from "@/api/main/react";
import LoadMoreButton from "@/components/commons/LoadMoreButton";
import UserNavigate from "@/components/commons/UserNavigate";
import CustomTouchableOpacity from "@/components/CustomTouchableOpacity";
import { XDivider } from "@/components/Divider";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { StatusSelect } from "@/components/reminders/ReminderList";
import { HStack, SvgIcon, VStack, Text, Box } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { opportunityLevels, opportunityPriceStatusMap } from "@/constants/opportunity";
import { AllRoleIdMapNames, UserRoleIdMap, UserRoles, UserStatuses } from "@/constants/user";
import useListData from "@/hooks/useListData";
import { handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { SectionList, TouchableOpacity, View } from "react-native";
import { ReactTypes, IdToReactType, EntityTypeMap } from "@/constants/react";
import { revStatusIdMap } from "@/constants/rev";

export const ReactTab = (props: { type: string, item: any, triggerRefetch: boolean, onLoadDone: (data: any, type: string) => void }) => {
  const [openCarousel, setOpenCarousel] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>();
  const [selectedEmployee, setSelectedEmployee] = useState<any>();
  const [selectedJobType, setSelectedJobType] = useState<any>();
  const { type, item, triggerRefetch, onLoadDone } = props;
  const [userStaffs, setUserStaffs] = useState<any[]>([]);

  const {
    data: reactsData,
    load,
    currentPage,
    canLoadMore,
    loading,
    metaData,
    loadMore,
    reload,
    reloading,
    loadingMore,
  } = useListData(getReacts, "Tracks");

  useEffect(() => {

    item?.UserName && load({
      params: {
        userName: type === 'staff' ? selectedUser?.value : item?.UserName,
        employeeName: type === 'staff' ? item?.UserName : selectedEmployee?.value,
        typeId: type === 'staff' ? 2 : 1,
        actionId: selectedJobType?.value,
        PageIndex: 1,
      },
      onDone: (data: any) => {
        onLoadDone && onLoadDone(data, "tacDong");
      }
    });
  }, [selectedUser, selectedEmployee?.value, selectedJobType?.value, triggerRefetch, type, item?.UserName]);

  const reacts: any[] = useMemo(() => {
    const tracks = reactsData || [];
    const merged = new Map<string, { key: string; title: string; data: any[] }>();
    tracks.forEach((section: any) => {
      const key = section.MonthYear;
      const existing = merged.get(key);
      if (existing) {
        existing.data = existing.data.concat(section.Tracks || []);
      } else {
        merged.set(key, {
          key,
          title: key,
          data: section.Tracks || [],
        });
      }
    });
    return Array.from(merged.values());
  }, [reactsData]);

  useEffect(() => {
    if (type === 'staff') {
      handleLoadUserSelections().then((data: any) => {
        setUserStaffs(data)
      })
    } else if (type === 'user') {
      handleLoadStaffSelections().then((data: any) => {
        setUserStaffs(data)
      })
    }
  }, [type])

  return (
    <VStack className="w-full gap-6">
      <HStack className="items-center gap-2">
        <SvgIcon name="react" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Tác động</Text>
      </HStack>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={Object.keys(ReactTypes).map((key) => ({
            name: ReactTypes[key].name,
            value: ReactTypes[key].id,
          }))}
          className="flex-1"
          placeholder="Loại tác động"
          clearable
          isSimpleText
          value={selectedJobType}
          onChange={(value: any) => {
            setSelectedJobType(value);
          }}
        />
        <FormSelect
          selections={userStaffs}
          className="flex-1"
          clearable
          isSimpleText
          placeholder={type === 'staff' ? 'Người dùng' : "Nhân viên"}
          value={type === 'staff' ? selectedUser : selectedEmployee}
          onChange={(value: any) => {
            if (type === 'staff') {
              setSelectedUser(value);
            } else {
              setSelectedEmployee(value);
            }
          }}
        />
      </HStack>

      {reacts.length > 0 && (
        <SectionList
          ItemSeparatorComponent={({ highlighted }) => (
            <View className="w-full h-3 bg-white" />
          )}
          keyExtractor={(item) => `react-${item?.Id ?? item?.id ?? ''}`}
          scrollEnabled={false}
          sections={reacts}
          renderItem={({ section, item, index, separators }) => {
            if (type === 'user') {
              item.Employee = item.CreatedBy
            }
            if (type === 'staff') {
              item.ProfileUsername = item.User
            }
            return (
              <Item item={item} openCarousel={(data) => setOpenCarousel(data)} disableUser={type !== 'staff'} disableStaff={type === 'staff'} />
            )
          }}
          SectionSeparatorComponent={({ leadingItem }) =>
            leadingItem && <View className="w-full h-6 bg-white" />
          }
          renderSectionHeader={({ section: { title } }) => (
            <Text className="font-medium mb-3">{title}</Text>
          )}
          ListFooterComponent={!reloading && !loading && canLoadMore ? (
            loadingMore ? <AnimatedLoading /> : <LoadMoreButton onPress={loadMore} />
          ) : undefined}
        />
      )}
      {(loading || reloading) && <AnimatedLoading />}

      {openCarousel && (
        <Carousel
          open={!!openCarousel}
          onClose={() => setOpenCarousel(null)}
          data={openCarousel}
        />
      )}
    </VStack>
  );
};

const itemSchema: any = {
  danKhachXemPhong: {
    name: "Dẫn khách xem phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["detail"],
  },
  khaoSatPhong: {
    name: "Khảo sát phòng",
    icon: "jobBold",
    action: "edit",
    fields: ["detail"],
  },
  goiDien: {
    name: "Gọi điện",
    icon: "jobBold",
    action: "edit",
    fields: ["detail"],
  },
  nhanTin: {
    name: "Nhắn tin",
    icon: "jobBold",
    action: "edit",
    fields: ["detail"],
  },
  thayDoiThongTin: {
    name: "Thay đổi thông tin",
    icon: "react",
    action: "view",
    fields: ["detail"],
  },
  nhacLich: {
    name: "Nhắc lịch",
    icon: "reminderBold",
    action: "edit",
    fields: ["detail"],
  },
  ghiChu: {
    name: "Ghi chú",
    icon: "jobBold",
    action: "edit",
    fields: ["detail"],
  },
  coHoi: {
    name: "Cơ hội",
    icon: "starBold",
    action: "showMenu",
    fields: [
      "detail",
    ],
  },
  tienThu: {
    name: "Tiền thu",
    icon: "revenueBold",
    action: "showMenu",
    fields: [
      "detail",
    ],
  },
  dangTin: {
    name: "Đăng tin",
    action: "edit",
    icon: "jobBold",
    fields: ["detail"],
  },
};

export const Item = (props: { item: any; openCarousel: (data: any) => void, disableUser?: boolean, disableStaff?: boolean }) => {
  const { openCarousel } = props;
  const item = props.item;
  const schema = itemSchema[IdToReactType[item.ActionId]?.code];

  const navigateToJobEdit = () => {
    router.navigate({ pathname: "/(private)/new-edit-job", params: { id: item.EntityId } });
  }

  const navigateToOpportunityEdit = (mode: 'edit' | 'view') => {
    if (mode === 'edit') {
      router.navigate({ pathname: "/(private)/new-edit-opportunity", params: { id: item.EntityId } });
    } else {
      router.navigate({ pathname: "/(private)/detail-opportunity", params: { id: item.EntityId } });
    }
  }

  const navigateToUserEdit = () => {
    router.navigate({ pathname: "/(private)/new-edit-user", params: { username: item.UserName } });
  }
  const navigateToBankNoteEdit = () => {
    router.navigate({ pathname: "/(private)/new-edit-revenue", params: { id: item.EntityId } });
  }

  const hanClickAction = () => {
    if (item.TypeId && EntityTypeMap[item.TypeId] === 'job') {
      navigateToJobEdit()
    } else if (item.TypeId && EntityTypeMap[item.TypeId] === 'opportunity') {
      const oppStatus = opportunityPriceStatusMap[item.BankNoteStatusId]
      if (!oppStatus?.code || oppStatus?.code === 'chuaKhop') {
        navigateToOpportunityEdit('edit')
      } else {
        navigateToOpportunityEdit('view')
      }
    } else if (item.TypeId && EntityTypeMap[item.TypeId] === 'user') {
      navigateToUserEdit()
    } else if (item.TypeId && EntityTypeMap[item.TypeId] === 'bankNote') {
      const revStatus = revStatusIdMap[item.BankNoteStatusId]
      if (revStatus?.code === 'chuaKhop') {
        navigateToBankNoteEdit()
      }
    }
  }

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

  if (!schema) {
    return null;
  }

  return (
    <Box className="rounded-xl border-[1.5px] p-2">
      <VStack className="gap-3">
        <VStack className="gap-3">
          <HStack className="gap-1 items-center">
            <CustomTouchableOpacity className="flex-1" onPress={hanClickAction}>
              <HStack className="gap-1 items-center">
                <SvgIcon
                  name={schema.icon}
                  width={20}
                  height={20}
                  color={Colors.default.primary}
                />
                <Text className="text-primary-0 font-medium">
                  {schema.name}
                </Text>
              </HStack>
            </CustomTouchableOpacity>

            {item.TypeId && EntityTypeMap[item.TypeId] === 'job' ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="edit"
                  color={Colors.default.primary}
                  onPress={hanClickAction}
                />
              </CustomTouchableOpacity>
            ) : item.TypeId && EntityTypeMap[item.TypeId] === 'user' ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="info"
                  variant="circleOutline"
                  color={Colors.default.primary}
                  onPress={hanClickAction}
                />
              </CustomTouchableOpacity>
            ) : item.TypeId && EntityTypeMap[item.TypeId] === 'opportunity' ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="threeDot"
                  color={Colors.default.primary}
                  onPress={hanClickAction}
                />
              </CustomTouchableOpacity>
            ) : item.TypeId && EntityTypeMap[item.TypeId] === 'bankNote' ? (
              <CustomTouchableOpacity>
                <SvgIcon
                  name="threeDot"
                  color={Colors.default.primary}
                  onPress={hanClickAction}
                />
              </CustomTouchableOpacity>
            ) : undefined}
          </HStack>
          {schema.fields.map((field: string, index: number) => (
            <AttributeRow
              key={index}
              code={field}
              data={item}
              onOpenCarousel={openCarousel}
            />
          ))}
          {!props.disableUser && <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Người dùng</Text>
            {!!item.ProfileUsername && <VStack className="gap-1 flex-1">
              <UserNavigate item={{ name: `${item.ProfileUsername.FullName} - ${item.ProfileUsername.PhoneNumber}`, value: item.ProfileUsername.UserName }} />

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
            <UserNavigate className="flex-1" type="staff" item={{ value: item.Employee }} />
          </HStack>}
        </VStack>
        <XDivider />
        <VStack className="gap-2">
          <HStack className="gap-3">
            <Text className="w-1/3 text-text-extra text-sm">Ngày tác động</Text>
            <Text className=" flex-1 text-sm">{item.CreatedDateStr}</Text>
          </HStack>
        </VStack>
      </VStack>
    </Box>
  );
};

const AttributeRow = (props: {
  code: string;
  data: any;
  type?: string;
  onOpenCarousel: (data: any) => void;
}) => {
  const { code, data, type, onOpenCarousel } = props;
  let LeftComponent = () => (
    <Text className="flex-1 text-sm">{data[code]}</Text>
  );
  if (code === "checkin") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm text-primary-0 font-medium underline">
        {data['checkinAddress']}
      </Text>
    );
  } else if (code === "Urls") {
    LeftComponent = () => (
      !!data[code]?.length ? <TouchableOpacity
        className="flex-1"
        onPress={() => onOpenCarousel(data[code]?.map((item: any) => ({ type: "image", uri: item })))}
      >
        <HStack className="gap-1 items-center">
          <SvgIcon name="eyeImage" color="#356DF1" />
          <Text
            style={{ color: "#356DF1" }}
            className="flex-1 text-sm font-medium underline"
          >
            Xem
          </Text>
        </HStack>
      </TouchableOpacity> : <></>
    );
  } else if (code === "detail") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">
        {data[code] ? (
          <HStack className="gap-1 items-center">
            <Text
              style={{ color: UserStatuses[data[code].statusFrom].color }}
              className="text-sm"
            >
              {UserStatuses[data[code].statusFrom].name}
            </Text>
            <SvgIcon name="next" width={16} height={16} />
            <Text
              style={{ color: UserStatuses[data[code].statusTo].color }}
              className="text-sm"
            >
              {UserStatuses[data[code].statusTo].name}
            </Text>
          </HStack>
        ) :
          data.Content ? (
            <Text className="flex-1 text-sm">{data.Content}</Text>
          ) : (
            "--"
          )}
      </Text>
    );
  } else if (code === "levelOpportunity") {
    LeftComponent = () => (
      <Text
        className="flex-1 text-sm font-medium"
        style={{ color: opportunityLevels[data[code]]?.color }}
      >
        {opportunityLevels[data[code]]?.name}
      </Text>
    );
  } else if (code === "jobType") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">{ReactTypes[data[code]].name}</Text>
    );
  } else if (code === "reminderStatus") {
    return (
      <HStack className="gap-3 items-center">
        <Text className="w-1/3 text-text-extra text-sm">
          {attributeNameMap[code]?.name}
        </Text>
        <View className="flex-1">
          <StatusSelect
            status={{
              value: "chuaXuLy",
              name: "Chưa xử lý",
              color: "#EF6A85",
            }}
            onSelect={() => { }}
          />
        </View>
      </HStack>
    );
  } else if (code === "BuildingName") {
    LeftComponent = () => (
      <Text className="flex-1 text-sm">{data.BuildName || "--"}</Text>
    );
  }

  return (
    <HStack className="gap-3">
      <Text className="w-1/3 text-text-extra text-sm">
        {attributeNameMap[code]?.name}
      </Text>
      <LeftComponent />
    </HStack>
  );
};




const attributeNameMap: any = {
  code: {
    name: "Mã cơ hội",
  },
  levelOpportunity: { name: "Giai đoạn cơ hội" },
  valueOpportunity: { name: "Giá trị cơ hội" },
  estimatedTimeStar: { name: "Ngày thu tiền dự kiến" },
  Note: { name: "Nội dung" },
  Urls: { name: "Hình ảnh" },
  jobType: { name: "Loại công việc" },
  deadline: { name: "Hạn hoàn thành" },
  reminderStatus: { name: "Trạng thái xử lý" },
  detail: { name: "Chi tiết" },
  BuildingName: { name: "Toà nhà" },
  checkin: { name: "Check-in" },
};
