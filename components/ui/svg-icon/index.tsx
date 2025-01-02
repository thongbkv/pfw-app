import { Colors } from '@/constants/Colors';
import { TouchableOpacity } from 'react-native';
import { SvgProps } from 'react-native-svg';

type SvgIconProps = {
  name: string;
  variant?: string;
} & SvgProps;

export function SvgIcon(props: SvgIconProps) {
  let { name, variant = 'default', color, ...rest } = props;

  const Icon = icons[name]?.[variant];

  if (!Icon) throw `Icon not found for ${name} with variant ${variant ?? 'default'}`;

  return (
    <Icon {...rest } color={color ?? Colors.default.text}/>
  )
}

export function SvgIconButton(props: SvgIconProps & {
  onPress?: (event: any) => void;
}) {
  const { onPress, ...iconProps } = props;

  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={{
        minWidth: 36,
        minHeight: 36,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <SvgIcon {...iconProps}/>
    </TouchableOpacity>
  )
}

const icons: {
  [key: string]: {
    [key: string]: React.FC<SvgProps>,
  },
} = {
  building: {
    default: require('./icons/building.svg').default,
    focus: require('./icons/building-focus.svg').default,
  },
  buildingColor: {
    default: require('./icons/building-color.svg').default,
  },
  homeButton: {
    default: require('./icons/home-button.svg').default,
  },
  phone: {
    default: require('./icons/phone.svg').default,
  },
  key: {
    default: require('./icons/key.svg').default,
  },
  eye: {
    default: require('./icons/eye.svg').default,
  },
  eyeOff: {
    default: require('./icons/eye-off.svg').default,
  },
  back: {
    default: require('./icons/back.svg').default,
  },
  successful: {
    default: require('./icons/successful.svg').default,
  },
  close: {
    default: require('./icons/close.svg').default,
  },
  bill: {
    default: require('./icons/bill.svg').default,
    focus: require('./icons/bill-focus.svg').default,
  },
  account: {
    default: require('./icons/account.svg').default,
    focus: require('./icons/account-focus.svg').default,
  },
  notification: {
    default: require('./icons/notification.svg').default,
    focus: require('./icons/notification-focus.svg').default,
  },
  vnd: {
    default: require('./icons/vnd.svg').default,
  },
  calendar: {
    default: require('./icons/calendar.svg').default,
  },
  dropdown: {
    default: require('./icons/drop-down.svg').default,
  },
  arrowRight: {
    default: require('./icons/arrow-right.svg').default,
  },
  arrowLeft: {
    default: require('./icons/arrow-left.svg').default,
  },
  searchStroke: {
    default: require('./icons/search-stroke.svg').default,
  },
  delete: {
    default: require('./icons/delete.svg').default,
  },
  redTrash: {
    default: require('./icons/red-trash.svg').default,
  },
  homeNavHouse: {
    default: require('./icons/home-nav-house.svg').default,
  },
  homeNavBills: {
    default: require('./icons/home-nav-bills.svg').default,
  },
  homeNavContract: {
    default: require('./icons/home-nav-contract.svg').default,
  },
  homeNavCustomer: {
    default: require('./icons/home-nav-customer.svg').default,
  },
  homeNavDeposit: {
    default: require('./icons/home-nav-deposit.svg').default,
  },
  homeNavWater: {
    default: require('./icons/home-nav-water.svg').default,
  },
  message: {
    default: require('./icons/message.svg').default,
  },
  gift: {
    default: require('./icons/gift.svg').default,
  },
  gender: {
    default: require('./icons/gender.svg').default,
  },
  address: {
    default: require('./icons/address.svg').default,
  },
  billSetting: {
    default: require('./icons/bill-setting.svg').default,
  },
  edit: {
    default: require('./icons/edit.svg').default,
    alert: require('./icons/edit-alert.svg').default,
  },
  share: {
    default: require('./icons/share.svg').default,
    circle: require('./icons/share-circle.svg').default,
  },
  call: {
    default: require('./icons/call.svg').default,
  },
  zalo: {
    default: require('./icons/zalo.svg').default,
  },
  support: {
    default: require('./icons/support.svg').default,
  },
  edit2: {
    default: require('./icons/edit2.svg').default,
  },
  defaultAvatar: {
    default: require('./icons/default-avatar.svg').default,
  },
  web: {
    default: require('./icons/web.svg').default,
  },
  image: {
    default: require('./icons/image.svg').default,
  },
  camera: {
    default: require('./icons/camera.svg').default,
  },
  next: {
    default: require('./icons/next.svg').default,
  },
  filter: {
    default: require('./icons/filter.svg').default,
  },
  level: {
    default: require('./icons/level.svg').default,
  },
  threeDot: {
    default: require('./icons/three-dot.svg').default,
  },
  transition: {
    default: require('./icons/transition.svg').default,
  },
  notice: {
    default: require('./icons/notice.svg').default,
  },
  people: {
    default: require('./icons/people.svg').default,
  },
  room: {
    default: require('./icons/room.svg').default,
  },
  info: {
    default: require('./icons/info.svg').default,
    outline: require('./icons/info-outline.svg').default,
  },
  infoCircle: {
    default: require('./icons/info-circle.svg').default,
  },
  manager: {
    default: require('./icons/manager.svg').default,
    currentColor: require('./icons/manager-current-color.svg').default,
  },
  clear: {
    default: require('./icons/clear.svg').default,
  },
  search: {
    default: require('./icons/search.svg').default,
  },
  waterElectricCount: {
    default: require('./icons/water-electric-count.svg').default,
  },
  createBill: {
    default: require('./icons/create-bill.svg').default,
  },
  createContract: {
    default: require('./icons/create-contract.svg').default,
  },
  addCustomer: {
    default: require('./icons/add-customer.svg').default,
  },
  arrowRightOutline: {
    default: require('./icons/arrow-right-outline.svg').default,
  },
  amenitiesAirConditioner: {
    default: require('./icons/amenities-air-conditioner.svg').default,
  },
  amenitiesBalcony: {
    default: require('./icons/amenities-balcony.svg').default,
  },
  amenitiesBed: {
    default: require('./icons/amenities-bed.svg').default,
  },
  amenitiesElectricStove: {
    default: require('./icons/amenities-electric-stove.svg').default,
  },
  amenitiesEmergencyStairs: {
    default: require('./icons/amenities-emergency-stairs.svg').default,
  },
  amenitiesFireAlarm: {
    default: require('./icons/amenities-fire-alarm.svg').default,
  },
  amenitiesFridge: {
    default: require('./icons/amenities-fridge.svg').default,
  },
  amenitiesTable: {
    default: require('./icons/amenities-table.svg').default,
  },
  amenitiesWardrobe: {
    default: require('./icons/amenities-wardrobe.svg').default,
  },
  amenitiesWindow: {
    default: require('./icons/amenities-window.svg').default,
  },
  video: {
    default: require('./icons/video.svg').default,
  },
  download: {
    default: require('./icons/download.svg').default,
  },
  plus: {
    default: require('./icons/plus.svg').default,
    circle: require('./icons/plus-circle.svg').default,
    multiple: require('./icons/plus-multiple.svg').default,
    'multiple-circle': require('./icons/plus-multiple-circle.svg').default,
  },
  identity: {
    default: require('./icons/identity.svg').default,
  },
  upload: {
    default: require('./icons/upload.svg').default,
  },
  fullScreen: {
    default: require('./icons/full-screen.svg').default,
  },
  trash: {
    default: require('./icons/trash.svg').default,
  },
  searchNotfound: {
    default: require('./icons/search-notfound.svg').default,
  },
  completed: {
    default: require('./icons/complete.svg').default,
  },
  notComplete: {
    default: require('./icons/not-complete.svg').default,
  },
  notiRoom: {
    default: require('./icons/noti-room.svg').default,
  },
  notiWater: {
    default: require('./icons/noti-water.svg').default,
  },
  notiContract: {
    default: require('./icons/noti-contract.svg').default,
  },
  notiBill: {
    default: require('./icons/noti-bill.svg').default,
  },
  notiRenter: {
    default: require('./icons/noti-renter.svg').default,
  },
  notiDeposit: {
    default: require('./icons/noti-deposit.svg').default,
  },
  notiMarkRead: {
    default: require('./icons/noti-mark-read.svg').default,
  },
  electric: {
    default: require('./icons/electric.svg').default,
  },
  water: {
    default: require('./icons/water.svg').default,
  },
  loadingElement: {
    default: require('./icons/loading-element.svg').default,
  },
  cleaner: {
    default: require('./icons/cleaner.svg').default,
  },
  parking: {
    default: require('./icons/parking.svg').default,
  },
  wifi: {
    default: require('./icons/wifi.svg').default,
  },
  washing: {
    default: require('./icons/washing.svg').default,
  },
  attachment: {
    default: require('./icons/attachment.svg').default,
  },
  checkedBox: {
    default: require('./icons/checked-box.svg').default,
  },
  billAdd: {
    default: require('./icons/bill-add.svg').default,
  },
  contractRenew: {
    default: require('./icons/contract-renew.svg').default,
  },
  contractCancel: {
    default: require('./icons/contract-cancel.svg').default,
  },
  contractCreate: {
    default: require('./icons/contract-create.svg').default,
  },
  bookingCancel: {
    default: require('./icons/booking-cancel.svg').default,
  },
  eye2: {
    default: require('./icons/eye2.svg').default,
  },
  bookingAdd: {
    default: require('./icons/booking-add.svg').default,
  },
  electricWater: {
    default: require('./icons/electric-water.svg').default,
  },
  addBill: {
    default: require('./icons/bill-add2.svg').default,
  },
  addRenter: {
    default: require('./icons/add-renter.svg').default,
  },
  addDeposit: {
    default: require('./icons/add-deposit.svg').default,
  },
  addDiscountPrice: {
    default: require('./icons/add-discount-price.svg').default,
  },
  searchAddress: {
    default: require('./icons/search-address.svg').default,
  },
  searchBuilding: {
    default: require('./icons/search-building.svg').default,
  },
  searchRoom: {
    default: require('./icons/search-room.svg').default,
  },
  searchManager: {
    default: require('./icons/search-manager.svg').default,
  },
  renter: {
    default: require('./icons/renter.svg').default,
  },
  redCancel: {
    default: require('./icons/red-cancel.svg').default,
  },
}