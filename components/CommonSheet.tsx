import { twMerge } from "tailwind-merge";
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent } from "./ui/actionsheet";

export type CommonSheetProps = {
  isOpen?: boolean;
  onClose?: () => any;
  children?: React.ReactNode;
  contentClassName?: string;
}

export default function CommonSheet(props: CommonSheetProps) {
  const { isOpen, onClose, contentClassName } = props;

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose} trapFocus>
      <ActionsheetBackdrop />
      <ActionsheetContent className={twMerge("pt-6 pb-10 px-0", contentClassName)}>
        { props.children }
      </ActionsheetContent>
    </Actionsheet>
  )

}