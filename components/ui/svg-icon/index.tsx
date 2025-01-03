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
}