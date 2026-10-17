export const UserRoles: any = {
  khachThue: {
    name: "Khách thuê",
    color: "#2AC6C5",
    id: 'Everyone',
  },
  nhaMoiGioi: {
    name: "Nhà môi giới",
    color: "#FF971A",
    id: 'Agent'
  },
  chuNha: {
    name: "Chủ nhà",
    color: "#00597F",
    id: 'Owner'
  },
  chuDauTu: {
    name: "Chủ đầu tư",
    color: "#3CC081",
    id: 'F1'
  },
  quanLyToaNha: {
    name: "Quản lý toà nhà",
    color: "#356DF1",
    id: 'Management'
  },
}

export const UserRoleIdMap: any = {
  Everyone: 'khachThue',
  Owner: 'chuNha',
  F1: 'chuDauTu',
  Management: 'quanLyToaNha',
  Agent: 'nhaMoiGioi',
}

export const AllRoleIdMapNames: any = {
  Everyone: 'Khách thuê',
  Owner: 'Chủ nhà',
  F1: 'Chủ đầu tư',
  Management: 'Quản lý toà nhà',
  Salesman: 'Salesman',
  Digman: 'Digman',
  Leader: 'Leader',
  Manager: 'Manager',
  Admin: 'Admin',
  Affiliate: 'Affiliate',
  Agent: 'Nhà môi giới',
}

export const UserLevels: any = {
  dangKy: {
    name: "Đăng ký",
    color: "#EF6A85",
    id: 1,
  },
  quanTam: {
    name: "Quan tâm",
    color: "#FF971A",
    id: 2,
  },
  tiemNangMarketing: {
    name: "Tiềm năng (Marketing)",
    color: "#356DF1",
    id: 3,
  },
  tiemNangSales: {
    name: "Tiềm năng (Sales)",
    color: "#356DF1",
    id: 4,
  },
  coHoi: {
    name: "Cơ hội",
    color: "#3CC081",
    id: 5,
  },
  chotGiaoDich: {
    name: "Chốt giao dịch",
    color: "#2AC6C5",
    id: 6,
  },
  gioiThieuBanBe: {
    name: "Giới thiệu bạn bè",
    color: "#00597F",
    id: 7,
  },
  khac: {
    name: "Khác",
    color: "#96969E",
    id: 8,
  },
}

export const UserLevelIdMap: any = {
  1: 'dangKy',
  2: 'quanTam',
  3: 'tiemNangMarketing',
  4: 'tiemNangSales',
  5: 'coHoi',
  6: 'chotGiaoDich',
  7: 'gioiThieuBanBe',
  8: 'khac',
}

export const UserStatuses: any = {
  chuaTacDong: {
    name: "Chưa tác động",
    color: "#EF6A85",
    id: 1,
  },
  chuaLienHeDuoc: {
    name: "Chưa liên hệ được",
    color: "#FF971A",
    id: 2,
  },
  lienHeLaiSau: {
    name: "Liên hệ lại sau",
    color: "#FF971A",
    id: 3,
  },
  lienHeThanhCong: {
    name: "Liên hệ thành công",
    color: "#356DF1",
    id: 4,
  },
  daGuiThongTin: {
    name: "Đã gửi thông tin",
    color: "#356DF1",
    id: 5,
  },
  danKhach: {
    name: "Dẫn khách",
    color: "#3CC081",
    id: 6,
  },
  khaoSatPhong: {
    name: "Khảo sát phòng",
    color: "#3CC081",
    id: 7,
  },
  damPhanHopDong: {
    name: "Đàm phán hợp đồng",
    color: "#2AC6C5",
    id: 8,
  },
  chotThanhCong: {
    name: "Chốt thành công",
    color: "#2AC6C5",
    id: 9,
  },
  tuChoi: {
    name: "Từ chối",
    color: "#96969E",
    id: 10,
  },
  biNha: {
    name: "Bị nhả",
    color: "#F02D00",
    id: 11,
  },
}

export const UserStatusIdMap: any = {
  1: 'chuaTacDong',
  2: 'chuaLienHeDuoc',
  3: 'lienHeLaiSau',
  4: 'lienHeThanhCong',
  5: 'daGuiThongTin',
  6: 'danKhach',
  7: 'khaoSatPhong',
  8: 'damPhanHopDong',
  9: 'chotThanhCong',
  10: 'tuChoi',
  11: 'biNha',
}

export const UserSources: any = {
  dangKyTrenWeb: {
    name: "Đăng ký trên web",
    id: 1,
  },
  goiHotline: {
    name: "Gọi hotline",
    id: 2,
  },
  nhanHotline: {
    name: "Nhắn hotline",
    id: 3
  },
  fb: {
    name: "Facebook fanpage",
    id: 4,
  },
  tuTimKiem: {
    name: "Tự tìm kiếm",
    id: 5
  },
  gioiThieu: {
    name: "Giới thiệu",
    id: 6
  },
  pfhost: {
    name: "Đăng ký qua PFHost",
    id: 7
  },
  pfwork: {
    name: "Đăng ký qua PFWork",
    id: 8
  },
  pfrenter: {
    name: "Đăng ký qua PFRenter",
    id: 9
  },
  pfpro: {
    name: "Đăng ký qua PFPro",
    id: 11
  },
  f0f1: {
    name: "F0/F1 tạo",
    id: 10
  },
}

export const ImportUserStatus: any = {
  chuaNhan: {
    name: 'Chưa nhận',
    color: '#EF6A85',
    id: 2
  },
  daNhan: {
    name: 'Đã nhận',
    color: '#2AC6C5',
    id: 1
  },
}

export const ImportUserStatusIdMap: any = {
  2: 'chuaNhan',
  1: 'daNhan',
}