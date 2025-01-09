import { useMediaQuery } from "@/components/ui/utils/use-media-query";

export default function () {
  const [isRegularScreen, isMediumScreen, isLargeScreen] = useMediaQuery([
    {
      maxWidth: 599,
    },
    {
      minWidth: 600,
      maxWidth: 904,
    },
    {
      minWidth: 905,
    },
  ])

  return {
    isRegularScreen,
    isMediumScreen,
    isLargeScreen,
  }
}