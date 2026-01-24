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
    name: "Đã khớp - Chờ duyệt",
    color: "#FF971A",
    code: "choDuyet",
    value: 2,
  },
  daKhop: {
    name: "Đã khớp - Đã duyệt",
    code: "daKhop",
    value: 3,
    color: "#356DF1",
  },
};

export const opportunityPriceStatusMap: any = {
  1: opportunityPriceStatus.chuaKhop,
  2: opportunityPriceStatus.choDuyet,
  3: opportunityPriceStatus.daKhop,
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
  roomAlreadyFound: {
    name: "Đã tìm được phòng",
    code: "roomAlreadyFound",
    value: 1,
  },
  planChanged: {
    name: "Thay đổi kế hoạch thuê",
    code: "planChanged",
    value: 2,
  },
  priceNotSuitable: {
    name: "Giá chưa phù hợp",
    code: "priceNotSuitable",
    value: 3,
  },
  locationNotConvenient: {
    name: "Vị trí không thuận tiện",
    code: "locationNotConvenient",
    value: 4,
  },
  timeNotSuitable: {
    name: "Thời gian thuê/nhận phòng không phù hợp",
    code: "timeNotSuitable",
    value: 5,
  },
  noRoommateYet: {
    name: "Chưa có người ở cùng",
    code: "noRoommateYet",
    value: 6,
  },
  termsNotAgreed: {
    name: "Không thống nhất điều khoản",
    code: "termsNotAgreed",
    value: 7,
  },
  alternativeHousing: {
    name: "Có phương án ở khác",
    code: "alternativeHousing",
    value: 8,
  },
  workOrStudyChanged: {
    name: "Thay đổi nơi làm việc/học tập",
    code: "workOrStudyChanged",
    value: 9,
  },
  other: {
    name: "Khác",
    code: "other",
    value: 10,
  },
};

export const lostReasonMap: any = {
  1: lostReason.roomAlreadyFound,
  2: lostReason.planChanged,
  3: lostReason.priceNotSuitable,
  4: lostReason.locationNotConvenient,
  5: lostReason.timeNotSuitable,
  6: lostReason.noRoommateYet,
  7: lostReason.termsNotAgreed,
  8: lostReason.alternativeHousing,
  9: lostReason.workOrStudyChanged,
  10: lostReason.other,
};