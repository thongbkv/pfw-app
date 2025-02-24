import { Colors } from "@/constants/Colors";
import DropdownSelect, {
  DropdownSelectProps,
  DropdownSelectTriggerProps,
} from "./DropdownSelect";
import { HStack, Input, InputField , Text} from "../ui";
import { twMerge } from 'tailwind-merge'

export type CommonSelectProps = Omit<
  DropdownSelectProps,
  "trigger" | "activeTrigger"
> & {
  placeholder?: string;
  isDisabled?: boolean;
  triggerOptions?: {
    backgroundColor?: string,
    inputFieldClassName?: string,
    selectedBackgroundColor?: string,
    selectedBorderColor?: string,
    className?: string,
    activeClassName?: string
  }
} & Pick<
DropdownSelectTriggerProps,
"showClear"
> ;

export default function CommonSelect(props: CommonSelectProps) {
  const { placeholder, showClear, triggerOptions, ...dropdownProps } = props;

  return (
    <DropdownSelect
      {...dropdownProps}
      trigger={(props: DropdownSelectTriggerProps) => (
        <Trigger {...props} {...triggerOptions} placeholder={placeholder} items={dropdownProps.items} />
      )}
    />
  );
}

function Trigger({
  active,
  showClear,
  clearable,
  clearButton,
  onLayout,
  selected,
  opened,
  dropdownIcon,
  containerProps,
  placeholder,
  backgroundColor: givenBackgroundColor,
  inputFieldClassName,
  selectedBackgroundColor,
  selectedBorderColor,
  className,
  activeClassName,
  isDisabled,
  items,
}: any) {
  const backgroundColor = selected ? (selectedBackgroundColor || "white") : (givenBackgroundColor || Colors.default.bg3);
  // const [selectionMap, setSelectionMap] = useState<any>({});

  // useEffect(() => {
  //   const selectionMap: any = {};
  //   items?.forEach((item: any) => {
  //     selectionMap[item.value] = item;
  //   });

  //   setSelectionMap(selectionMap);
  // }, []);

  return (
    <Input
      {...containerProps}
      onLayout={onLayout}
      style={{
        borderColor: selected ? (selectedBorderColor || Colors.default.base) : backgroundColor,
        backgroundColor,
        margin: 0,
        paddingBottom: 14,
        paddingTop: 14,
      }}
      className={twMerge(`rounded-xl border-[1.5px] h-fit pr-3 w-full`, className, active && activeClassName)}
    >
      {/* <InputField
        focusable={false}
        value={selected?.name}
        // value={selected ? selectionMap[selected]?.name : undefined}
        editable={false}
        autoFocus={false}
        pointerEvents={"none"}
        className={twMerge("text-sm text-base-color", inputFieldClassName)}
        inputMode="search"
        type={"text"}
        placeholder={placeholder}
        placeholderClassName="text-sm"
        placeholderTextColor={Colors.default.textExtra}
      /> */}
      <Text
        className={twMerge("text-sm flex-1 text-base-color", inputFieldClassName)}
        numberOfLines={1}
        ellipsizeMode={"tail"}
      >
        {selected?.name || <Text className="text-text-extra text-sm">{placeholder}</Text>}
      </Text>


      <HStack className="gap-2">
        {showClear && clearButton}
        {dropdownIcon}
      </HStack>
    </Input>
  );
}
