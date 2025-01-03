import { Colors } from "@/constants/Colors";
import { Center, HStack, SvgIcon, VStack, Text, Image } from "../ui";

export default function EmptyList(props: {
  children: React.ReactNode;
  imageSrc: any;
}) {
  const { children, imageSrc } = props;

  return (
    <VStack className="justify-center gap-6 pt-6 items-center w-full">
      <Image
        source={imageSrc}
        alt="Empty"
        className="h-44 w-44"
        resizeMode="contain"
      />
      <Center className="p-6 rounded-xl bg-[#E7EDEF] w-full">
        <HStack className="items-center gap-2">
          <SvgIcon
            name="info"
            variant="outline"
            color={Colors.default.primary}
          />
          <Text className="text-sm ">
            { children }
          </Text>
        </HStack>
      </Center>
    </VStack>
  )
}