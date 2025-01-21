export const users = [
  {
    FullName: 'Đinh Thuý An',
    PhoneNumber: '034532323',
    UserName: '1'
  },
  {
    FullName: 'Đinh Thuý An',
    PhoneNumber: '0345323423',
    UserName: '3'
  },
  {
    FullName: 'Đinh Thuý An',
    PhoneNumber: '0345323423',
    UserName: '4'
  },
  {
    FullName: 'Đinh Thuý An',
    PhoneNumber: '0345323423',
    UserName: '15'
  },
  {
    FullName: 'Đinh Thuý An',
    PhoneNumber: '0345323423',
    UserName: '16'
  },
]

export const buildings = [
  {
    Name: 'AT Cozy House Quận 2',
    Id: 1
  },
  {
    Name: 'AT Cozy House Quận 3',
    Id: 2
  },
]

export const apartments = [
  {
    Name: '101',
    Id: 1
  },
  {
    Name: '102',
    Id: 2
  },
]

export const staffs = [
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt'
  },
]

export const offices = [
  {
    name: 'Bình Thạnh',
    id: '1'
  },
  {
    name: 'Gò Vấp',
    id: '1'
  },
]

export const groups = [
  {
    name: 'Ngân Hà',
    id: '1'
  },
]


export const reactData: any = [
  {
    title: "Tháng 11/2024",
    data: [
      {
        type: "khaoSatPhong",
        id: 11,
        buildingName: "AT Cozy House Bình Thạnh",
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        checkin: "Số 12, đường Nguyễn Kế Bính, Phường 2, Quận 3, Hồ Chí Minh ",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "goiDien",
        id: 21,
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "nhanTin",
        id: 13,
        content: "Tư vấn quyền lợi hợp tác",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        id: 14,
        content: "Chuyển trạng thái khách hàng",
        detail: {
          statusFrom: "daLienHe",
          statusTo: "dangXemXet",
        },
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
    ],
  },
  {
    title: "Tháng 10/2024",
    data: [
      {
        type: "nhacLich",
        id: 51,
        jobType: "nhanTin",
        content: "Tư vấn khách hàng",
        deadline: "18/01/2025 10:00",
        detail: {
          reminderStatus: "daXuLy",
        },
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "ghiChu",
        id: 61,
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "coHoi",
        id: 71,
        code: "CH000102",
        levelOpportunity: "tiemNang",
        valueOpportunity: "5.500.000đ",
        estimatedTimeStar: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        id: 81,
        content: "Nhận người dùng",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
    ],
  },
];

export const jobData: any = [
  {
    title: "Tháng 11/2024",
    data: [
      {
        type: "khaoSatPhong",
        id: 1,
        buildingName: "AT Cozy House Bình Thạnh",
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        checkin: "Số 12, đường Nguyễn Kế Bính, Phường 2, Quận 3, Hồ Chí Minh ",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'chuDauTu',
        }
      },
      {
        type: "goiDien",
        id: 2,
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        }
      },
      {
        type: "nhanTin",
        id: 3,
        content: "Tư vấn quyền lợi hợp tác",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'chuNha',
        }
      },
      {
        type: "ghiChu",
        id: 6,
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'khachThue',
        }
      },
      {
        type: "danKhachXemPhong",
        id: 7,
        buildingName: "AT Cozy House Bình Thạnh",
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        checkin: "Số 12, đường Nguyễn Kế Bính, Phường 2, Quận 3, Hồ Chí Minh ",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        }
      },
    ],
  },
  {
    title: "Tháng 10/2024",
    data: [
      {
        type: "nhacLich",
        id: 15,
        jobType: "nhanTin",
        content: "Tư vấn khách hàng",
        deadline: "18/01/2025 10:00",
        detail: {
          reminderStatus: "daXuLy",
        },
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "ghiChu",
        id: 16,
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "coHoi",
        id: 17,
        code: "CH000102",
        levelOpportunity: "tiemNang",
        valueOpportunity: "5.500.000đ",
        estimatedTimeStar: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        id: 18,
        content: "Nhận người dùng",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
    ],
  },
];

export const mediaData: { type: "video" | "image"; uri: string }[] = [
  { type: "image", uri: require("/assets/images/screen-shot-1.png") },
  { type: "image", uri: require("/assets/images/screen-shot-2.png") },
  { type: "image", uri: require("/assets/images/screen-shot-3.png") },
  { type: "image", uri: require("/assets/images/screen-shot-4.png") },
  { type: "image", uri: require("/assets/images/screen-shot-1.png") },
  { type: "image", uri: require("/assets/images/screen-shot-2.png") },
  { type: "image", uri: require("/assets/images/screen-shot-3.png") },
];

export const mediaData2: { type: "video" | "image"; uri: string }[] = [
  { type: "image", uri: require("/assets/images/room-1.png") },
  { type: "image", uri: require("/assets/images/room-2.jpeg") },
  { type: "image", uri: require("/assets/images/room-1.png") },
  { type: "image", uri: require("/assets/images/room-2.jpeg") },
  { type: "image", uri: require("/assets/images/room-1.png") },
  { type: "image", uri: require("/assets/images/room-2.jpeg") },
  { type: "image", uri: require("/assets/images/room-1.png") },
];

export const oppData: any = [
  {
    title: "Tháng 10/2024",
    data: [
      {
        type: "coHoi",
        id: 17,
        code: "CH000102",
        apartmentName: "P102 - AT Cozy House Quận 3",
        priceStatus: 'daKhop',
        priceCode: 'TT000016',
        valuePrice: '4.300.000đ',
        dateGetPrice: '18/01/2025 10:00',
        levelOpportunity: "thanhCong",
        valueOpportunity: "5.500.000đ",
        estimatedTimeStar: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          fullname: 'Hà My',
          phone: '0904233221',
          role: 'Khách thuê'
        }
      },
      {
        type: "coHoi",
        id: 18,
        code: "CH000102",
        levelOpportunity: "tiemNang",
        valueOpportunity: "5.500.000đ",
        estimatedTimeStar: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          fullname: 'Anh Võ',
          phone: '0904233221',
          role: 'Khách thuê'
        }
      },
      {
        type: "coHoi",
        id: 19,
        code: "CH000102",
        levelOpportunity: "thatBai",
        reason: 'Khách tìm được phòng qua bên khác',
        valueOpportunity: "5.500.000đ",
        estimatedTimeStar: "18/01/2025 10:00",
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
        user: {
          fullname: 'Tuấn Anh',
          phone: '0904233221',
          role: 'Khách thuê'
        }
      },
    ],
  },
];

export const revData = [
  {
    code: 'TT000016',
    paymentMethod: 'tcb',
    paymentMethodName: 'Tài khoản công ty - Techcombank',
    note: 'TK 19129642960011 So tien GD:+4,000,000 \n IBFT NGUYEN XUAN THANH chuyen tien',
    value: 5000000,
    revDate: '20/11/2024 15:00',
    status: 'daKhop',
    oppCode: 'CH000001',
    user: {
      fullname: 'Tuấn Anh',
      phone: '0904233221',
      role: 'Khách thuê'
    },
    staff: 'trangvm'
  },
  {
    code: 'TT000016',
    paymentMethod: 'tcb',
    paymentMethodName: 'Tài khoản công ty - Techcombank',
    note: 'TK 19129642960011 So tien GD:+4,000,000 \n IBFT NGUYEN XUAN THANH chuyen tien',
    value: 5000000,
    revDate: '20/11/2024 15:00',
    status: 'chuaKhop',
  },
]

export const userImportData = [
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'chuNha',
    status: 'chuaNhan',
    source: 'goiHotline',
    createdAt: '22/11/2024 08:00',
  },
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'khachThue',
    status: 'daNhan',
    source: 'fb',
    createdAt: '22/11/2024 08:00',
  },
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'chuNha',
    status: 'chuaNhan',
    source: 'goiHotline',
    createdAt: '22/11/2024 08:00',
  },
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'chuNha',
    status: 'chuaNhan',
    source: 'goiHotline',
    createdAt: '22/11/2024 08:00',
  },
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'chuNha',
    status: 'chuaNhan',
    source: 'goiHotline',
    createdAt: '22/11/2024 08:00',
  },
  {
    name: 'Nguyễn Đức Anh',
    phone: '0923423***',
    role: 'chuNha',
    status: 'chuaNhan',
    source: 'goiHotline',
    createdAt: '22/11/2024 08:00',
  },
]

export const checkinData: any = [
  {
    title: "Ngày 10-12-2024",
    data: [
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'office',
        checkInTime: '08:10',
        checkout: '17:36',
        workCount: 1
      },
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'remote',
        checkInTime: '08:10',
        checkout: '17:36',
        workCount: 1
      },
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'offline',
        reason: 'Bận việc gia đình'
      },
    ]
  },
  {
    title: "Ngày 10-12-2024",
    data: [
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'office',
        checkInTime: '08:10',
        checkoutTime: '17:36',
        workCount: 1
      },
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'remote',
        checkInTime: '08:10',
        checkoutTime: '17:36',
        workCount: 1
      },
      {
        fullname: 'Minh Trang',
        username: 'trangvm',
        roles: [
          'Digman',
          'Salesman',
          'Leader'
        ],
        type: 'offline',
        reason: 'Bận việc gia đình'
      },
    ]
  }
]

export const roomData: any = [
  {
    statusCode: 'trong',
    statusStr: 'Đang trống',
    commission: 1000000,
  },
  {
    statusCode: 'sapTrong',
    statusStr: 'Sắp trống (23/08)',
    commission: 1000000,
  },
  {
    statusCode: 'dangO',
    statusStr: 'Đang ở',
    commission: 1000000,
  },
  {
    statusCode: 'dangCoc',
    statusStr: 'Đang cọc',
    commission: 1000000,
  },

]