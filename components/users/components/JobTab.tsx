
import { jobData, staffs, users } from "@/api/sampleData";
import FormSelect from "@/components/FormSelect";
import Carousel from "@/components/gallery/Carousel";
import { Button, ButtonText, HStack, SvgIcon, Text, VStack } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { SectionList, View } from "react-native";
import { JobItem } from "../../job/JobItem";
import useListData from "@/hooks/useListData";
import { getUserJobs } from "@/api/main/job";
import { handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import { JobTypes } from "@/constants/job";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import LoadMoreButton from "@/components/commons/LoadMoreButton";

export const JobTab = (props: {type?: string, item: any, triggerRefetch: any, isReminder?: boolean, onLoadDone?: (data: any, type: string) => void}) => {
  const [openCarousel, setOpenCarousel] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>();
  const [selectedEmployee, setSelectedEmployee] = useState<any>();
  const [selectedJobType, setSelectedJobType] = useState<any>();
  const { type, item, triggerRefetch, isReminder, onLoadDone } = props;
  const [userStaffs, setUserStaffs] = useState<any[]>([]);

  const {
    data: jobsData,
    load,
    currentPage,
    canLoadMore,
    loading,
    metaData,
    loadMore,
    reload,
    reloading,
    loadingMore,
  } = useListData(getUserJobs, "Jobs");

  useEffect(() => {

    item?.UserName && load({
      params: {
        UserName: type === 'staff' ? selectedUser?.value : item?.UserName,
        EmployeeName: type === 'staff' ? item?.UserName : selectedEmployee?.value,
        RoleId: type === 'staff' ? 2 : 1,
        TypeId: selectedJobType?.value,
        IsReminder: isReminder,
        PageIndex: 1,
      },
      onDone: (data: any) => {
        onLoadDone && onLoadDone(data, isReminder ? "nhacLich" : "congViec");
      }
    });
  }, [selectedUser, selectedEmployee?.value, selectedJobType?.value, triggerRefetch, type, item?.UserName]);

  const data: any[] = useMemo(() => {
    const jobs = jobsData || [];
    const merged = new Map<string, { key: string; title: string; data: any[] }>();
    jobs.forEach((section: any) => {
      const key = section.MonthYear;
      const existing = merged.get(key);
      if (existing) {
        existing.data = existing.data.concat(section.Jobs || []);
      } else {
        merged.set(key, {
          key,
          title: key,
          data: section.Jobs || [],
        });
      }
    });
    return Array.from(merged.values());
  }, [jobsData]);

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
        <SvgIcon name="jobBold" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">{isReminder ? "Nhắc lịch" : "Công việc"}</Text>
      </HStack>
      <Button
        action="secondary"
        onPress={() => {
          const params: any = {};
          if (type === 'staff') {
            params.employeeName = item?.UserName;
          } else {
            params.userName = item?.UserName;
            params.fullName = item?.FullName;
            params.mobile = item?.PhoneNumber;
          }
          router.navigate({
            pathname: isReminder ? "/(private)/new-edit-reminder" : "/(private)/new-edit-job",
            params: params,
          })
        }}
      >
        <ButtonText>Tạo {isReminder ? "nhắc lịch" : "công việc"}</ButtonText>
        <SvgIcon name={isReminder ? "reminderAdd" : "jobAdd"} color={"white"} />
      </Button>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={Object.keys(JobTypes).map((key) => ({
            name: JobTypes[key].name,
            value: JobTypes[key].id,
          }))}
          className="flex-1"
          placeholder="Loại công việc"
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
      {data.length > 0 && (<SectionList
        key={'job'}
        ItemSeparatorComponent={({ highlighted }) => (
          <View className="w-full h-3 bg-white" />
        )}
        keyExtractor={(item, index) => `job-${item.id}-${index}`}
        scrollEnabled={false}
        sections={data}
        renderItem={({ section, item, index, separators }) => (
          <JobItem key={`job-${index}`} disableUser={type === 'user'} disableStaff={type === 'staff'} item={item} openCarousel={(data) => setOpenCarousel(data)} />
        )}
        SectionSeparatorComponent={({ leadingItem }) =>
          leadingItem && <View className="w-full h-6 bg-white" />
        }
        renderSectionHeader={({ section: { title } }) => (
          <Text className="font-medium mb-3">{title}</Text>
        )}
        ListFooterComponent={!reloading && !loading && canLoadMore ? (
          loadingMore ? <AnimatedLoading /> : <LoadMoreButton onPress={loadMore} />
        ) : undefined}
      />)}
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