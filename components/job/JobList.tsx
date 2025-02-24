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
import { jobData, oppData, revData, users } from "@/api/sampleData";
import {
  UserLevels,
  UserRoles,
  UserSources,
  UserStatuses,
} from "@/constants/user";
import { useState } from "react";
import FormSelect from "../FormSelect";
import FormSearchableSelect from "../FormSearchableSelect";
import FormDateRange from "../FormDateRange";
import { Colors } from "@/constants/Colors";
import ListItems from "../ListItems";
import MenuSheet from "../MenuSheet";
import { router, useRouter } from "expo-router";
import Container from "../commons/Container";
import { JobTypes } from "@/constants/job";
import { ReminderStatuses } from "@/constants/reminder";
import DropdownSelect from "../commons/DropdownSelect";
import { XDivider } from "../Divider";
import { opportunityLevels } from "@/constants/opportunity";
import { Item } from "../users/components/ReactTab";
import { revMethods, revRange, revStatus } from "@/constants/rev";
import { copyToClipboard, currencyFormat } from "@/utils";
import Carousel from "../gallery/Carousel";
import { saveImages } from "../gallery";

export default function (props: any) {
  const [searchParams, setSearchParams] = useState<any>({});
  const [openMenuUser, setOpenMenuUser] = useState<any>();
  const router = useRouter();
  const [openCarousel, setOpenCarousel] = useState<any>(null);

  return (
    <SafeContainer>
      <ContentContainer>
        <VStack className="gap-6">
          <Container className="pt-0">
            <VStack className="gap-6">
              <Button
                action="secondary"
                onPress={() =>
                  router.navigate({
                    pathname: "/(private)/new-job",
                  })
                }
              >
                <ButtonText>Tạo công việc</ButtonText>
                <SvgIcon
                  name="jobAdd"
                  width={20}
                  height={20}
                  color={"white"}
                />
              </Button>
              <VStack className="gap-2">
                <FormSearchableSelect
                  label="Người dùng"
                  selections={users.map((user) => ({
                    name: `${user.FullName} - ${user.PhoneNumber}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.user}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      user: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSearchableSelect
                  label="Nhân viên"
                  selections={users.map((user) => ({
                    name: `${user.FullName} - ${user.PhoneNumber}`,
                    value: user.UserName,
                  }))}
                  value={searchParams.staff}
                  placeholder="Tìm theo họ tên, số điện thoại, tên đăng nhập"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      staff: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Vai trò"
                  selections={Object.keys(UserRoles).map((key) => {
                    return {
                      value: key,
                      name: UserRoles[key].name,
                      icon: "dot",
                      iconColor: UserRoles[key].color,
                    };
                  })}
                  value={searchParams.role}
                  placeholder="Chọn vai trò"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      role: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormSelect
                  label="Loại công việc"
                  selections={Object.keys(JobTypes).map((key) => {
                    return {
                      value: key,
                      name: JobTypes[key].name,
                    };
                  })}
                  value={searchParams.jobType}
                  placeholder="Chọn loại công việc"
                  clearable
                  onChange={(selected) => {
                    const newSearchParams = {
                      ...searchParams,
                      jobType: selected?.value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  selectedBackgroundColor="white"
                  inputBackgroundColor="white"
                />
                <FormDateRange
                  onChange={(value) => {
                    const newSearchParams = {
                      ...searchParams,
                      dateRev: value,
                    };
                    setSearchParams(newSearchParams);
                  }}
                  value={searchParams.dateRev}
                  label="Ngày tạo"
                  placeholder="Chọn khoảng thời gian"
                />
              </VStack>
            </VStack>
          </Container>
          <ListItems
            emptyMessage="Không có kết quả nào phù hợp với bộ lọc của bạn! Hãy thử điều chỉnh các tiêu chí lọc để cải thiện kết quả."
            data={jobData[0].data}
            itemRenderer={Item}
            itemProps={{
              onOpenMenu: (user: any) => setOpenMenuUser(user),
              openCarousel: (data: any) => setOpenCarousel(data),
              showUser: true,
            }}
            header={
              <HStack className="items-center gap-2">
                <SvgIcon
                  name="jobFilled"
                  width={24}
                  height={24}
                  color={Colors.default.primary}
                />
                <Text className="w-fit text-primary text-xl font-semibold items-center">
                  Có{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    100
                  </Text>{" "}
                    công việc{" "}
                  <Text className="text-secondary  text-xl font-semibold">
                    15
                  </Text>{" "}
                    người dùng
                </Text>
              </HStack>
            }
          />
        </VStack>
        {openCarousel && (
          <Carousel
            open={!!openCarousel}
            onClose={() => setOpenCarousel(null)}
            data={openCarousel}
            rightActionIcon={"exporter"}
            onRightActionPress={async(image) => {
              console.log(image)
              await saveImages([image.uri]);
            }}
          />
        )}
      </ContentContainer>
    </SafeContainer>
  );
}
