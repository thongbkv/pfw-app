import { getBuildings } from "@/api/main/building";
import { BuildingSummary, Item } from "@/components/building/BuildingList";
import AnimatedLoading from "@/components/commons/AnimatedLoading";
import LoadMoreButton from "@/components/commons/LoadMoreButton";
import FormSelect from "@/components/FormSelect";
import ListItems from "@/components/ListItems";
import {
  HStack,
  SvgIcon,
  Text,
  VStack
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import useListData from "@/hooks/useListData";
import { handleLoadStaffSelections, handleLoadUserSelections } from "@/utils";
import { useEffect, useState } from "react";

export const BuildingTab = (props: {type: string, item: any, triggerRefetch: boolean, onLoadDone: (data: any, type: string) => void}) => {
  const { type, item, triggerRefetch, onLoadDone } = props;
  const [selectedUser, setSelectedUser] = useState<any>();
  const [selectedEmployee, setSelectedEmployee] = useState<any>();
  const [userStaffs, setUserStaffs] = useState<any[]>([]);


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
  } = useListData(getBuildings, "Buildings");

  useEffect(() => {
    item?.UserName && load({
      params: {
        userName: type === 'staff' ? selectedUser?.value : item?.UserName,
        employeeName: type === 'staff' ? item?.UserName : selectedUser?.value,
      },
      onDone: (data: any) => {
        onLoadDone && onLoadDone(data, "toaNha");
      }
    });
  }, [item?.UserName, type, triggerRefetch, selectedUser?.value]);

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
      <HStack className="gap-2 items-center">
        <SvgIcon name="buildings" color={Colors.default.primary} />
        <Text className="text-lg text-primary-0 font-semibold">Toà nhà</Text>
      </HStack>
      <HStack className="flex-1 items-center gap-2">
        <SvgIcon name="filter" color={Colors.default.primary} />
        <FormSelect
          selections={userStaffs}
          className="flex-1"
          clearable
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
      {(!loading && !reloading || loadingMore) && <ListItems
        emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
        contentHeader={<BuildingSummary data={metaData} />}
        data={data}
        itemRenderer={Item}
        itemProps={{}}
        containerClassName="p-0"
      />}
       {(loading || reloading) && <AnimatedLoading />}
       { !reloading && !loading && canLoadMore && (
          loadingMore ? <AnimatedLoading /> : <LoadMoreButton onPress={loadMore} />
        )
       }

    </VStack>
  );
};
