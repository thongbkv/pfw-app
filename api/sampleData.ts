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
    UserName: 'andt1'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt2'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt3'
  },
  {
    FullName: 'Đinh Thuý An',
    UserName: 'andt4'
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
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'chuDauTu'
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "goiDien",
        id: 21,
        content: "Hẹn đến chụp ảnh phòng",
        images: [],
        staff: "trangvm",
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'chuDauTu'
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "nhanTin",
        id: 13,
        content: "Tư vấn quyền lợi hợp tác",
        images: [],
        staff: "trangvm",
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'chuDauTu'
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        id: 14,
        content: "Chuyển trạng thái khách hàng",
        detail: {
          statusFrom: "lienHeLaiSau",
          statusTo: "biNha",
        },
        staff: "trangvm",
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'chuDauTu'
        },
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
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'khachThue'
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "ghiChu",
        id: 61,
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        staff: "trangvm",
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'quanLyToaNha'
        },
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
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'chuDauTu'
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "thayDoiThongTin",
        id: 81,
        content: "Nhận người dùng",
        staff: "trangvm",
        user: {
          FullName: 'Quỳnh My',
          PhoneNumber: '0834746273',
          role: 'khachThue'
        },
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
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        },
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "ghiChu",
        id: 16,
        content: "Chủ nhà dễ tính, có 3 căn ở HCM",
        images: [],
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        },
        staff: "trangvm",
        createdAt: "18/01/2025 10:00",
      },
      {
        type: "coHoi",
        id: 17,
        code: "CH000102",
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        },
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
        user: {
          FullName: 'Nguyễn Khánh',
          PhoneNumber: '0904233221',
          role: 'quanLyToaNha',
        },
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

export const buildingData = {
  data: [
    {
      id: 1,
      name: 'AT Cozy House Bình Thạnh',
      address: '143 Lê Quang Đạo, phường 14, quận Bình Thạnh, Hồ Chí Minh',
      levels: [
        {
          id: 11,
          name: 'Tầng 1',
          rooms: [
            {
              id: 111,
              name: 'P101',
              status: 'trong',
            },
            {
              id: 112,
              name: 'P102',
              status: 'trong',
            },
            {
              id: 113,
              name: 'P103',
              status: 'dangO',
            },
            {
              id: 114,
              name: 'P104',
              status: 'dangCoc',
            },
            {
              id: 115,
              name: 'P105',
              status: 'sapTrong',
            },
          ]
        },
        {
          id: 12,
          name: 'Tầng 2',
          rooms: [
            {
              id: 121,
              name: 'P201',
              status: 'trong',
            },
            {
              id: 122,
              name: 'P202',
              status: 'trong',
            },
            {
              id: 123,
              name: 'P203',
              status: 'dangO',
            },
            {
              id: 124,
              name: 'P204',
              status: 'dangCoc',
            },
            {
              id: 125,
              name: 'P205',
              status: 'sapTrong',
            },
          ]
        },
        {
          id: 13,
          name: 'Tầng 3',
          rooms: [
            {
              id: 131,
              name: 'P301',
              status: 'trong',
            },
            {
              id: 132,
              name: 'P302',
              status: 'trong',
            },
            {
              id: 133,
              name: 'P303',
              status: 'dangO',
            },
            {
              id: 134,
              name: 'P304',
              status: 'dangCoc',
            },
            {
              id: 135,
              name: 'P305',
              status: 'sapTrong',
            },
          ]
        },
        {
          id: 14,
          name: 'Tầng 4',
          rooms: [
            {
              id: 141,
              name: 'P401',
              status: 'trong',
            },
            {
              id: 142,
              name: 'P402',
              status: 'trong',
            },
            {
              id: 143,
              name: 'P403',
              status: 'dangO',
            },
            {
              id: 144,
              name: 'P404',
              status: 'dangCoc',
            },
            {
              id: 145,
              name: 'P405',
              status: 'sapTrong',
            },
          ]
        }
      ],
      meta: {
        allTotal: 20,
        trongTotal: 5,
        sapTrongTotal: 6,
        dangOTotal: 7,
        dangCocTotal: 1
      }
    },
    {
      id: 2,
      name: 'AT Cozy House Tân Bình',
      levels: [],
    },
    {
      id: 3,
      name: 'AT Cozy House Quận Hai Bà Trưng',
      levels: [],
    },
    {
      id: 4,
      name: 'AT Cozy House Quận 2',
      levels: [],
    },
  ]
}