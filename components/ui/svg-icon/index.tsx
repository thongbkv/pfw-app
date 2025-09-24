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
  close: {
    default: require('./icons/close.svg').default,
  },
  dropdown: {
    default: require('./icons/drop-down.svg').default,
  },
  threeDot: {
    default: require('./icons/three-dot.svg').default,
  },
  transition: {
    default: require('./icons/transition.svg').default,
  },
  loadingElement: {
    default: require('./icons/loading-element.svg').default,
  },
  notiUser: {
    default: require('./icons/noti-user.svg').default,
  },
  notiReport: {
    default: require('./icons/noti-report.svg').default,
  },
  notiReminder: {
    default: require('./icons/noti-reminder.svg').default,
  },
  notiGeneral: {
    default: require('./icons/noti-general.svg').default,
  },
  tabHome: {
    default: require('./icons/tab-home.svg').default,
  },
  tabCheckin: {
    default: require('./icons/tab-checkin.svg').default,
  },
  tabJob: {
    default: require('./icons/tab-job.svg').default,
  },
  tabMore: {
    default: require('./icons/tab-more.svg').default,
  },
  tabRoom: {
    default: require('./icons/tab-room.svg').default,
  },
  tabUser: {
    default: require('./icons/tab-user.svg').default,
  },
  addUser: {
    default: require('./icons/add-user.svg').default,
  },
  search: {
    default: require('./icons/search.svg').default,
  },
  searchNotfound: {
    default: require('./icons/search-notfound.svg').default,
  },
  clear: {
    default: require('./icons/clear.svg').default,
  },
  dot: {
    default: require('./icons/dot.svg').default,
  },
  calendar: {
    default: require('./icons/calendar.svg').default,
  },
  next: {
    default: require('./icons/next.svg').default,
  },
  user: {
    default: require('./icons/user.svg').default,
  },
  userDiamond: {
    default: require('./icons/user-diamond.svg').default,
  },
  logout: {
    default: require('./icons/logout.svg').default,
  },
  info: {
    default: require('./icons/info.svg').default,
    outline: require('./icons/info-outline.svg').default,
    circleOutline: require('./icons/info-circle-outline.svg').default,
  },
  infoCircleOutline: {
    default: require('./icons/info-circle-outline.svg').default,
  },
  unlock: {
    default: require('./icons/unlock.svg').default,
  },
  edit: {
    default: require('./icons/edit.svg').default,
  },
  starAdd: {
    default: require('./icons/star-add.svg').default,
  },
  reminderAdd: {
    default: require('./icons/reminder-add.svg').default,
  },
  jobAdd: {
    default: require('./icons/job-add.svg').default,
  },
  back: {
    default: require('./icons/back.svg').default,
  },
  arrowLeft: {
    default: require('./icons/arrow-left.svg').default,
  },
  arrowRight: {
    default: require('./icons/arrow-right.svg').default,
  },
  upload: {
    default: require('./icons/upload.svg').default,
  },
  identity: {
    default: require('./icons/identity.svg').default,
  },
  image: {
    default: require('./icons/image.svg').default,
  },
  camera: {
    default: require('./icons/camera.svg').default,
  },
  fullScreen: {
    default: require('./icons/full-screen.svg').default,
  },
  trash: {
    default: require('./icons/trash.svg').default,
  },
  redTrash: {
    default: require('./icons/red-trash.svg').default,
  },
  star: {
    default: require('./icons/star.svg').default,
  },
  staff: {
    default: require('./icons/staff.svg').default,
    bold: require('./icons/staff-bold.svg').default,
    filled: require('./icons/staff-filled.svg').default,
  },
  revenue: {
    default: require('./icons/revenue.svg').default,
  },
  report: {
    default: require('./icons/report.svg').default,
  },
  reminder: {
    default: require('./icons/reminder.svg').default,
  },
  reminderSmall: {
    default: require('./icons/reminder-small.svg').default,
  },
  myAccount: {
    default: require('./icons/my-account.svg').default,
  },
  kpi: {
    default: require('./icons/kpi.svg').default,
  },
  building: {
    default: require('./icons/building.svg').default,
  },
  groupUser: {
    default: require('./icons/group-user.svg').default,
  },
  addUserMenu: {
    default: require('./icons/add-user-menu.svg').default,
  },
  addReminder: {
    default: require('./icons/add-reminder.svg').default,
  },
  menuCheckin: {
    default: require('./icons/menu-checkin.svg').default,
  },
  kpiBold: {
    default: require('./icons/kpi-bold.svg').default,
  },
  copy: {
    default: require('./icons/copy.svg').default,
  },
  react: {
    default: require('./icons/react.svg').default,
  },
  filter: {
    default: require('./icons/filter.svg').default,
  },
  reminderBold: {
    default: require('./icons/reminder-bold.svg').default,
  },
  starBold: {
    default: require('./icons/star-bold.svg').default,
  },
  starFilled: {
    default: require('./icons/star-filled.svg').default,
  },
  jobBold: {
    default: require('./icons/job-bold.svg').default,
  },
  video: {
    default: require('./icons/video.svg').default,
  },
  eyeImage: {
    default: require('./icons/eye-image.svg').default,
  },
  vnd: {
    default: require('./icons/vnd.svg').default,
  },
  estRevenueBig: {
    default: require('./icons/est-revenue-big.svg').default,
  },
  oppBig: {
    default: require('./icons/opp-big.svg').default,
  },
  revenueBig: {
    default: require('./icons/revenue-big.svg').default,
  },
  revenueBold: {
    default: require('./icons/revenue-bold.svg').default,
  },
  revenueFilled: {
    default: require('./icons/revenue-filled.svg').default,
  },
  successBig: {
    default: require('./icons/success-big.svg').default,
  },
  plug: {
    default: require('./icons/plug.svg').default,
  },
  sign: {
    default: require('./icons/sign.svg').default,
  },
  trashOutline: {
    default: require('./icons/trash-outline.svg').default,
  },
  groupBold: {
    default: require('./icons/group-bold.svg').default,
  },
  notification: {
    default: require('./icons/notification.svg').default,
  },
  work: {
    default: require('./icons/work.svg').default,
  },
  reportCustomers: {
    default: require('./icons/report-customers.svg').default,
  },
  reportKpi: {
    default: require('./icons/report-kpi.svg').default,
  },
  reportLead: {
    default: require('./icons/report-lead.svg').default,
  },
  reportMissing: {
    default: require('./icons/report-missing.svg').default,
  },
  reportOpportunity: {
    default: require('./icons/report-opportunity.svg').default,
  },
  reportReality: {
    default: require('./icons/report-reality.svg').default,
  },
  reportSuccess: {
    default: require('./icons/report-success.svg').default,
  },
  reportWork: {
    default: require('./icons/report-work.svg').default,
  },
  wallet: {
    default: require('./icons/wallet.svg').default,
  },
  award: {
    default: require('./icons/award.svg').default,
  },
  kpiFilled: {
    default: require('./icons/kpi-filled.svg').default,
  },
  jobFilled: {
    default: require('./icons/job-filled.svg').default,
  },
  location: {
    default: require('./icons/location.svg').default,
  },
  badgeCountP: {
    default: require('./icons/badge-count-p.svg').default,
  },
  badgeCountH: {
    default: require('./icons/badge-count-h.svg').default,
  },
  badgeCountX: {
    default: require('./icons/badge-count-x.svg').default,
  },
  badgeCountCheckin: {
    default: require('./icons/badge-count-checkin.svg').default,
  },
  badgeCountStaff: {
    default: require('./icons/badge-count-staff.svg').default,
  },
  badgeCountJob: {
    default: require('./icons/badge-count-job.svg').default,
  },
  newCheckin: {
    default: require('./icons/new-checkin.svg').default,
  },
  dot1: {
    default: require('./icons/dot-1.svg').default,
  },
  advanceFilter: {
    default: require('./icons/advance-filter.svg').default,
  },
  roomFilled: {
    default: require('./icons/room-filled.svg').default,
  },
  commission: {
    default: require('./icons/commission.svg').default,
  },
  share: {
    default: require('./icons/share.svg').default,
  },
  map: {
    default: require('./icons/map.svg').default,
  },
  browser: {
    default: require('./icons/browser2.svg').default,
  },
  up: {
    default: require('./icons/up.svg').default,
  },
  no: {
    default: require('./icons/no.svg').default,
  },
  checked: {
    default: require('./icons/checked.svg').default,
  },
  download: {
    default: require('./icons/download.svg').default,
  },
  maxUser: {
    default: require('./icons/max-user.svg').default,
  },
  buildingFilled: {
    default: require('./icons/building-filled.svg').default,
  },
  level: {
    default: require('./icons/level.svg').default,
  },
  reportBuildingPosted: {
    default: require('./icons/report-building-posted.svg').default,
  },
  reportBuildingPublished: {
    default: require('./icons/report-building-published.svg').default,
  },
  reportCom: {
    default: require('./icons/report-com.svg').default,
  },
  reportCustomer: {
    default: require('./icons/report-customer.svg').default,
  },
  reportHost: {
    default: require('./icons/report-host.svg').default,
  },
  reportJob: {
    default: require('./icons/report-job.svg').default,
  },
  reportManager: {
    default: require('./icons/report-manager.svg').default,
  },
  reportOppSuccess: {
    default: require('./icons/report-opp-success.svg').default,
  },
  reportOpp: {
    default: require('./icons/report-opp.svg').default,
  },
  reportOwner: {
    default: require('./icons/report-owner.svg').default,
  },
  reportRev: {
    default: require('./icons/report-rev.svg').default,
  },
  reportRoomPosted: {
    default: require('./icons/report-room-posted.svg').default,
  },
  reportRoomPublished: {
    default: require('./icons/report-room-published.svg').default,
  },
  reportStaff: {
    default: require('./icons/report-staff.svg').default,
  },
  increase: {
    default: require('./icons/increase.svg').default,
  },
  decrease: {
    default: require('./icons/decrease.svg').default,
  },
  twoUser: {
    default: require('./icons/two-user.svg').default,
  },
  reminderFilled: {
    default: require('./icons/reminder-filled.svg').default,
  },
  rank: {
    default: require('./icons/rank.svg').default,
  },
  top1: {
    default: require('./icons/top-1.svg').default,
  },
  top2: {
    default: require('./icons/top-2.svg').default,
  },
  top3: {
    default: require('./icons/top-3.svg').default,
  },
  groupFilled: {
    default: require('./icons/group-filled.svg').default,
  },
  reportMiss: {
    default: require('./icons/report-miss.svg').default,
  },
  reportHostGreen: {
    default: require('./icons/report-host-green.svg').default,
  },
  checkinBold: {
    default: require('./icons/checkin-bold.svg').default,
  },
  extraSalary: {
    default: require('./icons/extra-salary.svg').default,
  },
  bonus: {
    default: require('./icons/bonus.svg').default,
  },
  buildings: {
    default: require('./icons/buildings.svg').default,
  },
  exporter: {
    default: require('./icons/exporter.svg').default,
  },
  moto: {
    default: require('./icons/moto.svg').default,
  },
  bathtub: {
    default: require('./icons/bathtub.svg').default,
  },
  acreage: {
    default: require('./icons/acreage.svg').default,
  },
  floor: {
    default: require('./icons/floor.svg').default,
  },
  direction: {
    default: require('./icons/direction.svg').default,
  },
  nhaMoiXay: {
    default: require('./icons/nha-moi-xay.svg').default,
  },
  khongGianXanh: {
    default: require('./icons/khong-gian-xanh.svg').default,
  },
  khuDeXeRong: {
    default: require('./icons/khu-de-xe-rong.svg').default,
  },
  khuDanCuCaoCap: {
    default: require('./icons/khu-dan-cu-cao-cap-yen-tinh.svg').default,
  },
  noiThatHienDai: {
    default: require('./icons/noi-that-hien-dai.svg').default,
  },
  viTriTrungTamQuan: {
    default: require('./icons/vi-tri-trung-tam-quan.svg').default,
  },
  host: {
    default: require('./icons/host.svg').default,
  },
  time: {
    default: require('./icons/time.svg').default,
  },
  motor: {
    default: require('./icons/motor.svg').default,
  },
  pet: {
    default: require('./icons/pet.svg').default,
  },
  payment: {
    default: require('./icons/payment.svg').default,
  },
  deposit: {
    default: require('./icons/deposit.svg').default,
  },
  minRent: {
    default: require('./icons/min-rent.svg').default,
  },
  electric: {
    default: require('./icons/electric.svg').default,
  },
  water: {
    default: require('./icons/water.svg').default,
  },
  parking: {
    default: require('./icons/parking.svg').default,
  },
  internet: {
    default: require('./icons/internet.svg').default,
  },
  clean: {
    default: require('./icons/clean.svg').default,
  },
  washing: {
    default: require('./icons/washing.svg').default,
  },
  other: {
    default: require('./icons/other.svg').default,
  },
  newReminder: {
    default: require('./icons/new-reminder.svg').default,
  },
  playingVideo: {
    default: require('./icons/playing-video.svg').default,
  },
  pausedVideo: {
    default: require('./icons/paused-video.svg').default,
  },
}