import { View } from "react-native";
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  Text,
  HStack,
  Box,
} from "./ui";
import ContentContainer from "./ContentContainer";

export type ListContainerProps = {
  header?: React.ReactNode;
  children?: React.ReactNode;
};

export default function ListContainer(props: ListContainerProps) {
  const { header, children } = props;
  return (
    <View>
      {!!header && (
        <View className="bg-white p-3 rounded-t-xl w-fit ml-4 mr-auto items-center">
          {header}
        </View>
      )}
      <ContentContainer className="bg-white" scrollable={false}>
        {children}
      </ContentContainer>
    </View>
  );
}
