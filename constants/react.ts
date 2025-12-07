export const ReactTypes: any = {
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
  thayDoiThongTin: {
    code: 'thayDoiThongTin',
    name: "Thay đổi thông tin",
    id: 7,
  },
  coHoi: {
    code: 'coHoi',
    name: "Cơ hội",
    id: 8,
  },
  tienThu: {
    code: 'tienThu',
    name: "Tiền thu",
    id: 9,
  },
}

export const IdToReactType: any = {
  1: ReactTypes.dangTin,
  2: ReactTypes.nhanTin,
  3: ReactTypes.goiDien,
  4: ReactTypes.danKhachXemPhong,
  5: ReactTypes.khaoSatPhong,
  6: ReactTypes.ghiChu,
  7: ReactTypes.thayDoiThongTin,
  8: ReactTypes.coHoi,
  9: ReactTypes.tienThu,
}

export const EntityTypeMap: any = {
  1: 'user',
  2: 'job',
  3: 'opportunity',
  4: 'bankNote',
}