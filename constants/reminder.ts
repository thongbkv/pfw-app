export const ReminderStatuses: any = {
  chuaXuLy: {
    name: "Chưa xử lý",
    color: "#EF6A85"
  },
  daXuLy: {
    name: "Đã xử lý",
    color: '#2AC6C5'
  },
}

export const ReminderTypes: any = {
  dangTin: {
    code: 'dangTin',
    name: "Đăng tin",
    id: 1,
  },
  nhanTin: {
    code: 'nhanTin',
    name: "Nhắn tin",
    id: 2,
  },
  goiDien: {
    code: 'goiDien',
    name: "Gọi điện",
    id: 3,
  },
  danKhachXemPhong: {
    code: 'danKhachXemPhong',
    name: "Dẫn khách xem phòng",
    id: 4,
  },
  khaoSatPhong: {
    code: 'khaoSatPhong',
    name: "Khảo sát phòng",
    id: 5,
  },
  ghiChu: {
    code: 'ghiChu',
    name: "Ghi chú",
    id: 6,
  }
}

export const IdToReminderType: any = {
  1: ReminderTypes.dangTin,
  2: ReminderTypes.nhanTin,
  3: ReminderTypes.goiDien,
  4: ReminderTypes.danKhachXemPhong,
  5: ReminderTypes.khaoSatPhong,
  6: ReminderTypes.ghiChu,
}
