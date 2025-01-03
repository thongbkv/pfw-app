import { Actionsheet, ActionsheetBackdrop, ActionsheetContent } from "./ui";

export type CommonSheetProps = {
  isOpen?: boolean;
  onClose?: () => any;
  children?: React.ReactNode;
}

export default function CommonSheet(props: CommonSheetProps) {
  const { isOpen, onClose } = props;

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose} trapFocus>
      <ActionsheetBackdrop />
      <ActionsheetContent className="pt-6 pb-10 px-0">
        { props.children }
      </ActionsheetContent>
    </Actionsheet>
  )

}