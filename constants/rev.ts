export const revStatus: any = {
  chuaKhop: {
    name: "Chưa khớp",
    color: "#EF6A85",
    code: "chuaKhop",
    value: 1
  },
  choDuyet: {
    name: "Đã khớp - Chờ duyệt",
    color: "#FF971A",
    code: "choDuyet",
    value: 2,
  },
  daKhop: {
    name: "Đã khớp - Đã duyệt",
    color: "#356DF1",
    code: "daKhop",
    value: 3
  },
};

export const revStatusIdMap: any = {
  1: revStatus.chuaKhop,
  2: revStatus.choDuyet,
  3: revStatus.daKhop,
}

export const revRange: any = [
  {
    name: 'Dưới 3 triệu',
    value: 1,
  },
  {
    name: '3 - 5 triệu',
    value: 2
  },
  {
    name: '5 - 7 triệu',
    value: 3
  },
  {
    name: '7 - 10 triệu',
    value: 4
  },
  {
    name: '10 - 15 triệu',
    value: 5
  },
  {
    name: 'Trên 15 triệu',
    value: 6
  },
]

export const revMethods: any = [
  {
    name: 'Ngân hàng - Tpbank',
    value: 1
  },
  {
    name: 'Ngân hàng - ACB',
    value: 2
  },
]

export const revTypes: any = {
  kyHopDong: {
    name: "Ký hợp đồng",
    value: 1
  },
  boCoc: {
    name: "Bỏ cọc",
    value: 2
  },
}

export const revTypesIdMap: any = {
  1: revTypes.kyHopDong,
  2: revTypes.boCoc,
}

export const revMethodsIdMap: any = {
  1: revMethods[0],
  2: revMethods[1],
}