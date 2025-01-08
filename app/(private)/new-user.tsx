import CommonAccordion from "@/components/commons/CommonAccordion";
import Container from "@/components/commons/Container";
import SafeContainer from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import FormCheckbox from "@/components/FormCheckbox";
import FormDate from "@/components/FormDate";
import FormImage from "@/components/FormImage";
import FormInput from "@/components/FormInput";
import FormPhone from "@/components/FormPhone";
import FormRadio from "@/components/FormRadio";
import FormSearchableSelect from "@/components/FormSearchableSelect";
import FormSelect from "@/components/FormSelect";
import FormTagInput from "@/components/FormTagInput";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
  CheckIcon,
  FormControl,
  FormControlLabel,
  HStack,
  VStack,
  Text,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { UserSources } from "@/constants/user";
import { useAddress } from "@/hooks/useAddress";
import { useState } from "react";
import { View } from "react-native";

export default function NewUser() {
  const [item, setItem] = useState<any>({});
  const {
    cities,
    idToDistrict,
    idToCity,
    loading: addressLoading,
  } = useAddress();

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <CommonAccordion title={"Thông tin cá nhân"}>
            <Container>
              <VStack className="gap-6">
                <FormInput label="Họ và tên" isRequired />
                <FormCheckbox
                  isRequired
                  label="Vai trò"
                  value={item.roles}
                  onChange={(values) => setItem({ ...item, roles: values })}
                  selections={[
                    { name: "Khách thuê", value: "khachThue" },
                    { name: "Chủ nhà", value: "chuNha" },
                    { name: "Chủ đầu tư ", value: "chuDauTu" },
                    { name: "Quản lý toà nhà", value: "quanLyToaNha" },
                  ]}
                />
                <FormPhone label="Số điện thoại chính" isRequired />
                <FormPhone label="Số điện thoại phụ" />
                <FormInput label="Email" keyboardType="email-address" />
                <FormDate label="Ngày sinh" />
                <FormRadio
                  label="Giới tính"
                  isRequired
                  selections={[
                    {
                      name: "Nam",
                      value: "nam",
                    },
                    {
                      name: "Nữ",
                      value: "nu",
                    },
                    {
                      name: "Khác",
                      value: "khac",
                    },
                  ]}
                />
                <FormSearchableSelect
                  label="Tỉnh/TP"
                  selections={cities.map((city: any) => ({
                    name: city.Name,
                    value: city.Id,
                  }))}
                  onChange={(selected) => {
                    item.CityId = selected?.value;
                    item.DistrictId = null;
                    item.WardId = null;
                    setItem({ ...item });
                  }}
                  value={item.CityId}
                  inputBackgroundColor={Colors.default.bg1}
                  selectedBackgroundColor={Colors.default.bg1}
                />
                <FormSearchableSelect
                  label="Quận/Huyện"
                  value={item.DistrictId}
                  selections={idToCity[item.CityId]?.districts?.map(
                    (district: any) => ({
                      name: district.Name,
                      value: district.Id,
                    })
                  )}
                  inputBackgroundColor={Colors.default.bg1}
                  selectedBackgroundColor={Colors.default.bg1}
                  onChange={(selected) => {
                    item.DistrictId = selected?.value;
                    item.WardId = null;
                    setItem({ ...item });
                  }}
                />
                <FormSearchableSelect
                  label="Phường/Xã"
                  value={item.WardId}
                  selections={idToDistrict[item.DistrictId]?.wards?.map(
                    (ward: any) => ({ name: ward.Name, value: ward.Id })
                  )}
                  inputBackgroundColor={Colors.default.bg1}
                  selectedBackgroundColor={Colors.default.bg1}
                  onChange={(selected) => {
                    setItem({ ...item, WardId: selected?.value });
                  }}
                />
                <FormSearchableSelect
                  label="Đường/Phố"
                  value={item.WardId}
                  selections={idToDistrict[item.DistrictId]?.wards?.map(
                    (ward: any) => ({ name: ward.Name, value: ward.Id })
                  )}
                  inputBackgroundColor={Colors.default.bg1}
                  selectedBackgroundColor={Colors.default.bg1}
                  onChange={(selected) => {
                    setItem({ ...item, WardId: selected?.value });
                  }}
                />
                <FormInput label="Số nhà" />
                <FormInput label="Số CCCD" />
                <FormDate label="Ngày cấp" />
                <FormInput label="Nơi cấp" />
                <FormImage
                  value={item.CCCC1}
                  onChange={(value) => setItem({ ...item, CCCC1: value })}
                  label="Ảnh CCCD Mặt trước"
                  blankIcon="identity"
                  buttonLabel="Tải ảnh lên"
                />
                <FormImage
                  value={item.CCCC2}
                  onChange={(value) => setItem({ ...item, CCCC2: value })}
                  label="Ảnh CCCD Mặt sau"
                  blankIcon="identity"
                  buttonLabel="Tải ảnh lên"
                />
                <FormSelect
                  label="Nguồn"
                  inputBackgroundColor={Colors.default.bg1}
                  selectedBackgroundColor={Colors.default.bg1}
                  selections={Object.keys(UserSources).map((key) => {
                    return {
                      value: key,
                      name: UserSources[key].name,
                    };
                  })}
                  value={item.source}
                  placeholder="Chọn nguồn"
                  clearable
                  onChange={(selected) => {
                    const newItem = {
                      ...item,
                      source: selected?.value,
                    };
                    setItem(newItem);
                  }}
                />
              </VStack>
            </Container>
          </CommonAccordion>
          <CommonAccordion title={"Thông tin tài khoản"}>
            <Container>
              <VStack className="gap-6">
              <FormInput label="Tên đăng nhập" isRequired />
              <FormInput type="password" label="Mật khẩu" isRequired />
              <FormRadio
                  label="Trạng thái hoạt động"
                  isRequired
                  selections={[
                    {
                      name: "Hoạt động",
                      value: "active",
                    },
                    {
                      name: "Đã khoá",
                      value: "locked",
                    },
                  ]}
                />
              </VStack>
            </Container>
          </CommonAccordion>
        </VStack>
      </ContentContainer>
    </SafeContainer>
  );
}
