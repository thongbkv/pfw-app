export const JobTypes: any = {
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
  },
  nhanNguoiDung: {
    code: 'nhanNguoiDung',
    name: "Nhận người dùng",
    id: 7,
  },
}

export const IdToJobType: any = {
  1: JobTypes.dangTin,
  2: JobTypes.nhanTin,
  3: JobTypes.goiDien,
  4: JobTypes.danKhachXemPhong,
  5: JobTypes.khaoSatPhong,
  6: JobTypes.ghiChu,
  7: JobTypes.nhanNguoiDung,
}
