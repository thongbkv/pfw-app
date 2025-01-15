import { staffs } from "@/api/sampleData";
import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer, {
  FormContainer,
} from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormInput from "@/components/FormInput";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import { Button, ButtonText, HStack, SvgIcon, VStack, Text } from "@/components/ui";
import { Colors } from "@/constants/Colors";
import {
  groupOptions,
  monthFilter,
  officesOptions,
  yearFilter,
} from "@/constants/kpi";

import { useState } from "react";
import { View } from "react-native";

export default function NewKpi() {
  const [item, setItem] = useState<any>({});

  return (
    <FormContainer>
      <ContentContainer>
        <Container>
          <VStack className="gap-6">
            <FormSelect
              label="Năm"
              isRequired
              selections={yearFilter}
              value={item.year}
              placeholder="Chọn năm"
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  year: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Tháng"
              selections={monthFilter}
              value={item.month}
              isRequired
              placeholder="Chọn tháng"
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  month: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Văn phòng"
              selections={officesOptions}
              value={item.office}
              isRequired
              placeholder="Chọn văn phòng"
              clearable
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  office: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSelect
              label="Nhóm"
              selections={groupOptions}
              isRequired
              value={item.group}
              clearable
              placeholder="Chọn nhóm"
              onChange={(selected) => {
                const newItem = {
                  ...item,
                  group: selected?.value,
                };
                setItem(newItem);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormSearchableSelect
              label="Nhân viên"
              isRequired
              selections={staffs.map((user) => ({
                name: `${user.FullName} - ${user.UserName}`,
                value: user.UserName,
              }))}
              value={item.staff}
              placeholder="Tìm theo họ tên, tên đăng nhập, số điện thoại"
              clearable
              onChange={(selected) => {
                const newSearchParams = {
                  ...item,
                  staff: selected?.value,
                };
                setItem(newSearchParams);
              }}
              selectedBackgroundColor="white"
              inputBackgroundColor="white"
            />
            <FormInput
              isRequired
              label="KPI Digman"
              value={item.value}
              className="flex-1"
              type="number"
              placeholder="Nhập KPI"
              inputContainerClassName='relative'
              inputClassName="relative"
              bgColor="white"
              onChange={(value) => setItem({ ...item, value: value })}
              rightSlot={<Text style={{right: -10, backgroundColor: '#F0F0F1'}} className="text-primary-0 px-3 py-4 absolute">phòng</Text>}
            />
            <FormInput
              isRequired
              label="KPI Salesman"
              value={item.value}
              className="flex-1"
              type="number"
              placeholder="Nhập KPI"
              bgColor="white"
              onChange={(value) => setItem({ ...item, value: value })}
              rightSlot={<SvgIcon name="vnd" color={Colors.default.primary} />}
            />
          </VStack>
        </Container>
      </ContentContainer>
      <View
        className="mt-auto bg-white"
        style={{
          boxShadow: "0px -2px 4px 0px #0000000D",
        }}
      >
        <ContentContainer scrollable={false}>
          <Container>
            <HStack className="w-full gap-2">
              <Button className="flex-1 py-3">
                <ButtonText className="font-medium">Lưu</ButtonText>
              </Button>
              <Button variant="outline" className="flex-1 py-3">
                <ButtonText className="font-medium">Huỷ</ButtonText>
              </Button>
            </HStack>
          </Container>
        </ContentContainer>
      </View>
    </FormContainer>
  );
}
