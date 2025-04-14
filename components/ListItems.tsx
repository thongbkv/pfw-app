import useMediaQuery from "@/hooks/useMediaQuery";
import { Button, ButtonText, Grid, GridItem, SvgIcon, Text } from "./ui";
import { View } from "react-native";
import ContentContainer from "./ContentContainer";
import EmptyList from "./commons/EmptyList";
import Container from "./commons/Container";
import { twMerge } from "tailwind-merge";
import React from "react";
import AnimatedLoading from "./commons/AnimatedLoading";

export default function (props: {
  data: any[];
  emptyMessage?: string;
  header?: React.ReactNode;
  itemProps?: any;
  contentHeader?: React.ReactNode;
  itemRenderer: React.FC<
    {
      item: any;
    } & any
  >;
  loadMore?: boolean;
  onPressLoadMore?: any;
  containerClassName?: string;
  currentPage?: any;
  loading?: boolean;
}) {
  const {
    data,
    itemRenderer: ItemComponent,
    itemProps = {},
    header,
    emptyMessage,
    contentHeader,
    loadMore,
    containerClassName,
    onPressLoadMore,
    currentPage,
    loading,
  } = props;
  const { isLargeScreen, isMediumScreen, isRegularScreen } = useMediaQuery();

  return (
    <View>
      {!!header && (
        <View className="bg-white p-3 m-0 rounded-t-xl w-fit ml-4 mr-auto items-center">
          {header}
        </View>
      )}
      <View className="w-full bg-white">
        <Container className={twMerge("bg-white py-6", containerClassName)}>
          {contentHeader}
          {!!data.length && (<>
            <Grid
              className={"gap-3"}
              _extra={{
                className: isRegularScreen ? "grid-cols-1" : "grid-cols-2",
              }}
            >
              {data.map((item, index) => (
                <GridItem
                  key={index}
                  _extra={{
                    className: "col-span-1",
                  }}
                >
                  <ItemComponent {...itemProps} item={item} />
                </GridItem>
              ))}
            </Grid>
            {loading && currentPage > 1
              ? (<AnimatedLoading className="mt-6" />)
              :
              (
                loadMore && <Button variant="outline" onPress={onPressLoadMore} className="mt-6 mr-2"><ButtonText>Xem thêm</ButtonText><SvgIcon name="arrowRight"/></Button>
              )
            }
          </>)}
          {!data.length && (
            <EmptyList imageSrc={require("/assets/images/empty.png")}>
              {emptyMessage || "Không có kết quả nào"}
            </EmptyList>
          )}
        </Container>
      </View>
    </View>
  );
}
