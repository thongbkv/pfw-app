import { Colors } from '@/constants/Colors';
import { SvgProps } from 'react-native-svg';

type SvgIconProps = {
  name: string;
  variant?: string;
} & SvgProps;

export default function SvgIcon(props: SvgIconProps) {
  let { name, variant = 'default', color, ...rest } = props;

  const Icon = icons[name]?.[variant];

  if (!Icon) throw `Icon not found for ${name} with variant ${variant ?? 'default'}`;

  return (
    <Icon {...rest } color={color ?? Colors.default.text}/>
  )
}

const icons: {
  [key: string]: {
    [key: string]: React.FC<SvgProps>,
  },
} = {
  building: {
    default: require('./svg-icons/building.svg').default,
    focus: require('./svg-icons/building-focus.svg').default,
  },
  buildingColor: {
    default: require('./svg-icons/building-color.svg').default,
  },
  homeButton: {
    default: require('./svg-icons/home-button.svg').default,
  },
  phone: {
    default: require('./svg-icons/phone.svg').default,
  },
  key: {
    default: require('./svg-icons/key.svg').default,
  },
  eye: {
    default: require('./svg-icons/eye.svg').default,
  },
  eyeOff: {
    default: require('./svg-icons/eye-off.svg').default,
  },
  back: {
    default: require('./svg-icons/back.svg').default,
  },
  successful: {
    default: require('./svg-icons/successful.svg').default,
  },
  close: {
    default: require('./svg-icons/close.svg').default,
  },
  bill: {
    default: require('./svg-icons/bill.svg').default,
    focus: require('./svg-icons/bill-focus.svg').default,
  },
  account: {
    default: require('./svg-icons/account.svg').default,
    focus: require('./svg-icons/account-focus.svg').default,
  },
  notification: {
    default: require('./svg-icons/notification.svg').default,
    focus: require('./svg-icons/notification-focus.svg').default,
  },
  vnd: {
    default: require('./svg-icons/vnd.svg').default,
  },
  calendar: {
    default: require('./svg-icons/calendar.svg').default,
  },
  dropdown: {
    default: require('./svg-icons/drop-down.svg').default,
  },
  arrowRight: {
    default: require('./svg-icons/arrow-right.svg').default,
  },
  arrowLeft: {
    default: require('./svg-icons/arrow-left.svg').default,
  },
  searchStroke: {
    default: require('./svg-icons/search-stroke.svg').default,
  },
  delete: {
    default: require('./svg-icons/delete.svg').default,
  },
  redTrash: {
    default: require('./svg-icons/red-trash.svg').default,
  },
  homeNavHouse: {
    default: require('./svg-icons/home-nav-house.svg').default,
  },
  homeNavBills: {
    default: require('./svg-icons/home-nav-bills.svg').default,
  },
  homeNavContract: {
    default: require('./svg-icons/home-nav-contract.svg').default,
  },
  homeNavCustomer: {
    default: require('./svg-icons/home-nav-customer.svg').default,
  },
  homeNavDeposit: {
    default: require('./svg-icons/home-nav-deposit.svg').default,
  },
  homeNavWater: {
    default: require('./svg-icons/home-nav-water.svg').default,
  },
  message: {
    default: require('./svg-icons/message.svg').default,
  },
  gift: {
    default: require('./svg-icons/gift.svg').default,
  },
  gender: {
    default: require('./svg-icons/gender.svg').default,
  },
  address: {
    default: require('./svg-icons/address.svg').default,
  },
  billSetting: {
    default: require('./svg-icons/bill-setting.svg').default,
  },
  edit: {
    default: require('./svg-icons/edit.svg').default,
  },
  share: {
    default: require('./svg-icons/share.svg').default,
  },
  call: {
    default: require('./svg-icons/call.svg').default,
  },
  zalo: {
    default: require('./svg-icons/zalo.svg').default,
  },
  support: {
    default: require('./svg-icons/support.svg').default,
  },
  edit2: {
    default: require('./svg-icons/edit2.svg').default,
  },
  defaultAvatar: {
    default: require('./svg-icons/default-avatar.svg').default,
  },
  web: {
    default: require('./svg-icons/web.svg').default,
  },
  image: {
    default: require('./svg-icons/image.svg').default,
  },
  camera: {
    default: require('./svg-icons/camera.svg').default,
  },
  next: {
    default: require('./svg-icons/next.svg').default,
  },
  filter: {
    default: require('./svg-icons/filter.svg').default,
  },
  level: {
    default: require('./svg-icons/level.svg').default,
  },
  threeDot: {
    default: require('./svg-icons/three-dot.svg').default,
  },
  transition: {
    default: require('./svg-icons/transition.svg').default,
  },
  notice: {
    default: require('./svg-icons/notice.svg').default,
  },
  people: {
    default: require('./svg-icons/people.svg').default,
  },
  room: {
    default: require('./svg-icons/room.svg').default,
  },
  info: {
    default: require('./svg-icons/info.svg').default,
    outline: require('./svg-icons/info-outline.svg').default,
  },
  manager: {
    default: require('./svg-icons/manager.svg').default,
  },
  clear: {
    default: require('./svg-icons/clear.svg').default,
  },
  search: {
    default: require('./svg-icons/search.svg').default,
  },
  waterElectricCount: {
    default: require('./svg-icons/water-electric-count.svg').default,
  },
  createBill: {
    default: require('./svg-icons/create-bill.svg').default,
  },
  createContract: {
    default: require('./svg-icons/create-contract.svg').default,
  },
  addCustomer: {
    default: require('./svg-icons/add-customer.svg').default,
  },
  arrowRightOutline: {
    default: require('./svg-icons/arrow-right-outline.svg').default,
  },
  amenitiesAirConditioner: {
    default: require('./svg-icons/amenities-air-conditioner.svg').default,
  },
  amenitiesBalcony: {
    default: require('./svg-icons/amenities-balcony.svg').default,
  },
  amenitiesBed: {
    default: require('./svg-icons/amenities-bed.svg').default,
  },
  amenitiesElectricStove: {
    default: require('./svg-icons/amenities-electric-stove.svg').default,
  },
  amenitiesEmergencyStairs: {
    default: require('./svg-icons/amenities-emergency-stairs.svg').default,
  },
  amenitiesFireAlarm: {
    default: require('./svg-icons/amenities-fire-alarm.svg').default,
  },
  amenitiesFridge: {
    default: require('./svg-icons/amenities-fridge.svg').default,
  },
  amenitiesTable: {
    default: require('./svg-icons/amenities-table.svg').default,
  },
  amenitiesWardrobe: {
    default: require('./svg-icons/amenities-wardrobe.svg').default,
  },
  amenitiesWindow: {
    default: require('./svg-icons/amenities-window.svg').default,
  },
  video: {
    default: require('./svg-icons/video.svg').default,
  },
  download: {
    default: require('./svg-icons/download.svg').default,
  },
  plus: {
    default: require('./svg-icons/plus.svg').default,
  },
  identity: {
    default: require('./svg-icons/identity.svg').default,
  },
  upload: {
    default: require('./svg-icons/upload.svg').default,
  },
  fullScreen: {
    default: require('./svg-icons/full-screen.svg').default,
  },
  trash: {
    default: require('./svg-icons/trash.svg').default,
  },
  searchNotfound: {
    default: require('./svg-icons/search-notfound.svg').default,
  },
}