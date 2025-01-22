import { BuildingLevel } from "@/types"
import MenuSheet, { MenuSheetProps } from "../MenuSheet"

export default function LevelMenu(props: Omit<MenuSheetProps, 'items'> & {
  levels?: BuildingLevel[];
}) {

  return (
    <MenuSheet
      { ...props }
      defaultIcon="level"
      items={props.levels ?? []}
    />
  )
}