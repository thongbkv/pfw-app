import SafeContainer from "@/components/commons/SafeContainer";
import ContentContainer from "@/components/ContentContainer";
import {
  Accordion,
  AccordionContent,
  AccordionContentText,
  AccordionHeader,
  AccordionIcon,
  AccordionItem,
  AccordionTitleText,
  AccordionTrigger,
  ChevronDownIcon,
  ChevronUpIcon,
  HStack,
  VStack,
} from "@/components/ui";
import { Colors } from "@/constants/Colors";
import { View } from "react-native";

type CommonAccordionProps = {
  title: string;
  children?: React.ReactNode;
}

export default function CommonAccordion (props: CommonAccordionProps) {
  const { title, children } = props;

  return (<Accordion defaultValue={['a']} className=" bg-transparent" type="single" variant="unfilled">
    <AccordionItem value="a" className="p-0 bg-transparent">
      <AccordionHeader>
        <AccordionTrigger className="p-0">
          {({ isExpanded }: { isExpanded: boolean }) => {
            return (
              <HStack
                style={{
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                  borderBottomLeftRadius: isExpanded ? 0 : 12,
                  borderBottomRightRadius: isExpanded ? 0 : 12,
                }}
                className="mx-4 bg-white items-center p-3 justify-between"
              >
                <AccordionTitleText className="text-xl text-primary-0 font-semibold">{title}</AccordionTitleText>
                {isExpanded ? (
                  <AccordionIcon as={ChevronUpIcon} color={Colors.default.primary}/>
                ) : (
                  <AccordionIcon as={ChevronDownIcon} color={Colors.default.primary}/>
                )}
              </HStack>
            );
          }}
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent className="mt-0 pt-2 bg-white w-full">
        {children}
      </AccordionContent>
    </AccordionItem>
  </Accordion>)
}