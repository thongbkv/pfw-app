export const opportunityLevels: any = {
  tiemNang: {
    code: "tiemNang",
    name: "Tiềm năng",
    color: "#FF971A",
    value: 1,
  },
  daCoc: {
    code: "daCoc",
    name: "Đã cọc",
    color: "#356DF1",
    value: 2,
  },
  thanhCong: {
    code: "thanhCong",
    name: "Thành công",
    color: "#2AC6C5",
    value: 3,
  },
  boCoc: {
    code: "boCoc",
    name: "Bỏ cọc",
    color: "#CDCDCF",
    value: 4,
  },
  thatBai: {
    code: "thatBai",
    name: "Thất bại",
    color: "#F02D00",
    value: 5,
  },
};

export const opportunityLevelsMap: any = {
  1: opportunityLevels.tiemNang,
  2: opportunityLevels.daCoc,
  3: opportunityLevels.thanhCong,
  4: opportunityLevels.boCoc,
  5: opportunityLevels.thatBai,
};

export const opportunityPriceStatus: any = {
  chuaKhop: {
    code: "chuaKhop",
    value: 1,
    name: "Chưa khớp",
    color: "#EF6A85",
  },
  choDuyet: {
    name: "Chờ duyệt",
    color: "#FF971A",
    code: "choDuyet",
    value: 3,
  },
  daKhop: {
    name: "Đã khớp",
    code: "daKhop",
    value: 2,
    color: "#356DF1",
  },
};

export const opportunityPriceStatusMap: any = {
  1: opportunityPriceStatus.chuaKhop,
  3: opportunityPriceStatus.daKhop,
  2: opportunityPriceStatus.choDuyet,
};


export const oppRange: any = [
  {
    name: 'Dưới 3 triệu',
    value: 1,
  },
  {
    name: '3 - 5 triệu',
    value: 2,
  },
  {
    name: '5 - 7 triệu',
    value: 3,
  },
  {
    name: '7 - 10 triệu',
    value: 4,
  },
  {
    name: '10 - 15 triệu',
    value: 5,
  },
  {
    name: 'Trên 15 triệu',
    value: 6,
  },
]

export const lostReason: any = {
  giaQuaCao: {
    name: "Giá quá cao",
    code: "giaQuaCao",
    value: 1,
  },
  doiThuThang: {
    name: "Đối thủ thắng",
    code: "doiThuThang",
    value: 2,
  },
  khachHangHuy: {
    name: "Khách hàng hủy",
    code: "khachHangHuy",
    value: 3,
  }
}

export const lostReasonMap: any = {
  1: lostReason.giaQuaCao,
  2: lostReason.doiThuThang,
  3: lostReason.khachHangHuy,
}