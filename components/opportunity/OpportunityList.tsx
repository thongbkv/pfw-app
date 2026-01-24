import { ScrollView, TouchableOpacity, View } from "react-native";
import SafeContainer from "../commons/SafeContainer";
import ContentContainer from "../ContentContainer";
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Input,
  SvgIcon,
  SvgIconButton,
  Text,
  VStack,
} from "../ui";
import { users } from "@/api/sampleData";
import { useCallback, useEffect, useMemo, useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useFocusEffect, useRouter } from "expo-router";
import Container from "../commons/Container";
import { lostReason, opportunityLevels, opportunityPriceStatus, oppRange } from "@/constants/opportunity";
import { Item } from "../users/components/OpportunityTab";
import AdvancedFilter from "../commons/AdvancedFilter";
import { revStatus } from "@/constants/rev";
import { currencyFormat, formatDate, handleLoadOppCodesSelections, handleLoadStaffSelections, handleLoadUserSelections, isPresent } from "@/utils";
import useListData from "@/hooks/useListData";
import { approveMatchCodePriceOpportunity, deleteOpportunity, getOpportunities } from "@/api/main/opportunity";
import { useDataSync } from "@/hooks/useDataSync";
import FormInput from "../FormInput";
import { DATE_FORMAT, UPDATE_DATE_FORMAT } from "@/constants/formats";
import useToast from "@/hooks/useToast";
import { useAppContext } from "@/lib/app/Provider";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [searchParamTags, setSearchParamTags] = useState<any>({
  });
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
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
  } = useListData(getOpportunities, "Opportunities");

  useEffect(() => {
    load({
      params: {},
    });
    setSearchParams({});
  }, []);
  const { outdatedData, markUpdated } = useDataSync();
  const { show: showToast } = useToast();
  const [deleting, setDeleting] = useState(false);
  const [approving, setApproving] = useState(false);
  const { profileData } = useAppContext();


  useFocusEffect(
    useCallback(() => {
      if (outdatedData[`opportunities-list`]) {
        reload();
        markUpdated(`opportunities-list`);
      }
    }, [outdatedData[`opportunities-list`]])
  );

  const handleSearchChange = (field: string, value: any) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };
    load({ params: newItem });
    setSearchParams(newItem);
  };

  const searchParamsTagList = useMemo(
    () => buildListFilterNames(searchParamTags),
    [searchParamTags]
  );


  const handleClearTag = (tag: any) => {
    if (Array.isArray(tag.field)) {
      tag.field.forEach((f: any) => {
        delete searchParams[f];
      });
      (Array.isArray(tag.listField) ? tag.listField : [tag.listField]).forEach(
        (f: any) => {
          delete searchParamTags[f];
        }
      );
    } else {
      (Array.isArray(tag.listField) ? tag.listField : [tag.listField]).forEach(
        (f: any) => {
          delete searchParamTags[f];
        }
      );
      searchParams[tag.field] = searchParams[tag.field].filter(
        (id: string) => id.toString() !== tag.value.toString()
      );
    }
    setSearchParamTags({ ...searchParamTags });
    setSearchParams({ ...searchParams });
    load({ params: serializeSearchParams(searchParams) });
  };


  const handleDelete = (id: string) => {
    setDeleting(true);
    deleteOpportunity(id).then((respone: any) => {
      reload();
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setDeleting(false);
    });
  };

  const handleApprove = (id: string) => {
    setApproving(true);
    approveMatchCodePriceOpportunity(id).then((respone: any) => {
      reload();
    }).catch((error: any) => {
      showToast({ message: error.message });
    }).finally(() => {
      setApproving(false);
    });
  };

  return (
    <SafeContainer loading={loading && !reloading && !loadingMore || deleting || approving}>
      <ContentContainer refreshing={reloading} onRefresh={reload}>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() =>
                  router.navigate({
                    pathname: "/(private)/new-edit-opportunity",
                  })
                }
              >
                <ButtonText>Tạo cơ hội</ButtonText>
                <SvgIcon name="starAdd" color={"white"} />
              </Button>
              <VStack className="gap-2">
                <FormInput
                  label="Mã cơ hội"
                  placeholder="Tìm theo mã cơ hội"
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
                  label="Giai đoạn cơ hội"
                  selections={Object.keys(opportunityLevels).map((key) => {
                    return {
                      value: opportunityLevels[key].value,
                      name: opportunityLevels[key].name,
                      icon: "dot",
                      iconColor: opportunityLevels[key].color,
                    };
                  })}
                  value={searchParams.StageId}
                  placeholder="Chọn giai đoạn"
                  onChange={(selected) => {
                    handleSearchChange("StageId", selected?.value)
                  }}
                  clearable
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
              </VStack>
              <TouchableOpacity onPress={() => setShowAdvancedFilter(true)}>
                <HStack className="gap-1">
                  <SvgIcon
                    name="advanceFilter"
                    color={Colors.default.primary}
                  />
                  <Text className="underline text-primary-0 font-medium">
                    Mở rộng điều kiện lọc
                  </Text>
                </HStack>
              </TouchableOpacity>
              <HStack className="flex-wrap gap-2">
                {searchParamsTagList.map((tag, index) => (
                  <Box
                    key={index}
                    className="flex-row items-center gap-1 border rounded-lg border-primary-0 p-2"
                  >
                    <Text className="text-primary">{tag.label}</Text>
                    <TouchableOpacity onPress={() => handleClearTag(tag)}>
                      <SvgIcon
                        name="close"
                        width={20}
                        height={20}
                        color={Colors.default.primary}
                      />
                    </TouchableOpacity>
                  </Box>
                ))}
              </HStack>
            </VStack>
          </Container>
          <OppAdvancedFilter
            isOpen={showAdvancedFilter}
            onClose={() => setShowAdvancedFilter(false)}
            searchParams={searchParams}
            searchParamTags={searchParamTags}
            submitSearchParams={(
              newSearchParams: any,
              newSearchParamTags: any
            ) => {
              setSearchParams(newSearchParams);
              setSearchParamTags(newSearchParamTags);
              load({ params: serializeSearchParams(newSearchParams) });
            }}
          />

          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            contentHeader={<Summary data={metaData} />}
            data={data}
            itemRenderer={Item}
            itemProps={{
              showUser: true,
              onOpenMenu: (user: any) => setOpenMenuUser(user),
              handleDelete: (id: string) => handleDelete(id),
              handleApprove: (id: string) => handleApprove(id),
              profileData: profileData,
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="starFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    {metaData.TotalRecords}
                  </Text>{" "}
                  cơ hội
                </Text>
              </HStack>
            }
          />
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}

const fields = [
  "UserName",
  "EmployeeName",
  "Keyword",
  "StageId",
  "ReasonId",
  "StatusId",
  "PriceId",
  "FromEstimatedPaymentDate",
  "ToEstimatedPaymentDate",
  "FromPaymentDate",
  "ToPaymentDate",
  "FromCreatedDate",
  "ToCreatedDate",
  "FromDepositDate",
  "ToDepositDate",
  "PageIndex",
  "PageSize",
];

const fieldsSet = new Set(fields);

const serializeSearchParams = (params: { [key: string]: any }) => {
  const result: any = {};
  Object.keys(params).forEach((key) => {
    if (fieldsSet.has(key) && (params[key] === 0 || params[key])) {
      let value = params[key];
      if (key === "ToEstimatedPaymentDate" || key === "FromEstimatedPaymentDate" ||
        key === "ToPaymentDate" || key === "FromPaymentDate" ||
        key === "ToCreatedDate" || key === "FromCreatedDate" ||
        key === "ToDepositDate" || key === "FromDepositDate") {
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

const OppAdvancedFilter = (props: {
  isOpen: boolean;
  onClose: () => void;
  searchParams: any;
  submitSearchParams: any;
  searchParamTags: any;
}) => {
  const {
    isOpen,
    onClose,
    searchParams: givenSearchParams,
    submitSearchParams,
    searchParamTags: givenSearchParamTags,
  } = props;

  const [searchParams, setSearchParams] = useState<any>(givenSearchParams);
  const [searchParamTags, setSearchParamTags] =
    useState<any>(givenSearchParamTags);

  useEffect(() => {
    setSearchParamTags(givenSearchParamTags);
  }, [givenSearchParamTags]);

  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

  const handleSearchParams = () => {
    submitSearchParams({ ...searchParams }, searchParamTags);
    onClose();
  };

  useEffect(() => {
    setSearchParams(givenSearchParams);
  }, [givenSearchParams]);

  const handleSearchChange = (
    field: string,
    value: any,
    name?: string | null
  ) => {
    const newItem = {
      ...searchParams,
      [field]: value,
    };

    setSearchParams(newItem);
  };

  const handleSearchTagChange = (field: string, label: string | null) => {
    searchParamTags[field] = label;
    setSearchParamTags({ ...searchParamTags });
  };

  return (
    <AdvancedFilter
      onSubmit={handleSearchParams}
      onReset={() => setSearchParams({})}
      isOpen={isOpen}
      onClose={onClose}
      title="Bộ lọc cơ hội"
    >
      <VStack className="gap-2">
        <FormInput
          label="Mã cơ hội"
          placeholder="Tìm theo mã cơ hội"
          bgColor="white"
          clearable
          leftSlot={<SvgIcon name="search" color={Colors.default.primary} />}
          value={searchParams.Keyword}
          onChange={(value) => {
            handleSearchChange(
              "Keyword",
              value
            );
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
          label="Giai đoạn cơ hội"
          selections={Object.keys(opportunityLevels).map((key) => {
            return {
              value: opportunityLevels[key].value,
              name: opportunityLevels[key].name,
              icon: "dot",
              iconColor: opportunityLevels[key].color,
            };
          })}
          value={searchParams.StageId}
          placeholder="Chọn giai đoạn"
          onChange={(selected) => {
            handleSearchChange("StageId", selected?.value)
          }}
          selectedBackgroundColor="white"
          inputBackgroundColor="white"
        />
        <FormSelect
          label="Lý do thất bại"
          selections={Object.keys(lostReason).map((key) => {
            return {
              value: lostReason[key].value,
              name: lostReason[key].name,
            };
          })}
          value={searchParams.ReasonId}
          placeholder="Chọn lý do"
          clearable
          onChange={(selected) => {
            searchParams.ReasonName = selected?.name;
            handleSearchTagChange("ReasonId", selected?.name);
            handleSearchChange("ReasonId", selected?.value, selected?.name);
          }}
          selectedBackgroundColor="white"
          inputBackgroundColor="white"
        />
        <FormSelect
          label="Trạng thái tiền thu"
          clearable
          selections={Object.keys(opportunityPriceStatus).map((key) => {
            return {
              value: opportunityPriceStatus[key].value,
              name: opportunityPriceStatus[key].name,
              icon: "dot",
              iconColor: opportunityPriceStatus[key].color,
            };
          })}
          value={searchParams.StatusId}
          placeholder="Chọn trạng thái"
          onChange={(selected) => {
            searchParams.StatusName = selected?.name;
            handleSearchTagChange("StatusId", selected?.name);
            handleSearchChange("StatusId", selected?.value, selected?.name);
          }}
          selectedBackgroundColor="white"
          inputBackgroundColor="white"
        />
        <FormSelect
          label="Giá trị phòng"
          clearable
          selections={oppRange}
          value={searchParams.PriceId}
          placeholder="Chọn khoảng giá"
          onChange={(selected) => {
            searchParams.PriceName = selected?.name;
            handleSearchTagChange("PriceId", selected?.name);
            handleSearchChange("PriceId", selected?.value, selected?.name);
          }}
          selectedBackgroundColor="white"
          inputBackgroundColor="white"
        />
        <FormDateRange
          onChange={(value) => {
            if (value) {
              const [from, to] = value.split(" - ");
              searchParams.FromEstimatedPaymentDate = from;

              // searchParams.FromEstimatedPaymentDate = formatDate(from, {valueFormat: DATE_FORMAT, outputFormat: UPDATE_DATE_FORMAT})
              handleSearchChange("ToEstimatedPaymentDate", to);
            } else {
              searchParams.FromEstimatedPaymentDate = null;
              handleSearchChange("ToEstimatedPaymentDate", null);
            }
            handleSearchTagChange("EstimatedPaymentDate", value);
          }}
          value={
            searchParams.FromEstimatedPaymentDate && searchParams.ToEstimatedPaymentDate
              ? [searchParams.FromEstimatedPaymentDate, searchParams.ToEstimatedPaymentDate].join(" - ")
              : null
          }
          clearable
          label="Ngày thu tiền dự kiến"
          placeholder="Chọn khoảng thời gian"
        />
        <FormDateRange
          onChange={(value) => {
            if (value) {
              const [from, to] = value.split(" - ");
              searchParams.FromPaymentDate = from;

              // searchParams.FromPaymentDate = formatDate(from, {valueFormat: DATE_FORMAT, outputFormat: UPDATE_DATE_FORMAT})
              handleSearchChange("ToPaymentDate", to);
            } else {
              searchParams.FromPaymentDate = null;
              handleSearchChange("ToPaymentDate", null);
            }
            handleSearchTagChange("PaymentDate", value);
          }}
          value={
            searchParams.FromPaymentDate && searchParams.ToPaymentDate
              ? [searchParams.FromPaymentDate, searchParams.ToPaymentDate].join(" - ")
              : null
          }
          clearable
          label="Ngày thu tiền thực tế"
          placeholder="Chọn khoảng thời gian"
        />
        <FormDateRange
          onChange={(value) => {
            if (value) {
              const [from, to] = value.split(" - ");
              searchParams.FromDepositDate = from;

              // searchParams.FromDepositDate = formatDate(from, {valueFormat: DATE_FORMAT, outputFormat: UPDATE_DATE_FORMAT})
              handleSearchChange("ToDepositDate", to);
            } else {
              searchParams.FromDepositDate = null;
              handleSearchChange("ToDepositDate", null);
            }
            handleSearchTagChange("DepositDate", value);
          }}
          value={
            searchParams.FromDepositDate && searchParams.ToDepositDate
              ? [searchParams.FromDepositDate, searchParams.ToDepositDate].join(" - ")
              : null
          }
          clearable
          label="Ngày cọc"
          placeholder="Chọn khoảng thời gian"
        />

        <FormDateRange
          onChange={(value) => {
            if (value) {
              const [from, to] = value.split(" - ");
              searchParams.FromCreatedDate = from;

              // searchParams.FromCreatedDate = formatDate(from, {valueFormat: DATE_FORMAT, outputFormat: UPDATE_DATE_FORMAT})
              handleSearchChange("ToCreatedDate", to);
            } else {
              searchParams.FromCreatedDate = null;
              handleSearchChange("ToCreatedDate", null);
            }
            handleSearchTagChange("CreatedDate", value);
          }}
          value={
            searchParams.FromCreatedDate && searchParams.ToCreatedDate
              ? [searchParams.FromCreatedDate, searchParams.ToCreatedDate].join(" - ")
              : null
          }
          clearable
          label="Ngày tạo"
          placeholder="Chọn khoảng thời gian"
        />
      </VStack>
    </AdvancedFilter>
  );
};

const filterOrdered = [
  "ReasonId",
  "StatusId",
  "PriceId",
  "EstimatedPaymentDate",
  "PaymentDate",
  "CreatedDate",
  "DepositDate",
  "ToCreatedDate",
];

const buildListFilterNames = (paramsData: any) => {
  const result: any[] = [];
  filterOrdered.forEach((field) => {
    if (field === "EstimatedPaymentDate") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: `Ngày thu tiền dự kiến: ${paramsData[field]}`,
          field: ["FromEstimatedPaymentDate", "ToEstimatedPaymentDate"],
        });
      }
    } else if (field === "PaymentDate") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: `Ngày thu tiền thực tế: ${paramsData[field]}`,
          field: ["FromPaymentDate", "ToPaymentDate"],
        });
      }
    } else if (field === "CreatedDate") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: `Ngày tạo: ${paramsData[field]}`,
          field: ["FromCreatedDate", "ToCreatedDate"],
        });
      }
    } else if (field === "DepositDate") {
      if (paramsData[field]) {
        result.push({
          listField: field,
          label: `Ngày cọc: ${paramsData[field]}`,
          field: ["FromDepositDate", "ToDepositDate"],
        });
      }
    } else {
      if (!paramsData[field]) return;

      if (paramsData[field]) {
        result.push({
          listField: field,
          label: paramsData[field],
          field: [field],
        });
      }
    }
  });

  return result;
};

const Summary = (props: { data: any }) => {
  const { data } = props;
  const successPercent = data.SuccessOpportunityTotal ? Math.round((data.SuccessOpportunityTotal / data.TotalRecords) * 100) : 0;
  return (
    <VStack className="gap-2 mb-6">
      <HStack className="gap-2">
        <SummaryItem
          name="Cơ hội thành công"
          value={data.SuccessOpportunityTotal}
          icon="oppBig"
          color="#356DF1"
          bgColor="#EBF5FF"
        />
        <SummaryItem
          name="Tỉ lệ thành công"
          value={`${successPercent}%`}
          icon="successBig"
          color="#3CC081"
          bgColor="#E8F8F4"
        />
      </HStack>
      <HStack className="gap-2">
        <SummaryItem
          name="Hoa hồng dự kiến"
          value={currencyFormat(data.CommissionTotal) || ""}
          icon="estRevenueBig"
          color="#00597F"
          bgColor="#CCD6DA4D"
        />
        <SummaryItem
          name="Tiền thu thực tế"
          value={currencyFormat(data.AmountTotal) || ""}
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
